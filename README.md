<p align="center">
  <img src=".github/assets/social-preview.svg" alt="Google Antigravity Chinese Localization" width="100%" />
</p>

<div align="center">

# Google Antigravity 深度汉化补丁与自愈系统

**真正永久自愈 · 深度无死角汉化 · 官方更新零感跟随 · 零中断热注入**

[![Release](https://img.shields.io/github/v/release/good9527/Antigravity-Chinese-Patch?style=flat-square&labelColor=18181b&color=3b82f6&label=Release)](https://github.com/good9527/Antigravity-Chinese-Patch/releases)
[![CI Build](https://img.shields.io/github/actions/workflow/status/good9527/Antigravity-Chinese-Patch/ci.yml?style=flat-square&labelColor=18181b&color=059669&label=CI%20Build)](https://github.com/good9527/Antigravity-Chinese-Patch/actions)
[![Tests](https://img.shields.io/badge/Tests-111%2F111%20Passed-059669?style=flat-square&labelColor=18181b)](https://github.com/good9527/Antigravity-Chinese-Patch/actions)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-27272a?style=flat-square&labelColor=18181b)](https://github.com/good9527/Antigravity-Chinese-Patch)
[![License](https://img.shields.io/badge/License-MIT-27272a?style=flat-square&labelColor=18181b)](LICENSE)

**四级自愈守护架构：解决「官方更新覆写」、「Windows 文件锁占用」、「动态额度倒计时截断」三大核心痛点。**

[极速一键安装](#quick-install) · [四级自愈架构](#architecture) · [方案横向对比](#comparison) · [一键体检诊断](#doctor) · [命令行参数](#cli-options) · [常见问答](#faq)

</div>

---

<a id="quick-install"></a>
## 极速一键安装

<p align="center">
  <img src=".github/assets/showcase.jpg" alt="Google Antigravity 汉化前后界面对比" width="100%" />
</p>

### Windows（PowerShell · 推荐）

```powershell
irm https://fastly.jsdelivr.net/gh/good9527/Antigravity-Chinese-Patch@main/install.ps1 | iex
```

> [!TIP]
> - **零中断热生效**：采用 Win32 `FileShare.ReadWrite` 内存流穿透写入，无需关闭正在运行的 Antigravity，50ms 内完成原位注入。
> - **全界面覆盖**：覆盖动态额度倒计时、模型用量面板、沙箱权限、系统菜单与全部设置项。
> - **官方升级自愈**：后台守护进程自动捕获官方更新并秒级重新注入，无需人工重装补丁。

<details>
<summary><b>备用网络安装源（CDN 镜像 / GitHub Raw 直连）</b></summary>

```powershell
# 备用源 1 (jsDelivr CDN):
irm https://cdn.jsdelivr.net/gh/good9527/Antigravity-Chinese-Patch@main/install.ps1 | iex

# 备用源 2 (GitHub Raw 直连):
irm https://raw.githubusercontent.com/good9527/Antigravity-Chinese-Patch/main/install.ps1 | iex
```

</details>

### macOS & Linux（终端直接运行）

```bash
curl -fsSL https://fastly.jsdelivr.net/gh/good9527/Antigravity-Chinese-Patch@main/install.sh | bash
```

### 离线环境 / 内网部署

1. 前往 [Releases](https://github.com/good9527/Antigravity-Chinese-Patch/releases) 下载最新的 `Antigravity-Chinese-Universal-Offline.zip` 离线包。
2. 解压后在目录内运行：
   - **Windows**：双击运行 `install.bat`，或在 PowerShell 中执行 `powershell -ExecutionPolicy Bypass -File install.ps1`
   - **macOS / Linux**：终端执行 `bash install.sh`
3. 全程零外部网络依赖，本地完成注入与守护部署。

---

<a id="doctor"></a>
## 一键体检与自愈诊断

遇到补丁状态异常或需要检查环境健康度时，运行内置诊断命令：

```powershell
powershell -ExecutionPolicy Bypass -File install.ps1 -Doctor
```

- 自动输出 100 分制环境健康度评估报告。
- 逐项核查：客户端版本、ASAR / Preload 注入状态、后台守护进程 PID、计划任务注册状态以及 CDN 节点网络延迟。
- 检测到异常时自动给出对应的单命令修复建议。

<a id="cli-options"></a>
### Windows CLI 参数参考

| 参数 | 别名 | 说明 |
|---|---|---|
| `-Install` | `-i` | 执行标准安装并部署后台自愈守护（默认动作） |
| `-Check` | `-c` | 仅检查当前安装与注入状态，不修改任何文件 |
| `-Doctor` | `-doc`, `-diag` | 运行 100 分制环境体检并输出诊断报告 |
| `-Restore` | `-r` | 从备份字节级还原官方原始英文界面 |
| `-Uninstall` | `-u` | 彻底卸载汉化补丁、清理守护进程与计划任务 |
| `-Daemon` | `-DaemonOn`, `-DaemonOff` | 管理后台自愈守护开关（`enable` / `disable` / `status`） |
| `-Quiet` | `-q`, `-Silent` | 静默运行模式，适合自动化脚本调用 |
| `-Path <Dir>` | `-p` | 手动指定 Antigravity 安装目录路径 |
| `-Json` | — | 以结构化 JSON 格式输出检查或诊断结果 |

---

<a id="comparison"></a>
## 方案横向对比

| 核心维度 | 传统第三方替换脚本 | 本项目 (`Antigravity-Chinese-Patch`) |
|---|---|---|
| **官方静默更新保活** | 升级后立即失效，需重新手动打补丁 | 四级自愈守护架构，更新覆写后毫秒级捕获并 50ms 内修复 |
| **Windows 运行时文件锁** | 提示文件占用失败，需强制杀进程丢失会话 | 原生 `FileShare.ReadWrite` 内存流穿透写入，零会话中断 |
| **动态额度倒计时解析** | 英文文案被截断为 `wee...`，时间展示残缺 | `formatQuotaDuration` 智能解析并紧凑排版，完整无截断 |
| **代码与终端沙箱隔离** | 容易误伤代码编辑区、语法高亮与终端输入 | 严格白名单隔离 Monaco / Xterm / CodeMirror，零代码污染 |
| **自动化测试验证** | 缺少测试保障，依赖人工试错 | **111 项**多层级对抗测试全覆盖，GitHub CI 每次提交自动验证 |
| **一键无损还原原版** | 无原始文件备份，出错只能重装客户端 | 安装自动保存完整官方备份，`-Restore` 一键字节级还原 |

---

<a id="architecture"></a>
## 四级自愈架构

通过启动前置拦截、实时目录监听、内存流穿透注入与后台轻量巡检四道防线，确保汉化状态长期稳定在线：

```mermaid
graph LR
    A["启动客户端"] --> B["Tier 1: 启动前置拦截<br/>(10ms 热校验)"]
    B --> C["完整中文界面"]
    D["官方后台更新"] --> E["Tier 2: 实时文件监听<br/>(FileSystemWatcher)"]
    E --> F["Tier 3: 内存流原位注入<br/>(穿透文件锁 < 50ms)"]
    F --> C
    G["系统开机重启"] --> H["Tier 4: 双重自启守护<br/>(计划任务 + 10s 轻量心跳巡检)"]
    H --> E
```

1. **Tier 1（启动前置拦截 · Pre-Launch Hook）**：在启动入口植入 10ms 级校验钩子，启动客户端时自动核验并维持中文状态。
2. **Tier 2（实时文件监听 · FileSystemWatcher）**：常驻后台低开销监听客户端资源目录，在官方静默更新覆写文件的瞬间触发响应。
3. **Tier 3（内存流原位穿透 · In-Place Stream Injection）**：利用 Win32 文件共享流直接原位写入补丁，软件运行期间即可安全完成热更新。
4. **Tier 4（双重自启守护 · Dual Persistence）**：结合系统计划任务开机自启与 **10s 轻量心跳巡检**，守护进程意外退出时自动拉起恢复监控。

---

<a id="faq"></a>
## 常见问答

<details open>
<summary><b>Q1：汉化完成后需要重启电脑吗？如何立即看到效果？</b></summary>

不需要重启电脑。脚本采用原位热注入技术，执行完成后在 Antigravity 窗口内按下 `Ctrl + R`（重新加载窗口），或重启 Antigravity 客户端即可生效。

</details>

<details>
<summary><b>Q2：为什么官方更新后汉化依然有效，不需要手动重装？</b></summary>

后台自愈守护服务持续监控客户端资源目录（并辅以 10s 轻量心跳巡检）。一旦检测到官方更新覆盖了原始资源，守护进程会在 50ms 内自动完成二次注入，全程无感恢复。

</details>

<details>
<summary><b>Q3：汉化会影响代码生成、高亮展示或终端命令吗？</b></summary>

不会。补丁内置严格的 DOM 安全隔离策略，显式跳过 Monaco Editor、CodeMirror、代码块、终端输出及用户输入区域，仅针对应用菜单、侧边栏、模型用量面板与系统设置进行本地化映射。

</details>

<details>
<summary><b>Q4：如何还原官方英文原版或彻底卸载？</b></summary>

安装脚本在首次注入前已自动保存原始文件备份。如需还原原版英文界面，执行：

```powershell
powershell -ExecutionPolicy Bypass -File install.ps1 -Restore
```

如需彻底卸载补丁并清理所有后台守护进程与计划任务，执行：

```powershell
powershell -ExecutionPolicy Bypass -File install.ps1 -Uninstall
```

</details>

---

## 开源项目矩阵

| 项目 | 定位 | 核心特性 |
|---|---|---|
| [**Claude-Desktop-Chinese**](https://github.com/good9527/Claude-Desktop-Chinese) | Claude Desktop 全量汉化 | 22,337 词条 100% 覆盖、ICU AST 零维校验、MSIX 受保护目录穿透、PowerShell 5.1/7+ 零 BOM |
| [**Antigravity-Chinese-Patch**](https://github.com/good9527/Antigravity-Chinese-Patch) | Google Antigravity 汉化补丁 | **本项目**：四级自愈守护、内存流热注入、动态额度解析、111 项 CI 对抗测试 |
| [**win-automation-mcp**](https://github.com/good9527/win-automation-mcp) | Windows 桌面自动化 MCP | 原生 Win32 / UIAutomation API、13 个离线 MCP 工具、毫秒级窗口与键鼠控制 |
| [**ovobj-converter**](https://github.com/good9527/ovobj-converter) | 奥维 `.ovobj` 矢量解码器 | 纯 Python 二进制逆向解析与编码、支持 SHP/DXF/GeoJSON/KML 等多格式转换 |
| [**china-medical-insurance**](https://github.com/good9527/china-medical-insurance) | 全国医保待遇估算平台 | 覆盖 348 个统筹区公开政策、7,184 项断言校验 · [在线访问](https://good9527.github.io/china-medical-insurance/) |

---

## Star History

<p align="center">
  <a href="https://star-history.com/#good9527/Antigravity-Chinese-Patch&Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/good9527/Antigravity-Chinese-Patch/main/.github/assets/star-history-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/good9527/Antigravity-Chinese-Patch/main/.github/assets/star-history-light.svg" />
      <img alt="Star History Chart" src="https://raw.githubusercontent.com/good9527/Antigravity-Chinese-Patch/main/.github/assets/star-history-dark.svg" width="100%" />
    </picture>
  </a>
</p>

---

## 免责声明与联系

- 本项目为开源技术研究与辅助工具，仅供个人学习与交流使用。
- 补丁涉及的原客户端及界面文本版权均归 Google 官方所有。
- 技术反馈与联系邮箱：[keepkid0824@gmail.com](mailto:keepkid0824@gmail.com)
