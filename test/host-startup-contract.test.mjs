import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { createRequire, registerHooks } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';

import { SKIP_WITHOUT_HOST, hostVersion } from './support/real-host-gateway.mjs';

// HOST-STARTUP: activate the plugin's Host entry (the source `lib/index.js` is
// bundled from) as a plugin of the installed host's own Cordis runtime, then
// read every channel's management RPC.
//
// DSH 0.2.3 ships Cordis 4.2, whose context proxy throws `cannot get property
// "<name>" without inject` for any property a plugin fiber did not inject --
// including `root`, which every channel activation read. The other host suites
// build their bridge on the root context, where that guard never applies, so
// they stayed green while every channel answered `<channel>-startup-failed`
// (stage `startup.load`) in the product. This suite runs the plugin in its own
// fiber, the way the host loads it, so a guarded read fails here first.
//
// Only the host services the plugin injects are stand-ins; the runtime, the
// fiber and the guard are the real ones. A temporary DSH_HOME and
// home directory keep every channel's files out of the user's data.
//
// Run against a real install:
//   DSH_HOST_ROOT=<...>/dsh-plugin-desktop npm run check:host
const skip = SKIP_WITHOUT_HOST;

// Channels that mount a management RPC on every platform. iMessage and the
// personal Feishu / DingTalk connectors are covered by the activation log below.
const CHANNELS = [
  'weixin', 'wecom', 'wecom-app', 'dingtalk', 'feishu', 'telegram', 'qq', 'slack',
  'discord', 'whatsapp', 'email', 'matrix', 'office',
];

function describe(arg) {
  if (typeof arg === 'string') return arg;
  if (arg instanceof Error) return `${arg.name}: ${arg.message}`;
  try { return JSON.stringify(arg); } catch { return String(arg); }
}

function hostRequire() {
  return createRequire(resolve(process.env.DSH_HOST_ROOT, 'package.json'));
}

// The bundle keeps the host's own packages external: `dsh-credentials` and
// `dsh-tools` are peers the host provides. Resolve them from the host root, the
// way the host's loader does, instead of from this checkout.
let hooked = false;
function resolveHostPeers() {
  if (hooked) return;
  hooked = true;
  registerHooks({
    resolve(specifier, context, nextResolve) {
      if (!specifier.startsWith('@deepseek-ai/')) return nextResolve(specifier, context);
      try {
        return nextResolve(specifier, context);
      } catch {
        return { url: pathToFileURL(hostRequire().resolve(specifier)).href, shortCircuit: true };
      }
    },
  });
}

async function call(route, channelPath, method) {
  const endpoint = `dsh-im${channelPath}`;
  const response = await route.fetch(new Request(`http://localhost${route.path}`, {
    method: 'POST',
    headers: { host: 'localhost', 'content-type': 'application/json' },
    body: JSON.stringify({ type: 'client-request', rpcId: 'startup-probe', method: endpoint, payload: { method, payload: {} } }),
  }));
  assert.equal(response.status, 200, `${route.path} answered HTTP ${response.status}`);
  return (await response.json()).result;
}

test('HOST-STARTUP-01 every channel starts inside a plugin fiber of the real Cordis runtime', { skip, timeout: 120_000 }, async (t) => {
  const home = mkdtempSync(join(tmpdir(), 'dsh-connect-startup-'));
  const saved = Object.fromEntries(['DSH_HOME', 'HOME', 'USERPROFILE'].map((key) => [key, process.env[key]]));
  Object.assign(process.env, { DSH_HOME: join(home, '.dsh'), HOME: home, USERPROFILE: home });
  t.after(() => {
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    rmSync(home, { recursive: true, force: true });
  });

  resolveHostPeers();
  const cordis = await import(pathToFileURL(hostRequire().resolve('@deepseek-ai/cordis')).href);
  const plugin = await import('../plugin-src/host/index.mjs');
  const app = new cordis.Context();
  const routes = new Map();
  // Every error the plugin logs while activating, from the host's own logger.
  const errors = [];
  if (app.logger?.exporters instanceof Map) {
    app.logger.exporters.set(Number.MAX_SAFE_INTEGER, {
      levels: { default: 1 },
      export(message) {
        if (message.type === 'error') errors.push(`${message.name}: ${message.args.map(describe).join(' ')}`);
      },
    });
  }
  const service = (key, value) => app.provide(key, value);
  const secrets = new Map();
  service('connection', {
    fetch: {
      register(route) {
        routes.set(route.path, route);
        return () => routes.delete(route.path);
      },
    },
    rpc: { call: async () => undefined, handle: () => () => {} },
  });
  service('credentials', {
    resolve: async (ref) => (secrets.has(ref) ? { value: secrets.get(ref) } : undefined),
    set: async (ref, value) => { secrets.set(ref, value); },
    unset: async (ref) => { secrets.delete(ref); },
  });
  service('tools', { register: () => () => {}, define: () => () => {} });
  service('typertGateway', { invoke: async () => undefined, stream() {} });
  service('sessionController', {});
  service('workspaceController', {});

  const fiber = app.plugin(plugin, { dshHome: join(home, '.dsh'), rpcAuthority: 'trusted-host' });
  t.after(() => fiber.dispose());
  await fiber.await();
  // Channels activate in a child fiber once the controllers are injected, and
  // each mounts its management RPC before its own initialization settles.
  const deadline = Date.now() + 60_000;
  const pending = () => CHANNELS.some((channel) => !routes.has(`/api/dsh-im/${channel}`));
  while (pending() && Date.now() < deadline) await new Promise((done) => setTimeout(done, 100));

  const failures = [];
  for (const channel of CHANNELS) {
    const path = `/api/dsh-im/${channel}`;
    const route = routes.get(path);
    if (!route) {
      failures.push(`${channel}: no management RPC registered at ${path}`);
      continue;
    }
    const result = await call(route, `/${channel}`, 'status');
    const code = result?.ok === false ? result.error?.code : undefined;
    if (typeof code === 'string' && /-startup-|-initializing$/u.test(code)) {
      failures.push(`${channel}: ${code}`);
    }
  }
  const version = hostVersion('@deepseek-ai/dsh-session');
  assert.deepEqual(failures, [], `channels that did not start on dsh ${version}`);
  assert.deepEqual(errors, [], `errors logged while activating on dsh ${version}`);
});
