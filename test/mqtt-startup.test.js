import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('invalid MQTT_TOPIC stops startup before connecting to the broker', { timeout: 10000 }, async (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'relay-invalid-topic-'));
  const sockets = new Set();
  let child;
  let exited;
  let timer;
  let output = '';
  let connections = 0;
  let onConnect;
  const connected = new Promise((resolve) => {
    onConnect = resolve;
  });
  const broker = net.createServer((socket) => {
    connections += 1;
    sockets.add(socket);
    socket.on('error', () => {});
    socket.on('close', () => sockets.delete(socket));
    onConnect({ type: 'connected' });
    socket.destroy();
  });

  t.after(async () => {
    clearTimeout(timer);
    if (child && child.exitCode === null && child.signalCode === null) {
      child.kill('SIGKILL');
      await exited;
    }
    for (const socket of sockets) {
      socket.destroy();
    }
    if (broker.listening) {
      await new Promise((resolve) => broker.close(resolve));
    }
    fs.rmSync(directory, { recursive: true, force: true });
  });

  broker.listen(0, '127.0.0.1');
  await once(broker, 'listening');
  child = spawn(process.execPath, [fileURLToPath(new URL('../src/index.js', import.meta.url))], {
    // Never load a development or production .env while checking startup.
    cwd: directory,
    env: {
      ...process.env,
      DISCORD_DELIVERY_MODE: 'webhook',
      DISCORD_TOKEN: '',
      CHANNELS_FILE: path.join(directory, 'channels.json'),
      WEBHOOKS_FILE: path.join(directory, 'webhooks.json'),
      MQTT_HOST: '127.0.0.1',
      MQTT_PORT: String(broker.address().port),
      MQTT_TRANSPORT: 'tcp',
      MQTT_TLS: 'false',
      MQTT_TOPIC: 'meshcore/BOS/#/typo'
    }
  });
  child.stdout.on('data', (data) => { output += data; });
  child.stderr.on('data', (data) => { output += data; });
  exited = new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('close', (code, signal) => resolve({ type: 'exit', code, signal }));
  });
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve({ type: 'timeout' }), 8000);
  });
  const result = await Promise.race([exited, connected, timeout]);
  assert.equal(result.type, 'exit', `Invalid topic filters must stop before any MQTT connection.\n${output}`);
  assert.equal(result.code, 1, output);
  assert.equal(result.signal, null);
  assert.equal(connections, 0);
  assert.match(output, /MQTT_TOPIC must contain at least one valid topic filter\./);
});
