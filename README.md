<p align="center">
  <h1 align="center">RuyiHermes Agent</h1>
  <p align="center"><strong>如意 Hermes — 多模型 AI 编程助手桌面端</strong></p>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-brightgreen" alt="Platform" />
  <img src="https://img.shields.io/badge/electron-40.10.2-9feaf9" alt="Electron" />
  <img src="https://img.shields.io/badge/react-19-61dafb" alt="React 19" />
  <img src="https://img.shields.io/badge/vite-8-646cff" alt="Vite 8" />
  <img src="https://img.shields.io/badge/python-3.11+-3776ab" alt="Python 3.11+" />
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License MIT" />
</p>

<p align="center">
  <a href="#-项目简介">项目简介</a> ·
  <a href="#-桌面端预览">桌面端预览</a> ·
  <a href="#-快速开始">快速开始</a> ·
  <a href="#-配置模型服务商">配置模型</a> ·
  <a href="#-项目架构">项目架构</a> ·
  <a href="#-开发指南">开发指南</a>
</p>

---

## 项目简介

**RuyiHermes Agent** 是基于 [Hermes Agent](https://github.com/NousResearch/hermes-agent) 的定制化分支，集成了 **Electron 桌面客户端**，支持通过自定义 API 端点接入国产大模型服务商（如硅基流动 SiliconFlow、DeepSeek、GLM 等）。

### 核心特性

| 特性 | 说明 |
|------|------|
| **原生桌面应用** | Electron 40 + React 19 + Vite 8 + Tailwind CSS 4，支持 Windows / macOS / Linux |
| **完整 Agent 能力** | 流式对话、工具调用、文件操作、代码执行、会话记忆 |
| **多模型接入** | 支持 30+ 模型服务商，可自定义 OpenAI 兼容端点 |
| **极简 UI 设计** | 白色卡片式界面，暗色/亮色主题，侧边栏预览 |
| **国际化** | 支持中文（简体/繁体）、英文、日文 |
| **安全隔离** | 密钥自动脱敏、Tirith 命令扫描、沙箱执行 |

### 本分支特色

- 已配置 **硅基流动 (SiliconFlow)** 作为模型服务商
- 支持 DeepSeek-V3、GLM-5.2 等国产大模型
- 自定义 OpenAI 兼容端点配置
- Windows 下完整构建与运行指南

---

## 桌面端预览

### 主界面 — AI 对话

<p align="center">
  <img src="apps/desktop/pr-assets/main-interface.png" alt="Hermes 桌面端主界面" width="90%" />
</p>

> 极简白色卡片式 UI，流式输出 AI 回复，实时展示工具调用状态。左侧对话区 + 右侧预览面板，支持文件浏览、语音输入、会话管理。

### 模型服务商配置

<p align="center">
  <img src="apps/desktop/pr-assets/model-settings.png" alt="模型选择设置界面" width="90%" />
</p>

> 内置 30+ 模型服务商，支持一键 OAuth 登录、终端前置认证、API 密钥接入三种方式。可自定义 `custom_providers` 接入任意 OpenAI 兼容端点。

### 会话与文件管理

<p align="center">
  <img src="apps/desktop/pr-assets/session-folders.png" alt="会话与文件夹管理" width="70%" />
</p>

> 多会话管理，源码目录浏览，工具调用结果内联预览。

---

## 快速开始

### 环境要求

- **Node.js** >= 20
- **Python** >= 3.11
- **Git**（首次启动 bootstrap 需要）
- **Windows** / **macOS** / **Linux**

### 1. 克隆仓库

```bash
git clone https://github.com/YOUR_USERNAME/RuyiHermesAgent.git
cd RuyiHermesAgent
```

### 2. 安装依赖

```bash
# 前端依赖（从仓库根目录）
npm install

# Python 虚拟环境
python -m venv venv
# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

pip install -e .
```

### 3. 构建并启动桌面端

```bash
cd apps/desktop

# 构建 Electron 主进程（开发模式）
node scripts/bundle-electron-main.mjs --dev

# 启动桌面应用
# Windows: set ELECTRON_RUN_AS_NODE=
unset ELECTRON_RUN_AS_NODE
npx electron .
```

> **注意**：如果设置了 `ELECTRON_RUN_AS_NODE=1` 环境变量，Electron 会以 Node.js 模式运行而非浏览器模式。启动前务必取消该变量。

---

## 配置模型服务商

配置文件位于 `%LOCALAPPDATA%\hermes\config.yaml`（Windows）或 `~/.hermes/config.yaml`（macOS/Linux）。

### 方式一：自定义 OpenAI 兼容端点（推荐）

适用于硅基流动、DeepSeek API、Ollama、vLLM 等 OpenAI 兼容的服务：

```yaml
# ~/.hermes/config.yaml
model:
  default: deepseek-ai/DeepSeek-V3     # 默认模型
  provider: custom                      # 使用自定义 provider
  base_url: 'https://api.siliconflow.cn/v1'

custom_providers:
  - name: "SiliconFlow"
    base_url: "https://api.siliconflow.cn/v1"
    key_env: "OPENAI_API_KEY"
```

```bash
# ~/.hermes/.env
OPENAI_API_KEY=sk-your-api-key-here
```

### 方式二：内置服务商

Hermes 内置支持 30+ 服务商，运行以下命令交互式选择：

```bash
hermes model
```

支持的服务商包括：

| 服务商 | 接入方式 |
|--------|----------|
| **Nous Portal** | OAuth 一键登录 |
| **OpenRouter** | API 密钥 |
| **Anthropic** | API 密钥 / OAuth |
| **DeepSeek** | API 密钥 |
| **Z.AI / GLM** | API 密钥 |
| **Kimi / Moonshot** | API 密钥 |
| **MiniMax** | API 密钥 / OAuth |
| **GitHub Copilot** | 终端登录 |
| **Qwen Cloud** | API 密钥 / OAuth |
| ... | 共 30+ 选项 |

### 方式三：模型别名

为常用模型创建快捷别名：

```yaml
# config.yaml
model_aliases:
  ds:
    model: "deepseek-ai/DeepSeek-V3"
    provider: custom:siliconflow
  glm:
    model: "zai-org/GLM-5.2"
    provider: custom:siliconflow
```

使用 `/model ds` 或 `/model glm` 快速切换。

---

## 项目架构

```
RuyiHermesAgent/
├── apps/
│   ├── desktop/              # Electron 桌面应用
│   │   ├── electron/         # 主进程 (Node.js)
│   │   │   ├── main.ts       # 入口：窗口管理、后端解析、IPC
│   │   │   └── preload.ts    # 预加载脚本
│   │   ├── src/              # 渲染进程 (React 19)
│   │   │   ├── app/          # 页面路由与布局
│   │   │   ├── components/   # UI 组件库
│   │   │   └── i18n/         # 国际化 (en/ja/zh/zh-hant)
│   │   ├── scripts/          # 构建脚本
│   │   ├── build/            # 安装戳记
│   │   └── dist/             # esbuild 打包产物
│   └── shared/               # 桌面端与 Web 端共享客户端
├── hermes_cli/               # Python CLI / 后端
│   ├── main.py               # CLI 入口
│   ├── auth.py               # 认证与 Provider 解析
│   ├── providers.py          # Provider 注册与发现
│   ├── runtime_provider.py   # 运行时 Provider 解析
│   └── web_server.py         # FastAPI 服务端
├── plugins/                  # 模型 Provider 插件
│   └── model-providers/      # 27 个内置 Provider
│       └── custom/           # 自定义端点 Provider
├── agent/                    # Agent 核心逻辑
├── tools/                    # 工具集
├── skills/                   # 技能定义
├── web/                      # Web 仪表盘
└── venv/                     # Python 虚拟环境
```

### 桌面端启动流程

```text
npm/npx electron .
  └── electron/main.ts (esbuild -> dist/electron-main.mjs)
       ├── 创建 BrowserWindow，加载 Vite 开发服务器
       ├── 解析 Python 后端 (venv > active install > PATH)
       ├── 启动 hermes serve (FastAPI HTTP 服务)
       └── IPC 桥接：renderer <-> main process <-> Python backend
             hermes:api  ->  HTTP fetch  ->  127.0.0.1:{port}
```

### Provider 解析链路

```text
config.yaml model.provider
  -> resolve_provider_full()
    -> 1. 用户自定义 providers: 配置
    -> 2. 内置 models.dev 目录
    -> 3. custom_providers 配置节
    -> 4. 插件注册 (plugins/model-providers/)
  -> resolve_provider() [auth.py]
    -> 别名规范化 -> PROVIDER_REGISTRY 匹配
    -> 回退 auto 检测
  -> _resolve_named_custom_runtime() [runtime_provider.py]
    -> 构建 chat_completions API 配置
```

---

## 开发指南

### 桌面端开发

```bash
cd apps/desktop

# 开发模式（Vite HMR + Electron）
npm run dev

# 仅构建 Electron 主进程
node scripts/bundle-electron-main.mjs --dev

# 清理构建产物
npm run clean
```

### 有用的环境变量

| 变量 | 说明 |
|------|------|
| `HERMES_DESKTOP_IS_PACKAGED` | 模拟生产打包模式 |
| `HERMES_DESKTOP_HERMES_ROOT` | 指定源码目录（绕过 bootstrap） |
| `HERMES_DESKTOP_DEV_SERVER` | 指定 Vite 开发服务器地址 |
| `HERMES_HOME` | 覆盖默认配置目录 |
| `ELECTRON_RUN_AS_NODE` | 启动前务必 unset |

### 构建安装包

```bash
npm run dist:win     # Windows NSIS / MSI
npm run dist:mac     # macOS DMG
npm run dist:linux   # Linux AppImage / deb / rpm
npm run pack         # 仅打包不创建安装器
```

### 故障排查

**桌面端窗口不显示：**
```bash
# 检查并清理 ELECTRON_RUN_AS_NODE
set ELECTRON_RUN_AS_NODE=
npx electron .
```

**Bootstrap 失败：**
```powershell
# 删除安装标记重新 bootstrap
Remove-Item "$env:LOCALAPPDATA\hermes\hermes-agent\.hermes-bootstrap-complete"
Remove-Item -Recurse -Force "$env:LOCALAPPDATA\hermes\hermes-agent\venv"
```

**API 调用失败：**
```bash
# 测试 CLI 是否正常
hermes -z "hello"

# 诊断配置
hermes doctor
hermes model
```

**查看日志：**
```bash
# Windows
type %LOCALAPPDATA%\hermes\logs\desktop.log

# macOS / Linux
cat ~/.hermes/logs/desktop.log
```

---

## 许可证

基于 [MIT LICENSE](LICENSE) 开源。

本项目基于 [Nous Research](https://nousresearch.com) 的 [Hermes Agent](https://github.com/NousResearch/hermes-agent) 构建。

---

<p align="center">
  <sub>Made with ❤️ by RuyiHermes contributors</sub>
</p>
