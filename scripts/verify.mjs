import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { isDragClick } from '../src/experience/interaction/pointerGuard.ts';
import { resolvePlayerCollisions } from '../src/experience/player/collision.ts';
import { PORTFOLIO_CONTENT } from '../src/content/portfolio.ts';
import { PRIMARY_AGENTS } from '../src/content/agents.ts';
import { DESTINATIONS } from '../src/content/destinations.ts';
import health from '../api/health.ts';
import agentsIndex from '../api/public/agents/index.ts';
import chat from '../api/public/agents/[agentId]/chat.ts';

let passed = 0;
const test = (name, fn) => {
  fn();
  passed += 1;
  console.log(`PASS | ${name}`);
};

const makeRes = () => {
  const r = {
    code: 0,
    headers: {},
    body: null,
    setHeader(k, v) { this.headers[k] = v; },
    status(c) { this.code = c; return this; },
    json(b) { this.body = b; return this; },
  };
  return r;
};

// 1. Interaction & collision guards
test('pointer drag threshold (5px click vs 7px drag)', () => {
  assert.equal(isDragClick(0, 0, 5, 0), false);
  assert.equal(isDragClick(0, 0, 7, 0), true);
});
test('internal monument obstacle collision push-out', () => {
  const res = resolvePlayerCollisions(0, 0.2, 20, [{ x: 0, z: 0, r: 2.0 }], 0.55);
  assert.ok(Math.hypot(res.x, res.z) >= 2.54);
});
test('outer arena clamp', () => {
  const res = resolvePlayerCollisions(30, 0, 20, [], 0.55);
  assert.ok(Math.abs(Math.hypot(res.x, res.z) - 20) < 0.01);
});

// 2. Content & architecture invariants
test('7 hub destinations defined', () => {
  assert.equal(DESTINATIONS.length, 7);
});
test('4 primary agents with 5 empty future team slots each', () => {
  assert.equal(PRIMARY_AGENTS.length, 4);
  for (const a of PRIMARY_AGENTS) {
    assert.equal(a.teamRoster.length, 5);
    assert.ok(a.teamRoster.every((s) => s.status === 'Future team member'));
  }
});
test('all 10 verified projects & 4 skill groups present with clean copy', () => {
  assert.equal(PORTFOLIO_CONTENT.projects.length, 10);
  assert.ok(PORTFOLIO_CONTENT.skills.business.length >= 5);
  assert.ok(PORTFOLIO_CONTENT.skills.creative.length >= 4);
  const raw = JSON.stringify(PORTFOLIO_CONTENT).toLowerCase();
  assert.ok(!raw.includes('confirm public display'));
  assert.ok(!raw.includes('pending owner sign-off'));
  assert.ok(!raw.includes('release blocker'));
});

// 3. Public API contract & security tests
test('GET /api/health returns 200 grounded-demo', () => {
  const r = makeRes();
  health({}, r);
  assert.equal(r.code, 200);
  assert.equal(r.body.mode, 'grounded-demo');
});
test('GET /api/public/agents returns all 4 public agents', () => {
  const r = makeRes();
  agentsIndex({}, r);
  assert.equal(r.code, 200);
  assert.equal(r.body.agents.length, 4);
});
test('OPTIONS preflight sets security headers & returns 204', () => {
  const r = makeRes();
  chat({ method: 'OPTIONS', query: { agentId: 'victor' }, headers: {} }, r);
  assert.equal(r.code, 204);
  assert.equal(r.headers['X-Content-Type-Options'], 'nosniff');
  assert.equal(r.headers['Cache-Control'], 'no-store');
});
test('POST /api/public/agents/victor/chat returns grounded-demo reply', () => {
  const r = makeRes();
  chat({ method: 'POST', query: { agentId: 'victor' }, body: { question: 'What are your limits?' }, headers: {} }, r);
  assert.equal(r.code, 200);
  assert.equal(r.body.mode, 'grounded-demo');
  assert.equal(r.body.status, 'Demo');
});
test('POST /api/public/agents/orion/chat keeps honest Preview status', () => {
  const r = makeRes();
  chat({ method: 'POST', query: { agentId: 'orion' }, body: { question: 'What is Orion?' }, headers: {} }, r);
  assert.equal(r.code, 200);
  assert.equal(r.body.status, 'Preview');
});
test('unknown agent returns 404, bad method 405, >240 chars 400', () => {
  const r1 = makeRes(); chat({ method: 'POST', query: { agentId: 'evil' }, body: { question: 'hi' }, headers: {} }, r1);
  assert.equal(r1.code, 404);
  const r2 = makeRes(); chat({ method: 'GET', query: { agentId: 'victor' }, headers: {} }, r2);
  assert.equal(r2.code, 405);
  const r3 = makeRes(); chat({ method: 'POST', query: { agentId: 'victor' }, body: { question: 'x'.repeat(241) }, headers: {} }, r3);
  assert.equal(r3.code, 400);
});

// 4. Favicon & asset license file presence
test('favicon.svg & individual asset license files exist on disk', () => {
  for (const rel of [
    'public/favicon.svg',
    'public/assets/hand/WEBXR-ASSETS-LICENSE.md',
    'public/assets/characters/ROBOT-README.md',
    'public/assets/audio/KENNEY-INTERFACE-LICENSE.md',
  ]) {
    assert.ok(fs.existsSync(path.join(process.cwd(), rel)), `missing ${rel}`);
  }
});

console.log(`\nSUMMARY: ${passed}/${passed} TESTS PASSED`);
