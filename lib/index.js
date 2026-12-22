// src/index.ts
import { homedir } from "node:os";
import { join } from "node:path";

// src/host/store.ts
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
function emptyData() {
  return {
    version: 1,
    byParent: {},
    activeByParent: {},
    tabBindings: {}
  };
}
var SideChatStore = class {
  constructor(filePath) {
    this.filePath = filePath;
    this.data = this.loadFromDisk();
    this.rebuildIndex();
  }
  data;
  bySideId = /* @__PURE__ */ new Map();
  loadFromDisk() {
    if (!existsSync(this.filePath)) return emptyData();
    try {
      const raw = readFileSync(this.filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === 1 && typeof parsed.byParent === "object" && parsed.byParent !== null) {
        return {
          version: 1,
          byParent: parsed.byParent,
          activeByParent: typeof parsed.activeByParent === "object" && parsed.activeByParent !== null ? parsed.activeByParent : {},
          tabBindings: typeof parsed.tabBindings === "object" && parsed.tabBindings !== null ? parsed.tabBindings : {}
        };
      }
    } catch (error) {
      console.warn(`[side-chat] Failed to read ${this.filePath}, starting fresh:`, error);
    }
    return emptyData();
  }
  rebuildIndex() {
    this.bySideId.clear();
    for (const records of Object.values(this.data.byParent)) {
      for (const rec of records) {
        this.bySideId.set(rec.id, rec);
      }
    }
  }
  saveToDisk() {
    const dir = dirname(this.filePath);
    mkdirSync(dir, { recursive: true });
    const tmpPath = `${this.filePath}.tmp.${process.pid}.${Date.now()}`;
    writeFileSync(tmpPath, JSON.stringify(this.data, null, 2), "utf8");
    renameSync(tmpPath, this.filePath);
  }
  listByParent(parentSessionId) {
    return this.data.byParent[parentSessionId] ?? [];
  }
  getActiveId(parentSessionId) {
    const active = this.data.activeByParent[parentSessionId];
    const list = this.listByParent(parentSessionId);
    if (active && list.some((r) => r.id === active)) return active;
    return list[0]?.id ?? null;
  }
  getBoundId(parentSessionId, tabId) {
    const list = this.listByParent(parentSessionId);
    if (!tabId) return this.getActiveId(parentSessionId);
    const bound = this.data.tabBindings[tabId];
    if (bound && list.some((r) => r.id === bound)) return bound;
    const claimedIds = new Set(Object.values(this.data.tabBindings));
    const unclaimed = list.find((r) => !claimedIds.has(r.id));
    if (unclaimed) {
      this.data.tabBindings[tabId] = unclaimed.id;
      this.saveToDisk();
      return unclaimed.id;
    }
    return null;
  }
  getBySideChatId(sideSessionId) {
    return this.bySideId.get(sideSessionId);
  }
  create(params) {
    const existing = this.bySideId.get(params.sideSessionId);
    if (existing) {
      this.data.activeByParent[existing.parentSessionId] = existing.id;
      if (params.tabId) this.data.tabBindings[params.tabId] = existing.id;
      this.saveToDisk();
      return existing;
    }
    const list = this.data.byParent[params.parentSessionId] ?? [];
    const now = Date.now();
    const defaultTitle = `Side Chat #${list.length + 1}`;
    const record = {
      id: params.sideSessionId,
      parentSessionId: params.parentSessionId,
      title: params.title?.trim() || defaultTitle,
      withContext: params.withContext ?? true,
      createdAt: now,
      updatedAt: now
    };
    this.data.byParent[params.parentSessionId] = [record, ...list];
    this.data.activeByParent[params.parentSessionId] = record.id;
    if (params.tabId) this.data.tabBindings[params.tabId] = record.id;
    this.bySideId.set(record.id, record);
    this.saveToDisk();
    return record;
  }
  update(sideSessionId, patch) {
    const existing = this.bySideId.get(sideSessionId);
    if (!existing) return void 0;
    const updated = {
      ...existing,
      withContext: patch.withContext ?? existing.withContext,
      title: patch.title !== void 0 && patch.title.trim() !== "" ? patch.title.trim() : existing.title,
      updatedAt: Date.now()
    };
    const list = this.data.byParent[existing.parentSessionId] ?? [];
    this.data.byParent[existing.parentSessionId] = list.map((r) => r.id === sideSessionId ? updated : r);
    if (patch.setActive) {
      this.data.activeByParent[existing.parentSessionId] = updated.id;
    }
    if (patch.tabId) {
      this.data.tabBindings[patch.tabId] = updated.id;
    }
    this.bySideId.set(updated.id, updated);
    this.saveToDisk();
    return updated;
  }
  remove(sideSessionId) {
    const existing = this.bySideId.get(sideSessionId);
    if (!existing) return void 0;
    const parentId = existing.parentSessionId;
    const nextList = (this.data.byParent[parentId] ?? []).filter((r) => r.id !== sideSessionId);
    for (const [tId, sId] of Object.entries(this.data.tabBindings)) {
      if (sId === sideSessionId) delete this.data.tabBindings[tId];
    }
    if (nextList.length === 0) {
      delete this.data.byParent[parentId];
      delete this.data.activeByParent[parentId];
    } else {
      this.data.byParent[parentId] = nextList;
      if (this.data.activeByParent[parentId] === sideSessionId) {
        this.data.activeByParent[parentId] = nextList[0].id;
      }
    }
    this.bySideId.delete(sideSessionId);
    this.saveToDisk();
    return {
      parentSessionId: parentId,
      sessions: nextList,
      activeId: this.getActiveId(parentId)
    };
  }
};

