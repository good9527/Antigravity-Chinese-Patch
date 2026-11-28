#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
tests/test_v236_upgrades.py
Verification suite for Antigravity 2.36.0 dictionary expansion, DOM engine fixes,
Electron main-process hook (dist/main-patch.js), and PowerShell/Shell installer scripts.
"""

import json
import os
import shutil
import subprocess
import unittest

PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
DIST_DIR = os.path.join(PROJECT_ROOT, "dist")
DICT_PATH = os.path.join(DIST_DIR, "dictionary.json")
ENGINE_PATH = os.path.join(DIST_DIR, "engine.js")
PRELOAD_PATH = os.path.join(DIST_DIR, "preload.js")
MAIN_PATCH_PATH = os.path.join(DIST_DIR, "main-patch.js")


class TestAntigravity236EngineUpgrades(unittest.TestCase):
    """Tier 1: Real Node.js execution tests for dist/engine.js v2.36.0 enhancements."""

    TIER = 1

    @classmethod
    def setUpClass(cls):
        cls.node_path = shutil.which("node")
        if not cls.node_path:
            raise unittest.SkipTest("Node.js not available on PATH")

    def _run_node(self, js_code):
        proc = subprocess.run(
            [self.node_path, "-e", js_code],
            cwd=PROJECT_ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            timeout=15,
        )
        self.assertEqual(
            proc.returncode,
            0,
            f"Node failed (rc={proc.returncode}):\nSTDOUT:\n{proc.stdout}\nSTDERR:\n{proc.stderr}",
        )
        return proc.stdout.strip()

    def test_01_engine_standalone_and_v236_dynamic_patterns(self):
        """dist/engine.js loads standalone without Electron and translates 2.36.0 patterns."""
        js = f"""
        const eng = require({json.dumps(ENGINE_PATH)});
        const cases = [
          ["Thought for 0.8s", "思考中 (0.8秒)"],
          ["Working for 3.4s", "处理中 (3.4秒)"],
          ["Worked for 1m 20s", "处理耗时 1分钟 20秒"],
          ["Working \\u00b7 12s", "处理中 \\u00b7 12秒"],
          ["Thinking (8s)\\u2026", "思考中 (8秒)\\u2026"],
          ["Using browser \\u00b7 Thinking\\u2026", "正在使用浏览器 \\u00b7 思考中\\u2026"],
          ["Using browser \\u00b7 Thinking (9s)\\u2026", "正在使用浏览器 \\u00b7 思考中 (9秒)\\u2026"],
          ["Still thinking, 15 seconds", "仍在思考中，已耗时 15 秒"],
          ["2d 5h 10m left", "剩余 2天 5小时 10分钟"],
          ["5h 10m left", "剩余 5小时 10分钟"],
          ["5h limit", "5小时限额"],
          ["3 Files With Changes", "3 个文件有更改"],
          ["2 Side Questions", "2 条支线提问"],
          ["Plan, 3 of 8 steps done", "计划：已完成 3/8 步"],
          ["3/8 steps", "3/8 步"],
          ["Starting 2 subagents", "正在启动 2 个子智能体"],
          ["3 Queues after the turn", "3 条将在本轮后排队发送"],
          ["1 Sends immediately", "1 条将立即发送"],
          ["Version 2.36.0", "版本 2.36.0"],
          ["Welcome back, Alex. Where should we pick up?", "欢迎回来，Alex。今天想从哪里继续？"],
          ["Checking\\u2026", "正在检查…"]
        ];
        for (const [inp, expected] of cases) {{
          const actual = eng.translateText(inp);
          if (actual !== expected) {{
            console.error(`Mismatch for "${{inp}}": got "${{actual}}", expected "${{expected}}"`);
            process.exit(2);
          }}
        }}
        if (eng.translateText("设置") !== null) process.exit(3);
        if (eng.translateText("12345") !== null) process.exit(4);
        console.log("OK");
        """
        self.assertEqual(self._run_node(js), "OK")

    def test_02_bypass_token_precision_and_content_protection(self):
        """group/terminal-card is NOT bypassed while .terminal, user bubble & file tree ARE bypassed."""
        js = f"""
        const eng = require({json.dumps(ENGINE_PATH)});
        const makeEl = (tag, cls, attrs = {{}}, prev = null) => ({{
          nodeType: 1,
          tagName: tag.toUpperCase(),
          className: cls,
          previousElementSibling: prev,
          getAttribute: (k) => (k in attrs ? attrs[k] : (k === 'class' ? cls : null)),
          hasAttribute: (k) => k in attrs,
        }});
        if (eng.isBypassedElement(makeEl('div', 'group/terminal-card flex')) !== false) process.exit(10);
        if (eng.isBypassedElement(makeEl('div', 'terminal xterm-wrapper')) !== true) process.exit(11);
        if (eng.isBypassedElement(makeEl('div', 'xterm-screen')) !== true) process.exit(12);
        if (eng.isBypassedElement(makeEl('div', 'prose', {{ 'data-testid': 'user-message-content' }})) !== true) process.exit(13);
        const iconSibling = makeEl('div', 'shrink-0', {{ 'data-testid': 'file-tree-node-icon' }});
        const fileNameDiv = makeEl('div', 'truncate', {{}}, iconSibling);
        if (eng.isBypassedElement(fileNameDiv) !== true) process.exit(14);
        console.log("BYPASS_OK");
        """
        self.assertEqual(self._run_node(js), "BYPASS_OK")


class TestElectronMainProcessHook(unittest.TestCase):
    """Tier 1: Verify dist/main-patch.js Electron Menu, Tray, Updater & Dialog localization."""

    TIER = 1

    @classmethod
    def setUpClass(cls):
        cls.node_path = shutil.which("node")
        if not cls.node_path:
            raise unittest.SkipTest("Node.js not available on PATH")

    def test_01_main_patch_pure_ascii(self):
        with open(MAIN_PATCH_PATH, "rb") as f:
            raw = f.read()
        non_ascii = [b for b in raw if b > 127]
        self.assertEqual(len(non_ascii), 0, "dist/main-patch.js contains non-ASCII bytes")

    def test_02_electron_hooks_behavior(self):
        js = f"""
        const mod = require({json.dumps(MAIN_PATCH_PATH)});
        const api = mod.__agyMainPatchTest;
        const ctxTemplate = [
          {{ id: 'a1', label: 'Archive Conversation' }},
          {{ id: 'a2', label: 'Fork in New Git Worktree', submenu: [{{ id: 's1', label: 'Open in New Tab' }}] }}
        ];
        const fakeAppMenu = {{
          items: [
            {{ label: 'File', submenu: {{ items: [{{ label: 'New Window' }}] }} }},
            {{ label: 'View', submenu: {{ items: [{{ label: 'Zoom In' }}] }} }},
            {{ label: 'Help', submenu: {{ items: [{{ label: 'Docs' }}] }} }},
            {{ id: 'check-for-updates', label: 'Check for Updates' }}
          ]
        }};
        let builtTemplate = null;
        let trayMenuSeen = null;
        let dialogSeen = null;
        class FakeTray {{
          setContextMenu(m) {{ trayMenuSeen = m; }}
        }}
        const fakeElectron = {{
          Menu: {{
            buildFromTemplate(t) {{ builtTemplate = t; return {{ items: t }}; }},
            setApplicationMenu(m) {{ return m; }},
            prototype: {{ insert() {{}}, append() {{}} }}
          }},
          Tray: FakeTray,
          dialog: {{
            showMessageBox(win, opts) {{ dialogSeen = opts || win; return Promise.resolve({{ response: 1 }}); }},
            showErrorBox(title, body) {{ dialogSeen = {{ title, body }}; }}
          }}
        }};
        api.installElectronHooks(fakeElectron);

        // 1. Context menu template cloned & translated
        fakeElectron.Menu.buildFromTemplate(ctxTemplate);
        if (ctxTemplate[0].label !== 'Archive Conversation') process.exit(20);
        if (builtTemplate[0].label !== '归档对话') process.exit(21);
        if (builtTemplate[1].submenu[0].label !== '在新选项卡中打开') process.exit(22);

        // 2. App menu translated while File/View/Help lookup still works for addWslConnectMenu
        fakeElectron.Menu.setApplicationMenu(fakeAppMenu);
        if (fakeAppMenu.items[0].label !== '文件') process.exit(23);
        const foundFile = fakeAppMenu.items.find(it => it.label === 'File');
        if (!foundFile || foundFile !== fakeAppMenu.items[0]) process.exit(24);
        if (fakeAppMenu.items[3].label !== '检查更新') process.exit(25);
        fakeAppMenu.items[3].label = 'Checking for Updates...';
        if (fakeAppMenu.items[3].label !== '正在检查更新...') process.exit(26);

        // 3. Tray context menu count translation
        const tray = new fakeElectron.Tray();
        const tMenu = {{ items: [{{ id: 'running-agents', label: '2 agents running' }}, {{ label: 'Quit' }}] }};
        tray.setContextMenu(tMenu);
        if (trayMenuSeen.items[0].label !== '2 个智能体运行中') process.exit(27);
        if (trayMenuSeen.items[1].label !== '退出') process.exit(28);

        // 4. Native Quit confirmation dialog translation
        fakeElectron.dialog.showMessageBox({{}}, {{
          title: 'Confirm Quit',
          message: 'Are you sure you want to quit?',
          buttons: ['Cancel', 'Quit']
        }});
        if (dialogSeen.title !== '确认退出') process.exit(29);
        if (dialogSeen.buttons[0] !== '取消' || dialogSeen.buttons[1] !== '退出') process.exit(30);

        console.log("MAIN_HOOK_OK");
        """
        proc = subprocess.run(
            [self.node_path, "-e", js],
            cwd=PROJECT_ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            timeout=15,
        )
        self.assertEqual(proc.returncode, 0, f"STDERR:\n{proc.stderr}\nSTDOUT:\n{proc.stdout}")
        self.assertEqual(proc.stdout.strip(), "MAIN_HOOK_OK")


class TestInstallerAndDictionaryScale(unittest.TestCase):
    """Tier 5: Verify dictionary coverage >= 3500 and installer PowerShell syntax integrity."""

    TIER = 5

    def test_01_dictionary_coverage_scale(self):
        with open(DICT_PATH, "r", encoding="utf-8") as f:
            d = json.load(f)
        self.assertGreaterEqual(len(d), 3500, f"Expected expanded v2.36.0 dictionary >=3500 keys, got {len(d)}")
        for required in [
            "Side Questions",
            "Approve & run",
            "Connect to WSL",
            "No agents running",
            "Checking…",
            "Weekly limit",
            "Low",
            "Medium",
            "High",
            "Extra High",
            "Leaving Soon",
            "Notice",
            "Paid Pro",
            "The Orchestrator's own planner",
            "Ran command",
            "Explored",
            "Waiting for your approval",
            "Hide earlier steps",
        ]:
            self.assertIn(required, d)
        for blocked in ["Flash", "Flash Lite", "Gemini Flash Next"]:
            self.assertNotIn(blocked, d)

    def test_03_model_names_preserved_while_notices_and_efforts_translated(self):
        script = r"""
