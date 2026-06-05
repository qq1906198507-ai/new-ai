import assert from "node:assert/strict";
import { spawn } from "node:child_process";

const port = 3210;
const baseUrl = `http://127.0.0.1:${port}`;
const server = spawn("node", ["server.js"], {
  cwd: process.cwd(),
  env: { ...process.env, PORT: String(port), LLM_ENABLED: "0" },
  stdio: "inherit"
});

try {
  await waitForHealth();

  const meta = await fetchJson("/api/v1/meta");
  assert.ok(meta.scenicArea.name);

  const visitorRegistration = await fetchJson("/api/v1/visitor/register", {
    method: "POST",
    body: {
      account: `visitor_${Date.now()}`,
      password: "visitor123",
      name: "Test Visitor",
      phone: "13800000000"
    }
  });
  assert.ok(visitorRegistration.token);
  assert.equal(visitorRegistration.user.name, "Test Visitor");

  const visitorSession = await visitorFetch("/api/v1/visitor/session", visitorRegistration.token, {
    method: "POST",
    body: {
      interests: ["历史文化"],
      plannedDuration: 180
    }
  });
  assert.ok(visitorSession.session_id);

  const reply = await visitorFetch("/api/v1/interaction/text", visitorRegistration.token, {
    method: "POST",
    body: {
      text: "雷峰塔有什么历史故事？",
      session_id: visitorSession.session_id,
      interests: ["历史文化"],
      plannedDuration: 180
    }
  });
  assert.equal(typeof reply.answer_text, "string");
  assert.ok(reply.answer_text.length > 0);

  const login = await fetchJson("/api/v1/admin/login", {
    method: "POST",
    body: {
      username: "admin",
      password: "admin123"
    }
  });
  assert.ok(login.token);

  const adminUsers = await adminFetch("/api/v1/admin/users", login.token);
  assert.ok(adminUsers.length >= 1);

  const createdAdmin = await adminFetch("/api/v1/admin/users", login.token, {
    method: "POST",
    body: {
      username: `editor_${Date.now()}`,
      displayName: "Editor Tester",
      password: "edit1234",
      role: "editor"
    }
  });
  assert.equal(createdAdmin.role, "editor");

  const visitorUsers = await adminFetch("/api/v1/admin/visitor-users", login.token);
  assert.ok(visitorUsers.some((item) => item.account === visitorRegistration.user.account));

  const knowledge = await adminFetch("/api/v1/knowledge/items?page=1&size=20", login.token);
  assert.ok(knowledge.items.length >= 1);

  const settings = await adminFetch("/api/v1/admin/settings", login.token);
  assert.ok(settings.assistantName);
  assert.ok(Array.isArray(settings.quickQuestions));
  assert.ok(settings.llmConfig);

  const updatedSettings = await adminFetch("/api/v1/admin/settings", login.token, {
    method: "PUT",
    body: {
      assistantName: "LakeGuideBot",
      welcomeMessage: "Welcome to West Lake. I can explain spots and suggest routes.",
      systemPrompt: "Keep answers concise and grounded in the local knowledge base.",
      llmConfig: {
        provider: "openai-compatible",
        baseUrl: "https://api.openai.com/v1",
        model: "gpt-4.1-mini",
        apiKey: "test-api-key",
        timeoutMs: 12000,
        enabled: false
      },
      quickQuestions: ["How to tour West Lake in half a day?", "Which route is best for photography?"]
    }
  });
  assert.equal(updatedSettings.assistantName, "LakeGuideBot");
  assert.equal(updatedSettings.quickQuestions.length, 2);
  assert.equal(updatedSettings.llmConfig.model, "gpt-4.1-mini");
  assert.equal(updatedSettings.llmConfig.enabled, false);

  const dashboard = await adminFetch("/api/v1/analytics/dashboard?period=week", login.token);
  assert.ok(Array.isArray(dashboard.kpi_cards));
  assert.ok(Array.isArray(dashboard.top_questions));

  console.log("API tests passed");
} finally {
  server.kill();
}

async function waitForHealth() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      await fetchJson("/api/v1/health");
      return;
    } catch {
      await delay(200);
    }
  }
  throw new Error("Server did not become healthy");
}

async function fetchJson(pathname, options = {}) {
  const response = await fetch(`${baseUrl}${pathname}`, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json"
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.message || "Request failed");
  }
  return payload.data;
}

async function adminFetch(pathname, token, options = {}) {
  const response = await fetch(`${baseUrl}${pathname}`, {
    method: options.method || "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.body ? { "Content-Type": "application/json" } : {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.message || "Request failed");
  }
  return payload.data;
}

async function visitorFetch(pathname, token, options = {}) {
  const response = await fetch(`${baseUrl}${pathname}`, {
    method: options.method || "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.body ? { "Content-Type": "application/json" } : {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.message || "Request failed");
  }
  return payload.data;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
