# 智能景区导览 AI 数字人系统

基于需求文档实现的本地可运行演示版，覆盖游客交互端、管理后台端、知识库维护、路线推荐、数字人形象切换与运营分析。

## 已实现范围

- 游客端
  - 文本提问
  - 浏览器语音识别输入
  - 数字人语音播报与口型动画
  - 多轮会话上下文补全
  - 兴趣标签与游览时长驱动的路线推荐
- 管理后台
  - 管理员登录鉴权
  - 知识条目增删改查
  - 文档上传与自动分块入库
  - 数字人形象切换
  - 数据看板与感受度报告
- 本地 AI / RAG 演示链路
  - 轻量向量化
  - FAQ + 知识条目检索
  - 规则化情感分析
  - 路线推荐打分

## 技术方案

- 前端：原生 `HTML / CSS / JavaScript`
- 后端：Node.js 原生 `http` 服务
- 数据存储：本地 `JSON` 文件
- 文档解析：`TXT / MD` 直接解析，`PDF / DOCX` 通过 Python 脚本调用 `pypdf` 与 `python-docx`
- 语音能力
  - ASR：浏览器 `SpeechRecognition / webkitSpeechRecognition`
  - TTS：浏览器 `speechSynthesis`

## 启动

优先推荐自动选端口启动：

```bash
node scripts/start-local.cjs
```

或者固定 3000 端口启动：

```bash
node server.js
```

如果 3000 已被占用，可以手动指定端口：

```bash
set PORT=3339 && node server.js
```

启动后访问：

- 游客端：`http://localhost:<port>/`
- 管理后台：`http://localhost:<port>/admin`

## 管理员账号

- 用户名：`admin`
- 密码：`admin123`

## 测试

```bash
node tests/api.test.mjs
```

## Cloud LLM

The interaction APIs now support a non-local cloud model through an OpenAI-compatible `chat/completions` interface.

Quick start:

```bash
npm run start:cloud
```

The startup script reads [`.env.llm.local`](C:/Users/lenovo/Documents/AI%20new/.env.llm.local). Replace `LLM_API_KEY=your_api_key_here` with a real key before starting if you want real model responses.

You can still start it manually with environment variables:

```bash
set LLM_PROVIDER=openai-compatible
set LLM_BASE_URL=https://api.openai.com/v1
set LLM_API_KEY=your_api_key
set LLM_MODEL=gpt-4.1-mini
node server.js
```

Supported env vars:

- `LLM_ENABLED=0` disables model calls and uses the built-in rule fallback
- `LLM_PROVIDER` is metadata only and defaults to `openai-compatible`
- `LLM_BASE_URL` is the remote API base URL
- `LLM_API_KEY` is the cloud model API key
- `LLM_MODEL` is the remote model name
- `LLM_TIMEOUT_MS` controls per-request timeout

## 目录结构

```text
public/          前端页面与脚本
scripts/         启动与文档解析脚本
data/            本地数据库与上传资料
docs/            设计说明
tests/           API 验证脚本
server.js        服务端入口
```

## 当前边界

- 这是演示版，不接入真实 `Whisper / TTS / LLM / 向量数据库`
- 语音输入依赖浏览器能力，不支持的浏览器会退回文本模式
- 当前内置的是西湖示范数据；比赛环境下可直接替换为官方资料包并重新导入

## 赛前建议

1. 用官方示范景区资料包替换内置知识
2. 补充标准测试集与命中率评测脚本
3. 接入真实 `ASR / TTS / LLM` 与 `Live2D / MuseTalk` 驱动，提升自然度与评分上限