const engine = require('./dist/engine.js');
const keepRaw = [
  'Gemini 4 Hydrogen',
  'Gemini 3.8 Flash',
  'Gemini 4 Carbon',
  'Gemini 4 Argon',
  'Gemini 4 Neon',
  'Claude Sonnet 4.6 (Thinking)',
  'Claude Opus 4.6 (Thinking)',
  'GPT-OSS 120B (Medium)',
  'Flash',
  'Flash Lite',
  'Gemini Flash Next'
];
for (const s of keepRaw) {
  const res = engine.translateText(s);
  if (res !== null) {
    console.error('Model name translated unexpectedly:', s, '->', res);
    process.exit(1);
  }
}
const mustTranslate = {
  'Use Hydrogen for better quality with lower quota usage. Leaving on Nov 30.':
    '\u5efa\u8bae\u6539\u7528 Hydrogen\uff0c\u6548\u679c\u66f4\u4f73\u4e14\u914d\u989d\u6d88\u8017\u66f4\u4f4e\u3002\u5f53\u524d\u6a21\u578b\u5c06\u4e8e 11\u670830\u65e5 \u4e0b\u7ebf\u3002',
  'Leaving Soon': '\u5373\u5c06\u4e0b\u7ebf',
  'Notice': '\u63d0\u793a',
  'Paid Pro': '\u4ed8\u8d39 Pro \u7248',
  'Low': '\u4f4e',
  'Medium': '\u4e2d',
  'High': '\u9ad8',
  'Extra High': '\u8d85\u9ad8',
  "The Orchestrator's own planner": '\u7f16\u6392\u5668\u5185\u7f6e\u89c4\u5212\u5668',
  'Default (Gemini Pro)': '\u9ed8\u8ba4 (Gemini Pro)',
  'Gemini Models': 'Gemini \u7cfb\u5217\u6a21\u578b',
  'Your quota for Gemini 4 Hydrogen resets in 2h.': '\u60a8\u7684 Gemini 4 Hydrogen \u914d\u989d\u5c06\u4e8e in 2h \u91cd\u7f6e\u3002',
  'Ran command': '\u5df2\u8fd0\u884c\u547d\u4ee4',
  '3 tasks running': '3 \u4e2a\u4efb\u52a1\u8fd0\u884c\u4e2d',
  'Open image preview 2 of 5': '\u6253\u5f00\u7b2c 2/5 \u4e2a\u56fe\u7247\u9884\u89c8',
  'Model unavailable, retrying in 5s...': '\u6a21\u578b\u6682\u4e0d\u53ef\u7528\uff0c5\u79d2\u540e\u91cd\u8bd5\u2026'
};
for (const [k, expected] of Object.entries(mustTranslate)) {
  const got = engine.translateText(k);
  if (got !== expected) {
    console.error('Mismatch for', k, 'expected:', expected, 'got:', got);
    process.exit(1);
  }
}
"""
        node = shutil.which("node")
        if not node:
            self.skipTest("Node.js not available")
        proc = subprocess.run(
            [node, "-e", script],
            cwd=PROJECT_ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            timeout=15,
        )
        self.assertEqual(proc.returncode, 0, proc.stderr)

    def test_02_powershell_scripts_syntax_valid(self):
        pwsh = shutil.which("powershell")
        if not pwsh:
            self.skipTest("PowerShell not available")
        for script_rel in ["install.ps1", os.path.join("watcher", "watcher.ps1")]:
            full_path = os.path.join(PROJECT_ROOT, script_rel)
            cmd = (
                f"$errors = $null; "
                f"$null = [System.Management.Automation.Language.Parser]::ParseFile("
                f"'{full_path}', [ref]$null, [ref]$errors); "
                f"if ($errors -and $errors.Count -gt 0) {{ "
                f"  $errors | ForEach-Object {{ Write-Error $_.Message }}; exit 1 "
                f"}}; exit 0"
            )
            proc = subprocess.run(
                [pwsh, "-NoProfile", "-Command", cmd],
                capture_output=True,
                text=True,
                encoding="utf-8",
                timeout=15,
            )
            self.assertEqual(
                proc.returncode,
                0,
                f"PowerShell syntax check failed for {script_rel}:\n{proc.stderr}",
            )


if __name__ == "__main__":
    unittest.main()