// src/host/context-digest.ts
function extractTextFromBlocks(blocks) {
  if (!Array.isArray(blocks)) return { text: "", toolNames: [] };
  const parts = [];
  const toolNames = [];
  for (const item of blocks) {
    if (!item || typeof item !== "object") continue;
    if (item.type === "text" && typeof item.text === "string" && item.text.trim() !== "") {
      parts.push(item.text.trim());
    } else if (item.type === "tool-call" && typeof item.name === "string") {
      toolNames.push(item.name);
    }
  }
  return { text: parts.join("\n"), toolNames };
}
function buildParentContextDigest(events, maxChars = 24e3) {
  const entries = [];
  for (const event of events) {
    if (!event || typeof event !== "object") continue;
    if (event.type === "user/message" && event.data) {
      const source = event.data.source;
      if (source && source.kind && source.kind !== "user") continue;
      const { text } = extractTextFromBlocks(event.data.content);
      if (text) {
        entries.push({ role: "User", text });
      }
    } else if (event.type === "assistant/message" && event.data) {
      const message = event.data.message;
      const { text, toolNames } = extractTextFromBlocks(message?.content);
      const segments = [];
      if (text) segments.push(text);
      if (toolNames.length > 0) {
        segments.push(`[Tools used: ${toolNames.join(", ")}]`);
      }
      if (segments.length > 0) {
        entries.push({ role: "Assistant", text: segments.join("\n") });
      }
    }
  }
  if (entries.length === 0) {
    return {
      text: "",
      summary: { turnCount: 0, charCount: 0, hasContext: false }
    };
  }
  const formatted = [];
  let totalChars = 0;
  let truncated = false;
  for (let i = entries.length - 1; i >= 0; i--) {
    const entry = entries[i];
    const block = `### ${entry.role}
${entry.text}`;
    if (totalChars + block.length > maxChars && formatted.length > 0) {
      truncated = true;
      break;
    }
    const clipped = block.length > maxChars ? `${block.slice(0, maxChars)}
... [truncated]` : block;
    formatted.unshift(clipped);
    totalChars += clipped.length;
  }
  const totalTurns = entries.filter((e) => e.role === "User").length || entries.length;
  const keptTurns = formatted.filter((block) => block.startsWith("### User\n")).length || formatted.length;
  const header = [
    '<side_chat_main_session_context readonly="true">',
    `You are an independent Agent running inside the Right Sidebar "Side Chat" panel alongside the user's main conversation.`,
    "Below is a READ-ONLY snapshot of the user's main conversation for background reference.",
    "Rules:",
    "- Answer the user's side questions independently and concisely.",
    "- Your replies stay inside this Side Chat and do NOT appear in or modify the main conversation.",
    "- You have full access to your own tools in the workspace when needed.",
    truncated ? `- (Showing the latest ${keptTurns} of ${totalTurns} turns from the main conversation to fit the context budget.)` : "",
    "",
    formatted.join("\n\n"),
    "</side_chat_main_session_context>"
  ].filter((line) => line !== "").join("\n");
  return {
    text: header,
    summary: {
      turnCount: totalTurns,
      charCount: header.length,
      hasContext: true
    }
  };
}

