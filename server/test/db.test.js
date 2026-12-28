/**
 * The real pg pool against a tiny stand-in for Postgres: just enough of the
 * wire protocol to answer every query with no rows, and to hang up on an idle
 * client the way Neon does. PGlite has no connections, so it cannot show this.
 */
import assert from 'node:assert/strict';
import { once } from 'node:events';
import net from 'node:net';
import { test } from 'node:test';
import { openDb } from '../src/db.js';

/** One backend message: type, length, body. */
const msg = (type, body = Buffer.alloc(0)) => {
  const head = Buffer.alloc(5);
  head.write(type);
  head.writeInt32BE(body.length + 4, 1);
  return Buffer.concat([head, body]);
};
const AUTH_OK = msg('R', Buffer.alloc(4));
const READY = msg('Z', Buffer.from('I'));
const DONE = msg('C', Buffer.from('SELECT 0\0'));
const SHUTDOWN = msg('E', Buffer.from('SFATAL\0C57P01\0Mterminating connection\0\0'));

async function fakePostgres() {
  const sockets = [];
  const server = net.createServer((socket) => {
    sockets.push(socket);
    socket.on('error', () => {});
    let buf = Buffer.alloc(0);
    let started = false;
    socket.on('data', (chunk) => {
      buf = Buffer.concat([buf, chunk]);
      for (;;) {
        const at = started ? 1 : 0; // the startup message has no type byte
        if (buf.length < at + 4) return;
        const size = at + buf.readInt32BE(at);
        if (buf.length < size) return;
        const type = started ? String.fromCharCode(buf[0]) : 'startup';
        buf = buf.subarray(size);
        started = true;
        if (type === 'startup') socket.write(Buffer.concat([AUTH_OK, READY]));
        else if (type === 'Q') socket.write(Buffer.concat([DONE, READY]));
        else if (type === 'X') socket.end();
      }
    });
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return { sockets, server, url: `postgres://u:p@127.0.0.1:${server.address().port}/d` };
}

for (const [how, hangUp] of [
  ['a shutdown notice', (s) => s.end(SHUTDOWN)],
  ['a dropped connection', (s) => s.resetAndDestroy()],
]) {
  test(`an idle connection lost to ${how} does not crash the server`, { timeout: 10_000 }, async (t) => {
    const logged = t.mock.method(console, 'error', () => {});
    const { sockets, server, url } = await fakePostgres();
    const db = await openDb(url);
    t.after(async () => {
      await db.close();
      server.close();
    });
    assert.equal(sockets.length, 1);

    hangUp(sockets[0]);
    // Bounded, so a failing run ends instead of waiting for a line that never comes.
    for (let i = 0; i < 200 && !logged.mock.callCount(); i++) await new Promise((r) => setTimeout(r, 10));
    assert.equal(logged.mock.callCount(), 1, 'the lost connection is logged');

    await db.query('SELECT 1');
    assert.equal(sockets.length, 2, 'the next query opens a new connection');
  });
}
