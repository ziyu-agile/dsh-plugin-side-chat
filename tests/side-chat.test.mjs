import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { apply, SideChatStore, buildParentContextDigest } from '../lib/index.js'

test('SideChatStore persists records per parent session and survives reload', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dsh-sidechat-test-'))
  const file = join(dir, 'links.json')
  try {
    const store1 = new SideChatStore(file)
    const r1 = store1.create({ parentSessionId: 'p1', sideSessionId: 's1', tabId: 'tab-1', withContext: true })
    const r2 = store1.create({ parentSessionId: 'p1', sideSessionId: 's2', tabId: 'tab-2', withContext: false, title: 'Deep dive' })
    store1.create({ parentSessionId: 'p2', sideSessionId: 's3', tabId: 'tab-3' })

    assert.equal(r1.title, 'Side Chat #1')
    assert.equal(r2.title, 'Deep dive')
    assert.equal(store1.getActiveId('p1'), 's2')
    assert.equal(store1.getBoundId('p1', 'tab-1'), 's1')
    assert.equal(store1.getBoundId('p1', 'tab-2'), 's2')
    assert.equal(store1.getBoundId('p1', 'tab-new'), null)
    assert.equal(store1.listByParent('p1').length, 2)
    assert.equal(store1.listByParent('p2').length, 1)

    // Reload from disk
    const store2 = new SideChatStore(file)
    assert.equal(store2.getActiveId('p1'), 's2')
    assert.equal(store2.getBoundId('p1', 'tab-1'), 's1')
    assert.equal(store2.getBoundId('p1', 'tab-2'), 's2')
    assert.equal(store2.getBySideChatId('s1')?.withContext, true)
    assert.equal(store2.getBySideChatId('s2')?.withContext, false)

    // Update & remove
    store2.update('s2', { withContext: true })
    assert.equal(store2.getBySideChatId('s2')?.withContext, true)

    const removed = store2.remove('s2')
    assert.equal(removed?.activeId, 's1')
    assert.equal(store2.listByParent('p1').length, 1)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('buildParentContextDigest extracts user/assistant turns and respects maxChars', () => {
  const events = [
    { type: 'turn/start', data: { turn: 1 } },
    {
      type: 'user/message',
      data: {
        source: { kind: 'user' },
        content: [{ type: 'text', text: 'How does the auth middleware work?' }],
      },
    },
    {
      type: 'user/message',
      data: {
        source: { kind: 'system-notice' },
        content: [{ type: 'text', text: 'SHOULD BE SKIPPED' }],
      },
    },
    {
      type: 'assistant/message',
      data: {
        turn: 1,
        step: 1,
        message: {
          content: [
            { type: 'text', text: 'It checks the signed session cookie in auth.ts.' },
            { type: 'tool-call', name: 'read_file' },
          ],
        },
      },
    },
  ]

  const { text, summary } = buildParentContextDigest(events, 4000)
  assert.equal(summary.hasContext, true)
  assert.equal(summary.turnCount, 1)
  assert.match(text, /How does the auth middleware work\?/)
  assert.match(text, /It checks the signed session cookie in auth\.ts\./)
  assert.match(text, /\[Tools used: read_file\]/)
  assert.doesNotMatch(text, /SHOULD BE SKIPPED/)
})

test('Host plugin registers HTTP API and systemPrompt.context provider', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'dsh-sidechat-host-'))
  const file = join(dir, 'links.json')
  try {
    let promptProvider = null
    let routeHandler = null

    const parentEvents = [
      {
        type: 'user/message',
        data: { source: { kind: 'user' }, content: [{ type: 'text', text: 'Explain Cordis fibers' }] },
      },
      {
        type: 'assistant/message',
        data: { message: { content: [{ type: 'text', text: 'Cordis fibers manage plugin lifecycles.' }] } },
      },
    ]

    const mockCtx = {
      sessions: {
        get: (id) => (id === 'main-1' ? { id: 'main-1', snapshotEvents: () => parentEvents } : undefined),
      },
      sessionPersistence: {
        load: async () => undefined,
      },
      systemPrompt: {
        context: (entry) => {
          promptProvider = entry
          return () => {}
        },
      },
      webServer: {
        register: (route) => {
          routeHandler = route.handler
          return () => {}
        },
      },
      get: () => undefined,
      effect: (fn) => { fn() },
    }

    apply(mockCtx, { storagePath: file })
    assert.ok(promptProvider, 'systemPrompt.context should be registered')
    assert.ok(routeHandler, 'webServer route should be registered')

    async function callApi(method, url, body, { authenticated = true } = {}) {
      const req = Readable.from(body ? [JSON.stringify(body)] : [])
      req.method = method
      req.url = url
      req.headers = {}
      let status = 200
      let raw = ''
      const res = {
        writeHead: (s) => { status = s },
        end: (chunk) => { raw += chunk || '' },
      }
      await routeHandler(req, res, authenticated ? { id: 'test-peer' } : undefined)
      return { status, json: JSON.parse(raw) }
    }

    // Fail-closed when peer is missing
    const unauth = await callApi('GET', '/api/side-chat/sessions?parent=main-1', undefined, { authenticated: false })
    assert.equal(unauth.status, 401)

    // Create side chat
    const created = await callApi('POST', '/api/side-chat/sessions', {
      parentSessionId: 'main-1',
      sideSessionId: 'side-1',
      withContext: true,
    })
    assert.equal(created.status, 201)
    assert.equal(created.json.activeId, 'side-1')
    assert.equal(created.json.parentSummary.turnCount, 1)

    // System prompt context should inject parent digest for side-1, but NOT for main-1
    const sideText = promptProvider.text({ agent: { session: { id: 'side-1' } } })
    assert.match(sideText, /Explain Cordis fibers/)
    assert.match(sideText, /Cordis fibers manage plugin lifecycles/)

    const mainText = promptProvider.text({ agent: { session: { id: 'main-1' } } })
    assert.equal(mainText, '')

    // Toggle context off
    const toggled = await callApi('PATCH', '/api/side-chat/sessions/side-1', { withContext: false })
    assert.equal(toggled.status, 200)
    assert.equal(promptProvider.text({ agent: { session: { id: 'side-1' } } }), '')

    // List
    const listed = await callApi('GET', '/api/side-chat/sessions?parent=main-1')
    assert.equal(listed.status, 200)
    assert.equal(listed.json.sessions.length, 1)

    // Delete
    const deleted = await callApi('DELETE', '/api/side-chat/sessions/side-1')
    assert.equal(deleted.status, 200)
    assert.equal(deleted.json.sessions.length, 0)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