// src/index.ts
var name = "side-chat";
var inject = ["sessions", "sessionPersistence", "systemPrompt", "webServer"];
var API_PREFIX = "/api/side-chat";
var MAX_BODY_BYTES = 64 * 1024;
function defaultStoragePath() {
  const dshHome = process.env.DSH_HOME || join(homedir(), ".dsh");
  return join(dshHome, "side-chat-links.json");
}
async function readJsonBody(req) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
    total += buf.length;
    if (total > MAX_BODY_BYTES) {
      throw new Error("Request body too large");
    }
    chunks.push(buf);
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  return JSON.parse(raw);
}
function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  });
  res.end(body);
}
function apply(ctx, config = {}) {
  const storagePath = config.storagePath || defaultStoragePath();
  const maxContextChars = config.maxContextChars ?? 24e3;
  const store = new SideChatStore(storagePath);
  const coldDigestCache = /* @__PURE__ */ new Map();
  async function resolveParentDigest(parentSessionId) {
    const live = ctx.sessions.get(parentSessionId);
    if (live) {
      const digest = buildParentContextDigest(live.snapshotEvents(), maxContextChars);
      coldDigestCache.set(parentSessionId, digest);
      return digest;
    }
    try {
      const persisted = await ctx.sessionPersistence.load(parentSessionId);
      if (persisted && Array.isArray(persisted.events)) {
        const digest = buildParentContextDigest(persisted.events, maxContextChars);
        coldDigestCache.set(parentSessionId, digest);
        return digest;
      }
    } catch (error) {
      console.warn(`[side-chat] Could not load persisted parent session ${parentSessionId}:`, error);
    }
    return { text: "", summary: { turnCount: 0, charCount: 0, hasContext: false } };
  }
  function getParentDigestSync(parentSessionId) {
    const live = ctx.sessions.get(parentSessionId);
    if (live) {
      const digest = buildParentContextDigest(live.snapshotEvents(), maxContextChars);
      coldDigestCache.set(parentSessionId, digest);
      return digest.text;
    }
    return coldDigestCache.get(parentSessionId)?.text ?? "";
  }
  ctx.effect(() => ctx.systemPrompt.context({
    name: "side-chat:parent-context",
    order: 900,
    interpolate: false,
    required: true,
    text: (assembleCtx) => {
      const sessionId = assembleCtx.agent?.session?.id;
      if (!sessionId) return "";
      const record = store.getBySideChatId(sessionId);
      if (!record || !record.withContext) return "";
      return getParentDigestSync(record.parentSessionId);
    }
  }), "side-chat: parent context provider");
  ctx.effect(() => ctx.webServer.register({
    kind: "prefix",
    path: API_PREFIX,
    auth: "required",
    handler: async (req, res, peer) => {
      if (peer === void 0) {
        sendJson(res, 401, { error: "Unauthorized" });
        return;
      }
      const method = (req.method || "GET").toUpperCase();
      const url = new URL(req.url || "/", "http://localhost");
      const subPath = url.pathname.slice(API_PREFIX.length) || "/";
      try {
        if (method === "GET" && subPath === "/sessions") {
          const parentSessionId = url.searchParams.get("parent")?.trim();
          if (!parentSessionId) {
            sendJson(res, 400, { error: "Missing required query parameter: parent" });
            return;
          }
          const tabId = url.searchParams.get("tabId")?.trim() || void 0;
          const { summary } = await resolveParentDigest(parentSessionId);
          const payload = {
            parentSessionId,
            sessions: store.listByParent(parentSessionId),
            activeId: store.getActiveId(parentSessionId),
            boundId: store.getBoundId(parentSessionId, tabId),
            parentSummary: summary
          };
          sendJson(res, 200, payload);
          return;
        }
        if (method === "POST" && subPath === "/sessions") {
          const body = await readJsonBody(req);
          if (!body.parentSessionId || !body.sideSessionId) {
            sendJson(res, 400, { error: "parentSessionId and sideSessionId are required" });
            return;
          }
          const record = store.create({
            parentSessionId: body.parentSessionId,
            sideSessionId: body.sideSessionId,
            tabId: body.tabId,
            title: body.title,
            withContext: body.withContext
          });
          const { summary } = await resolveParentDigest(body.parentSessionId);
          sendJson(res, 201, {
            record,
            sessions: store.listByParent(body.parentSessionId),
            activeId: store.getActiveId(body.parentSessionId),
            boundId: record.id,
            parentSummary: summary
          });
          return;
        }
        if (method === "POST" && subPath === "/refresh-context") {
          const body = await readJsonBody(req);
          if (!body.parentSessionId) {
            sendJson(res, 400, { error: "parentSessionId is required" });
            return;
          }
          const { summary } = await resolveParentDigest(body.parentSessionId);
          const payload = {
            parentSessionId: body.parentSessionId,
            parentSummary: summary
          };
          sendJson(res, 200, payload);
          return;
        }
        const sessionMatch = subPath.match(/^\/sessions\/([^/]+)$/);
        if (sessionMatch) {
          const sideSessionId = decodeURIComponent(sessionMatch[1]);
          if (method === "PATCH") {
            const body = await readJsonBody(req);
            const record = store.update(sideSessionId, body);
            if (!record) {
              sendJson(res, 404, { error: `Side chat not found: ${sideSessionId}` });
              return;
            }
            const { summary } = await resolveParentDigest(record.parentSessionId);
            sendJson(res, 200, {
              record,
              sessions: store.listByParent(record.parentSessionId),
              activeId: store.getActiveId(record.parentSessionId),
              parentSummary: summary
            });
            return;
          }
          if (method === "DELETE") {
            const removed = store.remove(sideSessionId);
            if (!removed) {
              sendJson(res, 404, { error: `Side chat not found: ${sideSessionId}` });
              return;
            }
            sendJson(res, 200, { ok: true, ...removed });
            return;
          }
        }
        sendJson(res, 404, { error: `Unknown route: ${method} ${subPath}` });
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("[side-chat] Route error:", error);
        sendJson(res, 500, { error: message });
      }
    }
  }), "side-chat: HTTP API");
  console.log(`[side-chat] Plugin loaded (store: ${storagePath})`);
}
export {
  SideChatStore,
  apply,
  buildParentContextDigest,
  inject,
  name
};
//# sourceMappingURL=index.js.map
