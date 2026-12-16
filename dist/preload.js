"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Preload script -- runs in every BrowserWindow before the page loads.
 * Exposes a minimal, secure API via contextBridge so the renderer can
 * communicate with the main-process auto-updater without nodeIntegration.
 */
const electron_1 = require("electron");
const updaterAPI = {
    onStateChanged: (callback) => {
        const handler = (_event, state) => {
            callback(state);
        };
        electron_1.ipcRenderer.on('updater:state-changed', handler);
        return () => {
            electron_1.ipcRenderer.removeListener('updater:state-changed', handler);
        };
    },
    checkForUpdates: () => electron_1.ipcRenderer.invoke('updater:check'),
    quitAndInstall: () => electron_1.ipcRenderer.invoke('updater:quit-and-install'),
    getUpdateChannel: () => electron_1.ipcRenderer.invoke('updater:get-channel'),
    setUpdateChannel: (channel) => electron_1.ipcRenderer.invoke('updater:set-channel', channel),
};
const ideAPI = {
    launch: (appPath, projectPath) => electron_1.ipcRenderer.invoke('ide:launch', appPath, projectPath),
    getAvailableApps: () => electron_1.ipcRenderer.invoke('ide:get-available-apps'),
    getDefaultIde: () => electron_1.ipcRenderer.invoke('ide:get-default-ide'),
    setDefaultIde: (bundleId) => electron_1.ipcRenderer.invoke('ide:set-default-ide', bundleId),
    installAgyCli: () => electron_1.ipcRenderer.invoke('ide:install-agy-cli'),
};
const electronNativeAPI = {
    getPlatform: () => process.platform,
    getDeepLink: () => electron_1.ipcRenderer.invoke('deep-link:get-stored'),
    onDeepLinkReceived: (callback) => {
        const handler = (_event, link) => {
            callback(link);
        };
        electron_1.ipcRenderer.on('deep-link:received', handler);
        return () => {
            electron_1.ipcRenderer.removeListener('deep-link:received', handler);
        };
    },
};
electron_1.contextBridge.exposeInMainWorld('updater', updaterAPI);
electron_1.contextBridge.exposeInMainWorld('electronNative', electronNativeAPI);
electron_1.contextBridge.exposeInMainWorld('ide', ideAPI);

// Antigravity Chinese Localization Patch
(function() {
  'use strict';

  // 1. Static Translation Dictionary (Pure ASCII Unicode Escapes)
  const dictionary = {
  "#1 Primary": "#1 \u4e3b\u8d26\u53f7",
  "(Optional) Tell us more or type your reason...": "\uff08\u53ef\u9009\uff09\u8865\u5145\u8bf4\u660e\u6216\u8f93\u5165\u539f\u56e0...",
  "(Optional) Tell us more or type your reason\u2026": "\uff08\u53ef\u9009\uff09\u8865\u5145\u8bf4\u660e\u6216\u8f93\u5165\u539f\u56e0\u2026",
  "(Specific to this client's truncation and pagination)": "\uff08\u89c6\u6b64\u5ba2\u6237\u7aef\u7684\u622a\u65ad\u4e0e\u5206\u9875\u9650\u5236\u800c\u5b9a\uff09",
  "(for example, passwords, messages, or credit cards).": "\uff08\u4f8b\u5982\u5bc6\u7801\u3001\u6d88\u606f\u6216\u4fe1\u7528\u5361\u4fe1\u606f\uff09\u3002",
  "(opens in your browser)": "\uff08\u5c06\u5728\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00\uff09",
  "+ Add Hook": "+ \u6dfb\u52a0\u94a9\u5b50",
  "+ Add Organization policy": "+ \u6dfb\u52a0\u7ec4\u7ec7\u7b56\u7565",
  "+ Add secret": "+ \u6dfb\u52a0\u5bc6\u94a5",
  "+ Add variable": "+ \u6dfb\u52a0\u53d8\u91cf",
  "+ Add workflow run policy": "+ \u6dfb\u52a0\u5de5\u4f5c\u6d41\u8fd0\u884c\u7b56\u7565",
  ". Change it in the model menu.": "\u3002\u53ef\u5728\u6a21\u578b\u83dc\u5355\u4e2d\u66f4\u6539\u3002",
  "1 Comment": "1 \u6761\u8bc4\u8bba",
  "1 Draft": "1 \u6761\u8349\u7a3f",
  "1 MCP server failed to start": "1 \u4e2a MCP \u670d\u52a1\u5668\u542f\u52a8\u5931\u8d25",
  "1 agent running": "1 \u4e2a\u667a\u80fd\u4f53\u6b63\u5728\u8fd0\u884c",
  "1. Accessibility": "1. \u8f85\u52a9\u529f\u80fd",
  "14 days": "14 \u5929",
  "2. Screen Recording": "2. \u5c4f\u5e55\u5f55\u5236",
  "21 days": "21 \u5929",
  "3 days": "3 \u5929",
  "7 days": "7 \u5929",
  "A Google Cloud project is required to use Antigravity.": "\u4f7f\u7528 Antigravity \u9700\u8981\u5173\u8054 Google Cloud \u9879\u76ee\u3002",
  "A chunk is a section of the page. Long pages are chunked so that only the sections that are relevant to your query are read.": "\u7247\u6bb5\u6307\u7f51\u9875\u4e2d\u7684\u67d0\u4e2a\u533a\u5757\u3002\u8f83\u957f\u9875\u9762\u4f1a\u88ab\u5206\u5757\u5904\u7406\uff0c\u4ec5\u8bfb\u53d6\u4e0e\u5f53\u524d\u67e5\u8be2\u76f8\u5173\u7684\u90e8\u5206\u3002",
  "A comma-separated list like org-a, org-b, or * for all.": "\u9017\u53f7\u5206\u9694\u7684\u5217\u8868\uff08\u5982 org-a, org-b\uff09\uff0c\u6216\u586b * \u8868\u793a\u5168\u90e8\u3002",
  "A comma-separated list like repo-a, repo-b, or * for all.": "\u9017\u53f7\u5206\u9694\u7684\u5217\u8868\uff08\u5982 repo-a, repo-b\uff09\uff0c\u6216\u586b * \u8868\u793a\u5168\u90e8\u3002",
  "A copy of the workspace snapshot recorded at this step.": "\u8be5\u6b65\u9aa4\u6240\u8bb0\u5f55\u7684\u5de5\u4f5c\u533a\u5feb\u7167\u526f\u672c\u3002",
  "A few things to know, and a couple settings to review.": "\u4f7f\u7528\u524d\u8bf7\u5148\u4e86\u89e3\u4ee5\u4e0b\u51e0\u70b9\u5e76\u786e\u8ba4\u76f8\u5173\u8bbe\u7f6e\u3002",
  "A full copy of this workspace, uncommitted changes included.": "\u521b\u5efa\u5f53\u524d\u5de5\u4f5c\u533a\u7684\u5b8c\u6574\u526f\u672c\uff08\u5305\u542b\u672a\u63d0\u4ea4\u7684\u66f4\u6539\uff09\u3002",
  "A group with this name already exists.": "\u540c\u540d\u5206\u7ec4\u5df2\u5b58\u5728\u3002",
  "A high-risk mode that disables all safety barriers. The agent operates with full system access, auto-executes all terminal commands, and reads or writes to all local files without review prompts.": "\u6781\u9ad8\u98ce\u9669\u6a21\u5f0f\uff0c\u5c06\u7981\u7528\u6240\u6709\u5b89\u5168\u9632\u62a4\u680f\u3002\u667a\u80fd\u4f53\u62e5\u6709\u5b8c\u6574\u7cfb\u7edf\u6743\u9650\uff0c\u65e0\u9700\u5ba1\u67e5\u786e\u8ba4\u5373\u53ef\u81ea\u52a8\u6267\u884c\u6240\u6709\u7ec8\u7aef\u547d\u4ee4\u5e76\u8bfb\u5199\u672c\u5730\u4efb\u610f\u6587\u4ef6\u3002",
  "A host can't contain spaces.": "\u4e3b\u673a\u540d\u4e0d\u80fd\u5305\u542b\u7a7a\u683c\u3002",
  "A label for this computer when you connect from another device. Changing it reconnects.": "\u4ece\u5176\u4ed6\u8bbe\u5907\u8fde\u63a5\u65f6\u7528\u4e8e\u6807\u8bc6\u6b64\u7535\u8111\u7684\u540d\u79f0\u3002\u4fee\u6539\u540e\u5c06\u91cd\u65b0\u5efa\u7acb\u8fde\u63a5\u3002",
  "A license or project selection is required to use Antigravity.": "\u4f7f\u7528 Antigravity \u9700\u8981\u6709\u6548\u8bb8\u53ef\u8bc1\u6216\u5148\u9009\u62e9\u9879\u76ee\u3002",
  "A new version is available.": "\u53d1\u73b0\u65b0\u7248\u672c\u3002",
  "A nickname for identifying this application in the companion website. Changing this will restart the connection.": "\u7528\u4e8e\u5728\u914d\u5957\u7f51\u9875\u7aef\u8bc6\u522b\u6b64\u5e94\u7528\u7684\u8bbe\u5907\u6635\u79f0\u3002\u66f4\u6539\u540e\u4f1a\u91cd\u542f\u8fde\u63a5\u3002",
  "A password or secure field is on screen.": "\u5c4f\u5e55\u4e0a\u5b58\u5728\u5bc6\u7801\u6216\u5b89\u5168\u8f93\u5165\u6846\u3002",
  "A project with this name already exists.": "\u540c\u540d\u9879\u76ee\u5df2\u5b58\u5728\u3002",
  "A shell setup script run before every command the agent executes in this project. Overrides the global script.": "\u5728\u667a\u80fd\u4f53\u4e8e\u6b64\u9879\u76ee\u4e2d\u6267\u884c\u6bcf\u6761\u547d\u4ee4\u524d\u8fd0\u884c\u7684 Shell \u521d\u59cb\u5316\u811a\u672c\uff08\u5c06\u8986\u76d6\u5168\u5c40\u811a\u672c\uff09\u3002",
  "A shell setup script run before every command the agent executes.": "\u5728\u667a\u80fd\u4f53\u6267\u884c\u6bcf\u6761\u7ec8\u7aef\u547d\u4ee4\u524d\u9884\u5148\u8fd0\u884c\u7684 Shell \u521d\u59cb\u5316\u811a\u672c\u3002",
  "A snapshot was saved before running. To restore your previous output:": "\u8fd0\u884c\u524d\u5df2\u4fdd\u5b58\u5feb\u7167\u3002\u5982\u9700\u6062\u590d\u4e4b\u524d\u7684\u8f93\u51fa\uff1a",
  "ABFS Workspace (Alpha)": "ABFS \u5de5\u4f5c\u533a (Alpha)",
  "AI Credit Overages": "\u5141\u8bb8\u8d85\u51fa\u914d\u989d\u540e\u6263\u9664\u70b9\u6570",
  "AI Credits": "AI \u70b9\u6570",
  "AI Credits Used to Generate Response": "\u672c\u6b21\u751f\u6210\u56de\u590d\u5df2\u6d88\u8017 AI \u70b9\u6570",
  "AI Credits are used when you've exceeded your model quota. Keep track of your current AI Credits in the": "\u5f53\u8d85\u51fa\u6a21\u578b\u989d\u5ea6\u65f6\u5c06\u6d88\u8017 AI \u70b9\u6570\u3002\u60a8\u53ef\u4ee5\u5728\u6b64\u67e5\u770b\u5f53\u524d\u7684 AI \u70b9\u6570\uff1a",
  "AI coding agents are known to have certain security risks, including autonomous code execution, data exfiltration, prompt injection and supply chain risks. Ensure that you monitor and verify all actions taken by the agent.": "AI \u7f16\u7a0b\u667a\u80fd\u4f53\u5b58\u5728\u4e00\u5b9a\u5b89\u5168\u98ce\u9669\uff0c\u5305\u62ec\u81ea\u4e3b\u6267\u884c\u4ee3\u7801\u3001\u6570\u636e\u6cc4\u9732\u3001\u63d0\u793a\u8bcd\u6ce8\u5165\u4e0e\u4f9b\u5e94\u94fe\u98ce\u9669\u3002\u8bf7\u52a1\u5fc5\u6301\u7eed\u5173\u6ce8\u5e76\u6838\u9a8c\u667a\u80fd\u4f53\u6267\u884c\u7684\u6240\u6709\u64cd\u4f5c\u3002",
  "AI credits": "AI \u70b9\u6570",
  "API Key": "API \u5bc6\u94a5",
  "API Key is invalid": "API \u5bc6\u94a5\u65e0\u6548",
  "API Key is valid": "API \u5bc6\u94a5\u6709\u6548",
  "API key for Arize AX": "Arize AX API \u5bc6\u94a5",
  "API key for Meshy 3D generation": "Meshy 3D \u751f\u6210 API \u5bc6\u94a5",
  "APIs, services, and tools to build, test, secure, and run your apps.": "\u7528\u4e8e\u6784\u5efa\u3001\u6d4b\u8bd5\u3001\u4fdd\u62a4\u53ca\u8fd0\u884c\u5e94\u7528\u7684 API\u3001\u670d\u52a1\u4e0e\u5de5\u5177\u3002",
  "Aborted": "\u5df2\u4e2d\u6b62",
  "About Antigravity": "\u5173\u4e8e Antigravity",
  "About embedding": "\u5173\u4e8e\u5d4c\u5165\u8bf4\u660e",
  "Absolute path to the Chrome/Chromium executable": "Chrome/Chromium \u53ef\u6267\u884c\u6587\u4ef6\u7684\u7edd\u5bf9\u8def\u5f84",
  "Accent": "\u5f3a\u8c03\u8272",
  "Accept": "\u63a5\u53d7",
  "Accept All": "\u63a5\u53d7\u5168\u90e8",
  "Accept All Changes": "\u63a5\u53d7\u5168\u90e8\u66f4\u6539",
  "Accept Step": "\u63a5\u53d7\u6b65\u9aa4",
  "Accept all": "\u5168\u90e8\u63a5\u53d7",
  "Access grants": "\u8bbf\u95ee\u6388\u6743",
  "Access restricted": "\u8bbf\u95ee\u53d7\u9650",
  "Access rules": "\u8bbf\u95ee\u89c4\u5219",
  "Accessibility": "\u8f85\u52a9\u529f\u80fd",
  "Account": "\u8d26\u6237\u8bbe\u7f6e",
  "Account connected.": "\u8d26\u6237\u5df2\u8fde\u63a5\u3002",
  "Account connection was not completed.": "\u8d26\u6237\u8fde\u63a5\u672a\u5b8c\u6210\u3002",
  "Accounts": "\u8d26\u6237",
  "Accounts tab": "\u8d26\u6237\u9009\u9879\u5361",
  "Action Required": "\u9700\u8981\u64cd\u4f5c",
  "Action required": "\u9700\u8981\u64cd\u4f5c",
  "Action requires your attention": "\u64cd\u4f5c\u9700\u8981\u60a8\u7684\u786e\u8ba4",
  "Actions": "\u64cd\u4f5c",
  "Active": "\u8fd0\u884c\u4e2d",
  "Active Conversations": "\u6d3b\u8dc3\u5bf9\u8bdd",
  "Active Skills": "\u5df2\u542f\u7528\u6280\u80fd",
  "Active Tasks": "\u8fdb\u884c\u4e2d\u4efb\u52a1",
  "Active Tasks & Conversations:": "\u5f53\u524d\u6d3b\u8dc3\u4efb\u52a1\u4e0e\u5bf9\u8bdd\uff1a",
  "Active environment: os=": "\u5f53\u524d\u6fc0\u6d3b\u73af\u5883\uff1aos=",
  "Actual Size": "\u5b9e\u9645\u5927\u5c0f",
  "Actual behavior": "\u5b9e\u9645\u7ed3\u679c",
  "Actuation Permissions": "\u81ea\u4e3b\u6267\u884c\u6743\u9650",
  "Add": "\u6dfb\u52a0",
  "Add Comment": "\u6dfb\u52a0\u6279\u6ce8",
  "Add Context": "\u6dfb\u52a0\u4e0a\u4e0b\u6587",
  "Add Custom Model": "\u6dfb\u52a0\u81ea\u5b9a\u4e49\u6a21\u578b",
  "Add Environment Variable": "\u6dfb\u52a0\u73af\u5883\u53d8\u91cf",
  "Add Folder": "\u6dfb\u52a0\u6587\u4ef6\u5939",
  "Add Folder to Workspace": "\u6dfb\u52a0\u6587\u4ef6\u5939\u5230\u5de5\u4f5c\u533a",
  "Add Handler": "\u6dfb\u52a0\u5904\u7406\u5668",
  "Add Hook Card": "\u6dfb\u52a0\u94a9\u5b50\u5361\u7247",
  "Add MCP": "\u6dfb\u52a0 MCP",
  "Add MCP +": "\u6dfb\u52a0 MCP +",
  "Add MCP Server": "\u6dfb\u52a0 MCP \u670d\u52a1",
  "Add MCP Servers": "\u6dfb\u52a0 MCP \u670d\u52a1\u5668",
  "Add Model": "\u6dfb\u52a0\u6a21\u578b",
  "Add Network Secret": "\u6dfb\u52a0\u7f51\u7edc\u5bc6\u94a5",
  "Add New Handler to": "\u6dfb\u52a0\u65b0\u5904\u7406\u7a0b\u5e8f\u81f3",
  "Add Resource": "\u6dfb\u52a0\u8d44\u6e90",
  "Add Shortcut": "\u6dfb\u52a0\u5feb\u6377\u952e",
  "Add Terminal": "\u65b0\u5efa\u7ec8\u7aef",
  "Add Workspace": "\u6dfb\u52a0\u5de5\u4f5c\u533a",
  "Add a Gemini feature to my app": "\u5728\u6211\u7684\u5e94\u7528\u4e2d\u6dfb\u52a0 Gemini \u529f\u80fd",
  "Add a message...": "\u6dfb\u52a0\u6d88\u606f...",
  "Add a message\u2026": "\u6dfb\u52a0\u6d88\u606f\u2026",
  "Add account": "\u6dfb\u52a0\u8d26\u6237",
  "Add an optional message, \u23ce to submit comments": "\u6dfb\u52a0\u53ef\u9009\u7559\u8a00\uff0c\u6309 \u23ce \u63d0\u4ea4\u8bc4\u8bba",
  "Add anyway": "\u4ecd\u7136\u6dfb\u52a0",
  "Add bundle": "\u6dfb\u52a0\u5408\u96c6\u5305",
  "Add context": "\u6dfb\u52a0\u4e0a\u4e0b\u6587",
  "Add env secret": "\u6dfb\u52a0\u73af\u5883\u5bc6\u94a5",
  "Add files": "\u6dfb\u52a0\u6587\u4ef6",
  "Add files to context": "\u6dfb\u52a0\u6587\u4ef6\u5230\u4e0a\u4e0b\u6587",
  "Add filter": "\u6dfb\u52a0\u7b5b\u9009\u6761\u4ef6",
  "Add inline comment": "\u6dfb\u52a0\u884c\u5185\u8bc4\u8bba",
  "Add label": "\u6dfb\u52a0\u6807\u7b7e",
  "Add label for": "\u4e3a\u6b64\u9879\u6dfb\u52a0\u6807\u7b7e\uff1a",
  "Add reaction": "\u6dfb\u52a0\u8868\u60c5\u56de\u5e94",
  "Add schedule": "\u6dfb\u52a0\u5b9a\u65f6\u4efb\u52a1",
  "Add screenshot to conversation": "\u5c06\u622a\u56fe\u6dfb\u52a0\u5230\u5bf9\u8bdd",
  "Add secret": "\u6dfb\u52a0\u5bc6\u94a5",
  "Add target": "\u6dfb\u52a0\u76ee\u6807",
  "Add to Chat": "\u6dfb\u52a0\u5230\u5bf9\u8bdd",
  "Add to Chat/Quote": "\u6dfb\u52a0\u5230\u5bf9\u8bdd/\u5f15\u7528",
  "Add trigger": "\u6dfb\u52a0\u89e6\u53d1\u5668",
  "Add your API key or configuration to use this plugin.": "\u8bf7\u586b\u5199 API \u5bc6\u94a5\u6216\u914d\u7f6e\u4ee5\u4f7f\u7528\u6b64\u63d2\u4ef6\u3002",
  "Added": "\u5df2\u6dfb\u52a0",
  "Added (Staged)": "\u5df2\u65b0\u589e\uff08\u5df2\u6682\u5b58\uff09",
  "Adding...": "\u6b63\u5728\u6dfb\u52a0...",
  "Adding\u2026": "\u6b63\u5728\u6dfb\u52a0\u2026",
  "Address bar": "\u5730\u5740\u680f",
  "Address bar suggestions": "\u5730\u5740\u680f\u5efa\u8bae",
  "Admin escalation": "\u7ba1\u7406\u5458\u63d0\u6743",
  "Administrator access (UAC)": "\u7ba1\u7406\u5458\u6743\u9650 (UAC)",
  "Advanced": "\u9ad8\u7ea7",
  "Advanced Settings": "\u9ad8\u7ea7\u8bbe\u7f6e",
  "After": "\u4e4b\u540e",
  "Agent": "\u667a\u80fd\u4f53",
  "Agent Auto-Fix Lints": "\u667a\u80fd\u4f53\u81ea\u52a8\u4fee\u590d\u4ee3\u7801 Lint \u9519\u8bef",
  "Agent Behavior": "\u667a\u80fd\u4f53\u884c\u4e3a",
  "Agent Edits": "\u667a\u80fd\u4f53\u7f16\u8f91",
  "Agent Hooks Configuration": "\u667a\u80fd\u4f53\u94a9\u5b50\u914d\u7f6e",
  "Agent ID:": "\u667a\u80fd\u4f53 ID\uff1a",
  "Agent Non-Workspace File Access": "\u667a\u80fd\u4f53\u5de5\u4f5c\u533a\u5916\u6587\u4ef6\u8bbf\u95ee\u6743\u9650",
  "Agent Script": "\u667a\u80fd\u4f53\u811a\u672c",
  "Agent Script Command Configuration": "\u667a\u80fd\u4f53\u811a\u672c\u4e0e\u547d\u4ee4\u914d\u7f6e",
  "Agent Security Settings": "\u667a\u80fd\u4f53\u5b89\u5168\u8bbe\u7f6e",
  "Agent Settings": "\u667a\u80fd\u4f53\u8bbe\u7f6e",
  "Agent Team": "\u667a\u80fd\u4f53\u534f\u4f5c\u56e2\u961f",
  "Agent always asks for review.": "\u667a\u80fd\u4f53\u5c06\u59cb\u7ec8\u8bf7\u6c42\u5ba1\u6838\u3002",
  "Agent can": "\u667a\u80fd\u4f53\u53ef\u6267\u884c",
  "Agent can retrieve console logs from the browser and return it for further processing.": "\u667a\u80fd\u4f53\u53ef\u8bfb\u53d6\u6d4f\u89c8\u5668\u63a7\u5236\u53f0\u65e5\u5fd7\u5e76\u8fd4\u56de\u7528\u4e8e\u8fdb\u4e00\u6b65\u5206\u6790\u3002",
  "Agent can run": "\u667a\u80fd\u4f53\u53ef\u8fd0\u884c",
  "Agent can scroll on browser pages to access more content.": "\u667a\u80fd\u4f53\u53ef\u6eda\u52a8\u6d4f\u89c8\u5668\u9875\u9762\u4ee5\u67e5\u770b\u66f4\u591a\u5185\u5bb9\u3002",
  "Agent cannot modify files outside of the workspace in strict mode.": "\u5728\u4e25\u683c\u6a21\u5f0f\u4e0b\uff0c\u667a\u80fd\u4f53\u65e0\u6cd5\u4fee\u6539\u5de5\u4f5c\u533a\u5916\u7684\u6587\u4ef6\u3002",
  "Agent encountered an internal error.": "\u667a\u80fd\u4f53\u9047\u5230\u5185\u90e8\u9519\u8bef\u3002",
  "Agent execution failed": "\u667a\u80fd\u4f53\u6267\u884c\u5931\u8d25",
  "Agent execution failed.": "\u667a\u80fd\u4f53\u6267\u884c\u5931\u8d25\u3002",
  "Agent execution finished": "\u667a\u80fd\u4f53\u6267\u884c\u5b8c\u6210",
  "Agent execution terminated due to error.": "\u667a\u80fd\u4f53\u56e0\u9519\u8bef\u7ec8\u6b62\u6267\u884c\u3002",
  "Agent finished": "\u667a\u80fd\u4f53\u5df2\u5b8c\u6210",
  "Agent finished.": "\u667a\u80fd\u4f53\u5df2\u5b8c\u6210\u3002",
  "Agent finished. Queued messages send after background work finishes.": "\u667a\u80fd\u4f53\u5df2\u5b8c\u6210\u3002\u6392\u961f\u6d88\u606f\u5c06\u5728\u540e\u53f0\u4efb\u52a1\u7ed3\u675f\u540e\u53d1\u9001\u3002",
  "Agent goal": "\u667a\u80fd\u4f53\u76ee\u6807",
  "Agent name": "\u667a\u80fd\u4f53\u540d\u79f0",
  "Agent options": "\u667a\u80fd\u4f53\u9009\u9879",
  "Agent paused": "\u667a\u80fd\u4f53\u5df2\u6682\u505c",
  "Agent response": "\u667a\u80fd\u4f53\u56de\u590d",
  "Agent said": "\u667a\u80fd\u4f53\u8bf4",
  "Agent settings and permissions for conversations outside of projects": "\u9002\u7528\u4e8e\u975e\u9879\u76ee\u5bf9\u8bdd\u7684\u667a\u80fd\u4f53\u5168\u5c40\u8bbe\u7f6e\u4e0e\u6743\u9650",
  "Agent skills, databases, and interactive viewers for scientific research.": "\u9762\u5411\u79d1\u5b66\u7814\u7a76\u7684\u667a\u80fd\u4f53\u6280\u80fd\u3001\u6570\u636e\u5e93\u4e0e\u4ea4\u4e92\u5f0f\u67e5\u770b\u5668\u3002",
  "Agent sound playback blocked.": "\u667a\u80fd\u4f53\u63d0\u793a\u97f3\u64ad\u653e\u88ab\u62e6\u622a\u3002",
  "Agent stopped": "\u667a\u80fd\u4f53\u5df2\u505c\u6b62",
  "Agent terminated due to error": "\u667a\u80fd\u4f53\u56e0\u9519\u8bef\u800c\u7ec8\u6b62",
  "Agent will always ask to review in strict mode.": "\u5728\u4e25\u683c\u6a21\u5f0f\u4e0b\uff0c\u667a\u80fd\u4f53\u5c06\u59cb\u7ec8\u8bf7\u6c42\u5ba1\u6838\u3002",
  "Agent working": "\u667a\u80fd\u4f53\u5de5\u4f5c\u4e2d",
  "Agent:": "\u667a\u80fd\u4f53\uff1a",
  "Agents": "\u667a\u80fd\u4f53",
  "Agents Options": "\u667a\u80fd\u4f53\u9009\u9879",
  "Agents created by": "\u7531\u4ee5\u4e0b\u65b9\u5f0f\u521b\u5efa\u7684\u667a\u80fd\u4f53\uff1a",
  "Agents have full access to your machine and external resources.": "\u667a\u80fd\u4f53\u5bf9\u60a8\u7684\u8ba1\u7b97\u673a\u548c\u5916\u90e8\u8d44\u6e90\u62e5\u6709\u5b8c\u5168\u8bbf\u95ee\u6743\u9650\u3002",
  "Agents running on this host will stop and its window will close.": "\u6b64\u4e3b\u673a\u4e0a\u8fd0\u884c\u7684\u667a\u80fd\u4f53\u5c06\u505c\u6b62\uff0c\u4e14\u76f8\u5173\u7a97\u53e3\u5c06\u88ab\u5173\u95ed\u3002",
  "Alert": "\u8b66\u544a",
  "All": "\u5168\u90e8",
  "All Files": "\u5168\u90e8\u6587\u4ef6",
  "All Workspaces": "\u5168\u90e8\u5de5\u4f5c\u533a",
  "All active Antigravity shortcuts and user keybinding overrides are managed directly by VS Code.": "\u6240\u6709\u5df2\u542f\u7528\u7684 Antigravity \u5feb\u6377\u952e\u548c\u7528\u6237\u952e\u4f4d\u8986\u76d6\u5747\u7531 VS Code \u76f4\u63a5\u7ba1\u7406\u3002",
  "All agents": "\u5168\u90e8\u667a\u80fd\u4f53",
  "All caught up": "\u5df2\u5168\u90e8\u5904\u7406",
  "All changes since the branch point": "\u81ea\u5206\u652f\u5206\u53c9\u70b9\u4ee5\u6765\u7684\u6240\u6709\u66f4\u6539",
  "All conversations": "\u5168\u90e8\u5bf9\u8bdd",
  "All models": "\u5168\u90e8\u6a21\u578b",
  "All runs": "\u5168\u90e8\u8fd0\u884c\u8bb0\u5f55",
  "All terminal commands require review. The agent can read or write to any file in the machine.": "\u6240\u6709\u7ec8\u7aef\u547d\u4ee4\u5747\u9700\u4eba\u5de5\u5ba1\u6838\uff0c\u667a\u80fd\u4f53\u53ef\u8bfb\u5199\u672c\u673a\u4efb\u610f\u6587\u4ef6\u3002",
  "All tools (*)": "\u5168\u90e8\u5de5\u5177 (*)",
  "Allow": "\u5141\u8bb8",
  "Allow Google to collect and use your Interactions data, subject to the": "\u5141\u8bb8 Google \u4f9d\u636e\u4ee5\u4e0b\u6761\u6b3e\u6536\u96c6\u5e76\u4f7f\u7528\u60a8\u7684\u4ea4\u4e92\u6570\u636e\uff1a",
  "Allow Next Non-Corp Prompt": "\u5141\u8bb8\u4e0b\u4e00\u6761\u975e\u4f01\u4e1a\u7f51\u7edc\u63d0\u793a",
  "Allow commands outside sandbox": "\u5141\u8bb8\u5728\u6c99\u7bb1\u5916\u90e8\u6267\u884c\u547d\u4ee4",
  "Allow creating issues and grant access to specific issues.": "\u5141\u8bb8\u521b\u5efa Issue \u5e76\u6388\u6743\u8bbf\u95ee\u6307\u5b9a Issue\u3002",
  "Allow full browser script execution without prompting.": "\u65e0\u9700\u8be2\u95ee\u76f4\u63a5\u5141\u8bb8\u8fd0\u884c\u6240\u6709\u6d4f\u89c8\u5668\u811a\u672c\u3002",
  "Allow microphone access to start Voice": "\u8bf7\u5141\u8bb8\u8bbf\u95ee\u9ea6\u514b\u98ce\u4ee5\u5f00\u542f\u8bed\u97f3",
  "Allow opening pull requests and grant access to specific PRs.": "\u5141\u8bb8\u521b\u5efa Pull Request \u5e76\u6388\u6743\u8bbf\u95ee\u6307\u5b9a PR\u3002",
  "Allow reading workflow runs (list, view, watch) across the whole repository.": "\u5141\u8bb8\u8bfb\u53d6\u6574\u4e2a\u4ed3\u5e93\u7684\u5de5\u4f5c\u6d41\u8fd0\u884c\u8bb0\u5f55\uff08\u5217\u8868\u3001\u67e5\u770b\u3001\u76d1\u542c\uff09\u3002",
  "Allow/deny agent browser actuation access to specific URLs.": "\u5141\u8bb8\u6216\u62d2\u7edd\u667a\u80fd\u4f53\u64cd\u63a7\u6d4f\u89c8\u5668\u8bbf\u95ee\u7279\u5b9a\u7f51\u5740\u3002",
  "Allow/deny agent browser file downloads from specific sites.": "\u5141\u8bb8\u6216\u62d2\u7edd\u667a\u80fd\u4f53\u901a\u8fc7\u6d4f\u89c8\u5668\u4ece\u7279\u5b9a\u7f51\u7ad9\u4e0b\u8f7d\u6587\u4ef6\u3002",
  "Allow/deny agent command execution outside the sandbox.": "\u5141\u8bb8/\u62d2\u7edd\u667a\u80fd\u4f53\u5728\u6c99\u7bb1\u5916\u90e8\u6267\u884c\u547d\u4ee4\u3002",
  "Allow/deny agent read access to specific URLs or domains.": "\u5141\u8bb8/\u62d2\u7edd\u667a\u80fd\u4f53\u8bfb\u53d6\u6307\u5b9a URL \u6216\u57df\u540d\u3002",
  "Allow/deny agent read access to specific files or directories.": "\u5141\u8bb8/\u62d2\u7edd\u667a\u80fd\u4f53\u8bfb\u53d6\u6307\u5b9a\u6587\u4ef6\u6216\u76ee\u5f55\u3002",
  "Allow/deny agent write access to specific files or directories.": "\u5141\u8bb8/\u62d2\u7edd\u667a\u80fd\u4f53\u5199\u5165\u6307\u5b9a\u6587\u4ef6\u6216\u76ee\u5f55\u3002",
  "Allow/deny specific terminal commands.": "\u5141\u8bb8/\u62d2\u7edd\u6307\u5b9a\u7ec8\u7aef\u547d\u4ee4\u3002",
  "Allowed Domains": "\u5141\u8bb8\u7684\u57df\u540d",
  "Allowed by you": "\u60a8\u5df2\u5141\u8bb8",
  "Allowed hosts": "\u5141\u8bb8\u7684\u4e3b\u673a",
  "Allowed in this conversation": "\u5728\u5f53\u524d\u5bf9\u8bdd\u4e2d\u5141\u8bb8",
  "Allowed \u2713": "\u5df2\u5141\u8bb8 \u2713",
  "Already on? Select": "\u5df2\u5f00\u542f\uff1f\u8bf7\u9009\u62e9",
  "Also includes": "\u540c\u65f6\u5305\u542b",
  "Alt text:": "\u66ff\u4ee3\u6587\u672c\uff1a",
  "Always Allow": "\u59cb\u7ec8\u5141\u8bb8",
  "Always Approve Tool": "\u59cb\u7ec8\u6279\u51c6\u8be5\u5de5\u5177",
  "Always Ask": "\u59cb\u7ec8\u8be2\u95ee",
  "Always Continue": "\u59cb\u7ec8\u7ee7\u7eed",
  "Always Deny": "\u59cb\u7ec8\u62d2\u7edd",
  "Always Proceed": "\u59cb\u7ec8\u81ea\u52a8\u6267\u884c",
  "Always allowed": "\u59cb\u7ec8\u5141\u8bb8",
  "Always allowed in this project": "\u5728\u6b64\u9879\u76ee\u4e2d\u59cb\u7ec8\u5141\u8bb8",
  "Always on": "\u59cb\u7ec8\u5f00\u542f",
  "Always open": "\u59cb\u7ec8\u6253\u5f00",
  "Amend": "\u4fee\u8865\u63d0\u4ea4 (Amend)",
  "Amend staged changes into the current commit": "\u5c06\u6682\u5b58\u533a\u66f4\u6539\u4fee\u8865\u5408\u5e76\u81f3\u5f53\u524d\u63d0\u4ea4",
  "Amend succeeded": "\u4fee\u8865\u63d0\u4ea4\u6210\u529f",
  "An agent is using the built-in browser. Clearing its data signs the agent out of sites and may interrupt its task.": "\u6709\u667a\u80fd\u4f53\u6b63\u5728\u4f7f\u7528\u5185\u7f6e\u6d4f\u89c8\u5668\u3002\u6e05\u9664\u6570\u636e\u5c06\u5bfc\u81f4\u7f51\u7ad9\u767b\u5f55\u72b6\u6001\u5931\u6548\uff0c\u5e76\u53ef\u80fd\u4e2d\u65ad\u5f53\u524d\u4efb\u52a1\u3002",
  "An embedded page on this page says": "\u6b64\u9875\u9762\u5185\u5d4c\u9875\u9762\u63d0\u793a",
  "An error occurred while submitting your feedback. Please try again.": "\u63d0\u4ea4\u53cd\u9988\u65f6\u51fa\u9519\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "An error was thrown.": "\u53d1\u751f\u5f02\u5e38\u9519\u8bef\u3002",
  "Analyze user trends and retention cohorts": "\u5206\u6790\u7528\u6237\u8d8b\u52bf\u4e0e\u7559\u5b58\u961f\u5217",
  "Analyzed": "\u5df2\u5206\u6790",
  "Analyzed Task Log": "\u5df2\u5206\u6790\u4efb\u52a1\u65e5\u5fd7",
  "Analyzed content": "\u5df2\u5206\u6790\u5185\u5bb9",
  "Analyzing": "\u6b63\u5728\u5206\u6790",
  "Analyzing Task Log": "\u6b63\u5728\u5206\u6790\u4efb\u52a1\u65e5\u5fd7",
  "Analyzing content": "\u6b63\u5728\u5206\u6790\u5185\u5bb9",
  "Annotate": "\u6279\u6ce8",
  "Annotation": "\u6279\u6ce8",
  "Announcements and tips": "\u516c\u544a\u4e0e\u4f7f\u7528\u6280\u5de7",
  "Answered": "\u5df2\u56de\u7b54",
  "Answered in chat": "\u5df2\u5728\u5bf9\u8bdd\u4e2d\u56de\u7b54",
  "Antigravity (AGY) Style": "Antigravity (AGY) \u98ce\u683c",
  "Antigravity Interactive HTML": "Antigravity \u4ea4\u4e92\u5f0f HTML",
  "Antigravity can draft docs, analyze files, and organize your work.": "Antigravity \u53ef\u8d77\u8349\u6587\u6863\u3001\u5206\u6790\u6587\u4ef6\u5e76\u6574\u7406\u60a8\u7684\u5de5\u4f5c\u3002",
  "Antigravity can query tables, clean spreadsheets, and chart trends.": "Antigravity \u53ef\u67e5\u8be2\u6570\u636e\u8868\u3001\u6e05\u7406\u7535\u5b50\u8868\u683c\u5e76\u7ed8\u5236\u8d8b\u52bf\u56fe\u8868\u3002",
  "Antigravity can review code, trace errors, and ship across your stack.": "Antigravity \u53ef\u5ba1\u67e5\u4ee3\u7801\u3001\u6392\u67e5\u9519\u8bef\u5e76\u5168\u6808\u4ea4\u4ed8\u3002",
  "Antigravity can synthesize scientific literature, build interactive visualizations, and run workflows across biology, chemistry, and more.": "Antigravity \u53ef\u7efc\u5408\u79d1\u5b66\u6587\u732e\u3001\u6784\u5efa\u4ea4\u4e92\u5f0f\u53ef\u89c6\u5316\uff0c\u5e76\u8de8\u751f\u7269\u3001\u5316\u5b66\u7b49\u9886\u57df\u8fd0\u884c\u5de5\u4f5c\u6d41\u3002",
  "Antigravity can turn notes and docs into plans, decks, and action items.": "Antigravity \u53ef\u5c06\u7b14\u8bb0\u548c\u6587\u6863\u6574\u7406\u4e3a\u8ba1\u5212\u3001\u6f14\u793a\u6587\u7a3f\u548c\u5f85\u529e\u4e8b\u9879\u3002",
  "Antigravity can turn your designs into live code, briefs, and assets.": "Antigravity \u53ef\u5c06\u60a8\u7684\u8bbe\u8ba1\u8f6c\u5316\u4e3a\u53ef\u8fd0\u884c\u4ee3\u7801\u3001\u8bbe\u8ba1\u7b80\u62a5\u548c\u7d20\u6750\u8d44\u4ea7\u3002",
  "Antigravity has been redesigned to put agents first with new capabilities. If you'd still like a code editor, you can download it as a separate app named": "Antigravity \u73b0\u5df2\u56f4\u7ed5\u300c\u667a\u80fd\u4f53\u4f18\u5148\u300d\u8fdb\u884c\u5168\u65b0\u91cd\u6784\u5e76\u65b0\u589e\u591a\u9879\u80fd\u529b\u3002\u5982\u679c\u60a8\u4ecd\u9700\u8981\u4f20\u7edf\u4ee3\u7801\u7f16\u8f91\u5668\uff0c\u53ef\u5355\u72ec\u4e0b\u8f7d\u540d\u4e3a",
  "Antigravity has been redesigned to put agents first with new capabilities. If you'd still like a code editor, you can download it as a separate app named Antigravity IDE.": "Antigravity \u73b0\u5df2\u5168\u9762\u5347\u7ea7\u4e3a\u4ee5\u667a\u80fd\u4f53\u4e3a\u6838\u5fc3\u7684\u5168\u65b0\u67b6\u6784\u3002\u5982\u679c\u60a8\u4ecd\u9700\u4f20\u7edf\u7684\u4ee3\u7801\u7f16\u8f91\u529f\u80fd\uff0c\u53ef\u4ee5\u5355\u72ec\u4e0b\u8f7d\u540d\u4e3a Antigravity IDE \u7684\u914d\u5957\u7f16\u8f91\u5668\u3002",
  "Antigravity opened on Windows instead.": "Antigravity \u5df2\u6539\u4e3a\u5728 Windows \u4e0a\u6253\u5f00\u3002",
  "Antigravity will always use your model quota first before using AI credits.": "Antigravity \u59cb\u7ec8\u4f1a\u4f18\u5148\u6d88\u8017\u6a21\u578b\u914d\u989d\uff0c\u7136\u540e\u518d\u4f7f\u7528 AI \u70b9\u6570\u3002",
  "Antigravity would like to use the browser.": "Antigravity \u8bf7\u6c42\u4f7f\u7528\u6d4f\u89c8\u5668\u3002",
  "Any error messages": "\u9519\u8bef\u63d0\u793a\u4fe1\u606f",
  "Any error messages seen when trying to log in": "\u5c1d\u8bd5\u767b\u5f55\u65f6\u770b\u5230\u7684\u4efb\u4f55\u9519\u8bef\u63d0\u793a",
  "Any relevant information": "\u5176\u4ed6\u76f8\u5173\u4fe1\u606f",
  "Any time": "\u4e0d\u9650\u65f6\u95f4",
  "App": "\u5ba2\u6237\u7aef\u8bbe\u7f6e",
  "App Settings": "\u5e94\u7528\u8bbe\u7f6e",
  "App update required": "\u9700\u8981\u66f4\u65b0\u5e94\u7528",
  "App version": "\u5e94\u7528\u7248\u672c",
  "Appearance": "\u5916\u89c2\u6837\u5f0f",
  "Appears larger on mobile": "\u5728\u79fb\u52a8\u7aef\u663e\u793a\u66f4\u5927",
  "Application": "\u5e94\u7528\u8bbe\u7f6e",
  "Application Menu": "\u5e94\u7528\u83dc\u5355",
  "Applied": "\u5df2\u5e94\u7528",
  "Applies to /btw and messages sent after this turn": "\u9002\u7528\u4e8e /btw \u652f\u7ebf\u63d0\u95ee\u4ee5\u53ca\u672c\u8f6e\u4e4b\u540e\u53d1\u9001\u7684\u6d88\u606f",
  "Applies to messages sent after this turn": "\u9002\u7528\u4e8e\u672c\u8f6e\u4e4b\u540e\u53d1\u9001\u7684\u6d88\u606f",
  "Apply": "\u5e94\u7528",
  "Apply Changes": "\u5e94\u7528\u66f4\u6539",
  "Approve & proceed": "\u6279\u51c6\u5e76\u7ee7\u7eed",
  "Approve & run": "\u6279\u51c6\u5e76\u8fd0\u884c",
  "Approved": "\u5df2\u6279\u51c6",
  "Approved \u00b7 Code-Review +2": "\u5df2\u6279\u51c6 \u00b7 \u4ee3\u7801\u5ba1\u67e5 +2",
  "Approved \u2014 continuing": "\u5df2\u6279\u51c6 \u2014 \u6b63\u5728\u7ee7\u7eed",
  "Approximate; may start a few minutes later": "\u7ea6\u4e3a\u8bbe\u5b9a\u65f6\u95f4\uff0c\u53ef\u80fd\u4f1a\u5ef6\u8fdf\u51e0\u5206\u949f\u542f\u52a8",
  "Apps": "\u5e94\u7528",
  "Apps connected to your account": "\u5df2\u5173\u8054\u81f3\u60a8\u8d26\u6237\u7684\u5e94\u7528",
  "Archive": "\u5f52\u6863",
  "Archive Conversation": "\u5f52\u6863\u5bf9\u8bdd",
  "Archive This Conversation": "\u5f52\u6863\u6b64\u5bf9\u8bdd",
  "Archive Workspace": "\u5f52\u6863\u5de5\u4f5c\u533a",
  "Archive conversation": "\u5f52\u6863\u5bf9\u8bdd",
  "Archive project": "\u5f52\u6863\u9879\u76ee",
  "Archived Conversations": "\u5f52\u6863\u5bf9\u8bdd",
  "Archived Only": "\u4ec5\u770b\u5df2\u5f52\u6863",
  "Are you sure you want to delete": "\u786e\u5b9a\u8981\u5220\u9664",
  "Are you sure you want to delete the": "\u786e\u5b9a\u8981\u5220\u9664\u8be5",
  "Are you sure you want to delete this conversation? This action cannot be undone.": "\u786e\u5b9a\u8981\u5220\u9664\u6b64\u5bf9\u8bdd\u5417\uff1f\u6b64\u64cd\u4f5c\u65e0\u6cd5\u64a4\u9500\u3002",
  "Are you sure you want to delete this hook card?": "\u786e\u5b9a\u8981\u5220\u9664\u6b64 Hook \u5361\u7247\u5417\uff1f",
  "Are you sure you want to delete this side question? This action cannot be undone.": "\u786e\u5b9a\u8981\u5220\u9664\u8fd9\u6761\u5206\u652f\u63d0\u95ee\u5417\uff1f\u6b64\u64cd\u4f5c\u65e0\u6cd5\u64a4\u9500\u3002",
  "Are you sure you want to quit?": "\u786e\u5b9a\u8981\u9000\u51fa\u5417\uff1f",
  "Arize API Key": "Arize API \u5bc6\u94a5",
  "Artifact": "\u4ea7\u7269",
  "Artifact Comments": "\u4ea7\u7269\u8bc4\u8bba",
  "Artifact History": "\u4ea7\u7269\u5386\u53f2",
  "Artifact Preview": "\u4ea7\u7269\u9884\u89c8",
  "Artifact Review Policy": "\u4ea7\u7269\u5ba1\u6838\u7b56\u7565",
  "Artifact Viewer": "\u4ea7\u7269\u67e5\u770b\u5668",
  "Artifact image": "\u4ea7\u7269\u56fe\u7247",
  "Artifact updated by agent": "\u667a\u80fd\u4f53\u5df2\u66f4\u65b0\u4ea7\u7269",
  "Artifacts": "\u4ea7\u7269",
  "Artifacts like Google Docs, PDFs, Office documents (Word, Excel, PowerPoint), etc. Everything else the agent creates is under Artifacts.": "\u6307 Google Docs\u3001PDF\u3001Office \u6587\u6863\uff08Word\u3001Excel\u3001PowerPoint\uff09\u7b49\u6587\u6863\u7c7b\u6210\u679c\uff1b\u667a\u80fd\u4f53\u751f\u6210\u7684\u5176\u4ed6\u5185\u5bb9\u5219\u4f4d\u4e8e\u201c\u4ea7\u7269\u201d\u4e0b\u3002",
  "Ask": "\u6bcf\u6b21\u8be2\u95ee",
  "Ask Before Executing Tool": "\u6267\u884c\u5de5\u5177\u524d\u8be2\u95ee",
  "Ask a question or provide instructions...": "\u8bf7\u8f93\u5165\u60a8\u7684\u95ee\u9898\u6216\u5177\u4f53\u6307\u4ee4...",
  "Ask a question or provide instructions\u2026": "\u8bf7\u8f93\u5165\u60a8\u7684\u95ee\u9898\u6216\u5177\u4f53\u6307\u4ee4\u2026",
  "Ask a quick question without interrupting the main conversation": "\u5feb\u901f\u63d0\u95ee\u4e00\u4e2a\u7b80\u77ed\u95ee\u9898\uff0c\u65e0\u9700\u4e2d\u65ad\u4e3b\u5bf9\u8bdd",
  "Ask a quick question without interrupting the main conversation.": "\u5feb\u901f\u63d0\u95ee\u4e00\u4e2a\u7b80\u77ed\u95ee\u9898\uff0c\u65e0\u9700\u4e2d\u65ad\u4e3b\u5bf9\u8bdd\u3002",
  "Ask a side question without interrupting the main conversation": "\u53d1\u8d77\u652f\u7ebf\u63d0\u95ee\uff0c\u4e0d\u4e2d\u65ad\u5f53\u524d\u4e3b\u5bf9\u8bdd",
  "Ask about your code or any topic, get clear answers.": "\u8be2\u95ee\u4ee3\u7801\u6216\u4efb\u4f55\u95ee\u9898\uff0c\u83b7\u5f97\u6e05\u6670\u89e3\u7b54\u3002",
  "Ask anything": "\u968f\u4fbf\u95ee\u70b9\u4ec0\u4e48",
  "Ask anything, @ to mention files, / for actions": "\u95ee\u6211\u4efb\u4f55\u95ee\u9898\uff0c\u7528 @ \u63d0\u53ca\u6587\u4ef6\uff0c\u7528 / \u6267\u884c\u52a8\u4f5c",
  "Ask anything, @ to mention, / for actions": "\u95ee\u6211\u4efb\u4f55\u95ee\u9898\uff0c\u7528 @ \u63d0\u53ca\u6587\u4ef6\uff0c\u7528 / \u6267\u884c\u52a8\u4f5c",
  "Ask before running": "\u8fd0\u884c\u524d\u8be2\u95ee",
  "Ask before sensitive operations.": "\u6267\u884c\u654f\u611f\u64cd\u4f5c\u524d\u5148\u8be2\u95ee\u3002",
  "Ask every time": "\u6bcf\u6b21\u90fd\u8be2\u95ee",
  "Ask for a follow-up\u2026": "\u7ee7\u7eed\u8ffd\u95ee\u6216\u4e0b\u8fbe\u4e0b\u4e00\u6b65\u6307\u4ee4\u2026",
  "Ask questions, report issues, and discuss features": "\u63d0\u95ee\u4ea4\u6d41\u3001\u53cd\u9988\u95ee\u9898\u53ca\u8ba8\u8bba\u65b0\u529f\u80fd",
  "Ask the agent to diagnose and fix this server": "\u8ba9\u667a\u80fd\u4f53\u8bca\u65ad\u5e76\u4fee\u590d\u6b64\u670d\u52a1\u5668",
  "Asked": "\u5df2\u8be2\u95ee",
  "Asked again: your last answer may not have worked.": "\u518d\u6b21\u8be2\u95ee\uff1a\u60a8\u4e0a\u6b21\u7684\u56de\u7b54\u53ef\u80fd\u672a\u751f\u6548\u3002",
  "Asking": "\u6b63\u5728\u8be2\u95ee",
  "Assistant": "\u52a9\u624b",
  "At Mention Code Block": "\u5f15\u7528\u4ee3\u7801\u5757 (@)",
  "At least one allowed host is required.": "\u81f3\u5c11\u9700\u8981\u586b\u5199\u4e00\u4e2a\u5141\u8bb8\u7684\u4e3b\u673a\u3002",
  "At mention code block": "\u5f15\u7528\u4ee3\u7801\u5757",
  "Attach Antigravity server logs": "\u9644\u5e26 Antigravity \u670d\u52a1\u7aef\u65e5\u5fd7",
  "Attach Diagnostic Logs": "\u9644\u5e26\u8bca\u65ad\u65e5\u5fd7",
  "Attach File": "\u9644\u52a0\u6587\u4ef6",
  "Attach Image": "\u9644\u52a0\u56fe\u7247",
  "Attach Screenshots": "\u9644\u52a0\u622a\u56fe",
  "Attach a screenshot (optional)": "\u9644\u5e26\u622a\u56fe\uff08\u53ef\u9009\uff09",
  "Attach image": "\u9644\u52a0\u56fe\u7247",
  "Attach terminal output": "\u9644\u5e26\u7ec8\u7aef\u8f93\u51fa",
  "Attached": "\u5df2\u9644\u52a0",
  "Attached context:": "\u5df2\u9644\u52a0\u7684\u4e0a\u4e0b\u6587\uff1a",
  "Attaching logs requires an email address": "\u9644\u5e26\u65e5\u5fd7\u9700\u8981\u586b\u5199\u90ae\u7bb1\u5730\u5740",
  "Attachments are currently disabled": "\u5f53\u524d\u5df2\u7981\u7528\u9644\u4ef6",
  "Attackers might be able to see the images you're looking at on this site and trick you by modifying them.": "\u653b\u51fb\u8005\u53ef\u80fd\u67e5\u770b\u5230\u60a8\u5728\u6b64\u7f51\u7ad9\u6d4f\u89c8\u7684\u56fe\u7247\uff0c\u5e76\u901a\u8fc7\u7be1\u6539\u56fe\u7247\u5bf9\u60a8\u8fdb\u884c\u8bef\u5bfc\u3002",
  "Attackers might be trying to steal your information from": "\u653b\u51fb\u8005\u53ef\u80fd\u6b63\u5728\u5c1d\u8bd5\u4ece\u4ee5\u4e0b\u7ad9\u70b9\u7a83\u53d6\u60a8\u7684\u4fe1\u606f\uff1a",
  "Audio File": "\u97f3\u9891\u6587\u4ef6",
  "Audio attachment": "\u97f3\u9891\u9644\u4ef6",
  "Audio clip": "\u97f3\u9891\u7247\u6bb5",
  "Audio player": "\u97f3\u9891\u64ad\u653e\u5668",
  "Auth and Billing": "\u8d26\u6237\u4e0e\u8d26\u5355",
  "Auth format": "\u8ba4\u8bc1\u683c\u5f0f",
  "Authenticate": "\u8eab\u4efd\u9a8c\u8bc1",
  "Authenticated as": "\u5f53\u524d\u8ba4\u8bc1\u8eab\u4efd\uff1a",
  "Authenticated via Enterprise Gateway": "\u5df2\u901a\u8fc7\u4f01\u4e1a\u7f51\u5173\u5b8c\u6210\u8ba4\u8bc1",
  "Authenticating...": "\u6b63\u5728\u9a8c\u8bc1\u8eab\u4efd...",
  "Authenticating\u2026": "\u6b63\u5728\u9a8c\u8bc1\u8eab\u4efd\u2026",
  "Authentication Required": "\u9700\u8981\u8eab\u4efd\u9a8c\u8bc1",
  "Authentication expired": "\u8eab\u4efd\u9a8c\u8bc1\u5df2\u8fc7\u671f",
  "Authentication failed": "\u8eab\u4efd\u9a8c\u8bc1\u5931\u8d25",
  "Authentication required": "\u9700\u8981\u8eab\u4efd\u9a8c\u8bc1",
  "Authentication required for this GitHub host.": "\u6b64 GitHub \u4e3b\u673a\u9700\u8981\u8eab\u4efd\u9a8c\u8bc1\u3002",
  "Author": "\u4f5c\u8005",
  "Authorization code": "\u6388\u6743\u7801",
  "Authorization code sign-in is unavailable in this version.": "\u5f53\u524d\u7248\u672c\u6682\u4e0d\u652f\u6301\u6388\u6743\u7801\u767b\u5f55\u3002",
  "Authorization code was rejected. Paste a fresh code and try again.": "\u6388\u6743\u7801\u88ab\u62d2\u7edd\uff0c\u8bf7\u91cd\u65b0\u83b7\u53d6\u5e76\u7c98\u8d34\u65b0\u6388\u6743\u7801\u540e\u91cd\u8bd5\u3002",
  "Auto": "\u81ea\u52a8",
  "Auto (detected)": "\u81ea\u52a8\uff08\u5df2\u68c0\u6d4b\uff09",
  "Auto Pin": "\u81ea\u52a8\u7f6e\u9876",
  "Auto-Resolve": "\u81ea\u52a8\u8bbe\u4e3a\u5df2\u89e3\u51b3",
  "Auto-assignment not configured": "\u672a\u914d\u7f6e\u81ea\u52a8\u5206\u914d",
  "Auto-detect (browser defaults)": "\u81ea\u52a8\u68c0\u6d4b\uff08\u4f7f\u7528\u6d4f\u89c8\u5668\u9ed8\u8ba4\u8bed\u8a00\uff09",
  "Auto-proceeded with": "\u5df2\u81ea\u52a8\u6267\u884c",
  "Automated safeguards help to protect your conversations from insecure or unsafe content. That being said, users should be aware of potential agentic risks, including data exfiltration.": "\u81ea\u52a8\u5316\u9632\u62a4\u673a\u5236\u53ef\u5e2e\u52a9\u60a8\u7684\u5bf9\u8bdd\u62b5\u5fa1\u4e0d\u5b89\u5168\u6216\u5371\u9669\u5185\u5bb9\u3002\u5c3d\u7ba1\u5982\u6b64\uff0c\u60a8\u4ecd\u9700\u6ce8\u610f\u667a\u80fd\u4f53\u64cd\u4f5c\u5e26\u6765\u7684\u6f5c\u5728\u98ce\u9669\uff0c\u4f8b\u5982\u6570\u636e\u6cc4\u9732\u3002",
  "Automatic check for updates": "\u81ea\u52a8\u68c0\u67e5\u66f4\u65b0",
  "Automatically decide if commands run.": "\u81ea\u52a8\u5224\u65ad\u547d\u4ee4\u662f\u5426\u53ef\u76f4\u63a5\u8fd0\u884c\u3002",
  "Automatically pin conversations when you send a message. Unpin as needed to keep your Pinned list focused.": "\u53d1\u9001\u6d88\u606f\u65f6\u81ea\u52a8\u7f6e\u9876\u5bf9\u8bdd\u3002\u9700\u8981\u65f6\u53ef\u624b\u52a8\u53d6\u6d88\u7f6e\u9876\uff0c\u4fdd\u6301\u7f6e\u9876\u5217\u8868\u7cbe\u7b80\u805a\u7126\u3002",
  "Automatically prompt you to restart the app when a new update is available. When disabled, you can check for updates manually from the app menu.": "\u53d1\u73b0\u65b0\u7248\u672c\u65f6\u81ea\u52a8\u63d0\u793a\u91cd\u542f\u5e94\u7528\u3002\u5173\u95ed\u540e\uff0c\u60a8\u4ecd\u53ef\u4ece\u5e94\u7528\u83dc\u5355\u4e2d\u624b\u52a8\u68c0\u67e5\u66f4\u65b0\u3002",
  "Automatically reproduce bugs, trace causes, test fixes.": "\u81ea\u52a8\u590d\u73b0 Bug\u3001\u8ffd\u8e2a\u6839\u56e0\u5e76\u6d4b\u8bd5\u4fee\u590d\u65b9\u6848\u3002",
  "Automation": "\u81ea\u52a8\u5316",
  "Automation credentials expired": "\u81ea\u52a8\u5316\u4efb\u52a1\u51ed\u636e\u5df2\u8fc7\u671f",
  "Automation credentials expiring soon": "\u81ea\u52a8\u5316\u4efb\u52a1\u51ed\u636e\u5373\u5c06\u8fc7\u671f",
  "Automation saved": "\u81ea\u52a8\u5316\u4efb\u52a1\u5df2\u4fdd\u5b58",
  "Automations": "\u81ea\u52a8\u5316\u4efb\u52a1",
  "Available AI Credits": "\u53ef\u7528 AI \u70b9\u6570",
  "Available AI Credits:": "\u53ef\u7528 AI \u70b9\u6570\uff1a",
  "Available CEL editor": "\u53ef\u7528\u7684 CEL \u7f16\u8f91\u5668",
  "Available CEL field tokens and helpers": "\u53ef\u7528\u7684 CEL \u5b57\u6bb5\u4e0e\u8f85\u52a9\u51fd\u6570",
  "Available CEL helper functions": "\u53ef\u7528\u7684 CEL \u8f85\u52a9\u51fd\u6570",
  "Available Models": "\u53ef\u7528\u6a21\u578b",
  "Available dictation languages": "\u53ef\u7528\u542c\u5199\u8bed\u8a00",
  "Available directly inside your environment. Code running in the environment can read these values.": "\u5c06\u5728\u8fd0\u884c\u73af\u5883\u4e2d\u76f4\u63a5\u751f\u6548\uff0c\u73af\u5883\u5185\u7684\u4ee3\u7801\u53ef\u76f4\u63a5\u8bfb\u53d6\u8fd9\u4e9b\u503c\u3002",
  "Available for": "\u9002\u7528\u4e8e",
  "Available licenses": "\u53ef\u7528\u8bb8\u53ef\u8bc1",
  "Avoid uploading highly sensitive data and verify actions taken by your agent. Make sure you have the": "\u8bf7\u907f\u514d\u4e0a\u4f20\u9ad8\u5ea6\u654f\u611f\u6570\u636e\uff0c\u5e76\u4ed4\u7ec6\u6838\u9a8c\u667a\u80fd\u4f53\u6267\u884c\u7684\u64cd\u4f5c\u3002\u8bf7\u786e\u4fdd\u60a8\u5df2\u5177\u5907",
  "BACK": "\u540e\u9000",
  "Back": "\u4e0a\u4e00\u6b65",
  "Back 5s (\u2190)": "\u540e\u9000 5 \u79d2 (\u2190)",
  "Back to": "\u8fd4\u56de\u5230",
  "Back to all agents": "\u8fd4\u56de\u5168\u90e8\u667a\u80fd\u4f53",
  "Back to chat": "\u8fd4\u56de\u5bf9\u8bdd",
  "Back to home": "\u8fd4\u56de\u9996\u9875",
  "Back to reference": "\u8fd4\u56de\u5f15\u7528\u5904",
  "Back to safety": "\u8fd4\u56de\u5b89\u5168\u9875\u9762",
  "Back to split view": "\u8fd4\u56de\u5206\u680f\u89c6\u56fe",
  "Background": "\u80cc\u666f\u8272",
  "Background Task Output": "\u540e\u53f0\u4efb\u52a1\u8f93\u51fa",
  "Background Tasks": "\u540e\u53f0\u4efb\u52a1",
  "Background tasks and terminals agents left running, across all conversations.": "\u8de8\u6240\u6709\u5bf9\u8bdd\u5c55\u793a\u667a\u80fd\u4f53\u5728\u540e\u53f0\u4fdd\u7559\u8fd0\u884c\u7684\u4efb\u52a1\u4e0e\u7ec8\u7aef\u3002",
  "Backoff": "\u9000\u907f\u91cd\u8bd5",
  "Bad Response": "\u4e0d\u6ee1\u610f\u8be5\u56de\u590d",
  "Bad response": "\u4e0d\u6ee1\u610f\u8be5\u56de\u590d",
  "Base branch for new worktree": "\u65b0\u5de5\u4f5c\u6811\u7684\u57fa\u7840\u5206\u652f",
  "Baseline model quota reached": "\u5df2\u8fbe\u5230\u57fa\u7840\u6a21\u578b\u989d\u5ea6\u4e0a\u9650",
  "Before": "\u4e4b\u524d",
  "Best of N": "\u6700\u4f73\u65b9\u6848\u6311\u9009 (Best of N)",
  "Best of N Models": "\u591a\u8def\u62e9\u4f18\u6a21\u578b\u914d\u7f6e",
  "Best of N mode is not available": "\u591a\u8def\u62e9\u4f18\u6a21\u5f0f\u4e0d\u53ef\u7528",
  "Best-of-N Ended": "\u591a\u8def\u62e9\u4f18\u5df2\u7ed3\u675f",
  "Best-of-N Started": "\u591a\u8def\u62e9\u4f18\u5df2\u542f\u52a8",
  "Billing model": "\u8ba1\u8d39\u6a21\u5f0f",
  "Binary file not shown": "\u6682\u4e0d\u663e\u793a\u4e8c\u8fdb\u5236\u6587\u4ef6\u5185\u5bb9",
  "Binary not found": "\u672a\u627e\u5230\u53ef\u6267\u884c\u6587\u4ef6",
  "Block": "\u963b\u6b62",
  "Block Tool Execution": "\u963b\u6b62\u8be5\u5de5\u5177\u6267\u884c",
  "Block all browser JavaScript execution.": "\u7981\u6b62\u6240\u6709\u6d4f\u89c8\u5668 JavaScript \u811a\u672c\u6267\u884c\u3002",
  "Blocked": "\u5df2\u62e6\u622a",
  "Blocked by Policy": "\u5df2\u88ab\u5b89\u5168\u7b56\u7565\u62e6\u622a",
  "Blocked by organization policy": "\u5df2\u88ab\u7ec4\u7ec7\u7b56\u7565\u963b\u6b62",
  "Blocked, needs input": "\u5df2\u963b\u585e\uff0c\u7b49\u5f85\u60a8\u7684\u8f93\u5165",
  "Blocked: file type not allowed": "\u5df2\u963b\u6b62\uff1a\u4e0d\u652f\u6301\u8be5\u6587\u4ef6\u7c7b\u578b",
  "Bookmarked": "\u5df2\u6536\u85cf",
  "Boolean AND, OR, and negation": "\u5e03\u5c14\u903b\u8f91\u4e0e (AND)\u3001\u6216 (OR) \u4e0e\u975e (NOT)",
  "Bottom Panel": "\u5e95\u90e8\u9762\u677f",
  "Branch": "\u5206\u652f",
  "Branch Changes": "\u5206\u652f\u66f4\u6539",
  "Branch actions": "\u5206\u652f\u64cd\u4f5c",
  "Branch names": "\u5206\u652f\u540d\u79f0",
  "Brief me on my meetings every morning": "\u6bcf\u5929\u65e9\u4e0a\u4e3a\u6211\u603b\u7ed3\u4f1a\u8bae\u7b80\u62a5",
  "Bring All to Front": "\u524d\u7f6e\u5168\u90e8\u7a97\u53e3",
  "Bring over my setup from other Agentic Developer Tools": "\u4ece\u5176\u4ed6 AI \u5f00\u53d1\u5de5\u5177\u5bfc\u5165\u6211\u7684\u914d\u7f6e",
  "Browse": "\u6d4f\u89c8",
  "Browse Connectors": "\u6d4f\u89c8\u8fde\u63a5\u5668",
  "Browse MCP resources": "\u6d4f\u89c8 MCP \u8d44\u6e90",
  "Browse and enable plugins from the Build With Google catalog.": "\u6d4f\u89c8\u5e76\u542f\u7528 Build With Google \u76ee\u5f55\u4e2d\u7684\u63d2\u4ef6\u3002",
  "Browse rules": "\u6d4f\u89c8\u89c4\u5219",
  "Browse the Marketplace": "\u6d4f\u89c8\u63d2\u4ef6\u5e02\u573a",
  "Browser": "\u6d4f\u89c8\u5668\u52a9\u624b",
  "Browser Actuation Permissions": "\u6d4f\u89c8\u5668\u64cd\u63a7\u6743\u9650",
  "Browser Actuation Rules": "\u6d4f\u89c8\u5668\u81ea\u4e3b\u64cd\u4f5c\u89c4\u5219",
  "Browser Assistant": "\u6d4f\u89c8\u5668\u52a9\u624b",
  "Browser Configuration Required": "\u9700\u8981\u914d\u7f6e\u6d4f\u89c8\u5668",
  "Browser JavaScript execution policy": "\u6d4f\u89c8\u5668 JavaScript \u6267\u884c\u7b56\u7565",
  "Browser Javascript Execution Policy": "\u6d4f\u89c8\u5668 JS \u811a\u672c\u6267\u884c\u7b56\u7565",
  "Browser Settings": "\u6d4f\u89c8\u5668\u8bbe\u7f6e",
  "Browser Stream Capture": "\u6d4f\u89c8\u5668\u753b\u9762\u6355\u83b7",
  "Browser Subagent": "\u6d4f\u89c8\u5668\u5b50\u667a\u80fd\u4f53",
  "Browser Subagent Viewer": "\u6d4f\u89c8\u5668\u5b50\u667a\u80fd\u4f53\u67e5\u770b\u5668",
  "Browser Task": "\u6d4f\u89c8\u5668\u4efb\u52a1",
  "Browser Use": "\u6d4f\u89c8\u5668\u4f7f\u7528\u8bbe\u7f6e",
  "Browser actions": "\u6d4f\u89c8\u5668\u64cd\u4f5c",
  "Browser actuation rules": "\u6d4f\u89c8\u5668\u81ea\u4e3b\u64cd\u4f5c\u89c4\u5219",
  "Browser control action failed": "\u6d4f\u89c8\u5668\u63a7\u5236\u64cd\u4f5c\u5931\u8d25",
  "Browser control is gated in remote sessions.": "\u8fdc\u7a0b\u4f1a\u8bdd\u4e2d\u6d4f\u89c8\u5668\u63a7\u5236\u6743\u9650\u53d7\u9650\u3002",
  "Browser downloads": "\u6d4f\u89c8\u5668\u4e0b\u8f7d\u76ee\u5f55",
  "Browser is currently being operated by this conversation in another Hub window": "\u5f53\u524d\u5bf9\u8bdd\u6b63\u5728\u53e6\u4e00\u4e2a Hub \u7a97\u53e3\u4e2d\u64cd\u4f5c\u6d4f\u89c8\u5668",
  "Browser screenshot": "\u6d4f\u89c8\u5668\u622a\u56fe",
  "Browser settings have moved": "\u6d4f\u89c8\u5668\u8bbe\u7f6e\u5df2\u8fc1\u79fb",
  "Browser settings have moved to the Browser section of General settings.": "\u6d4f\u89c8\u5668\u8bbe\u7f6e\u73b0\u5df2\u8fc1\u79fb\u81f3\u201c\u5e38\u89c4\u8bbe\u7f6e\u201d\u4e2d\u7684\u201c\u6d4f\u89c8\u5668\u201d\u533a\u57df\u3002",
  "Browser settings have moved to the Browser section of General settings. Go to General settings": "\u6d4f\u89c8\u5668\u8bbe\u7f6e\u73b0\u5df2\u8fc1\u79fb\u81f3\u201c\u5e38\u89c4\u8bbe\u7f6e\u201d\u4e2d\u7684\u201c\u6d4f\u89c8\u5668\u201d\u533a\u57df\u3002\u524d\u5f80\u5e38\u89c4\u8bbe\u7f6e",
  "Browser steps": "\u6d4f\u89c8\u5668\u64cd\u4f5c\u6b65\u9aa4",
  "Browser task": "\u6d4f\u89c8\u5668\u4efb\u52a1",
  "Browser tools (browser_.*)": "\u6d4f\u89c8\u5668\u5de5\u5177 (browser_.*)",
  "Browser tools run on the SSH host this window is connected to, and Chrome there isn't accepting remote debugging. Complete these steps on the SSH host, not on this computer:": "\u6d4f\u89c8\u5668\u5de5\u5177\u8fd0\u884c\u5728\u5f53\u524d\u7a97\u53e3\u8fde\u63a5\u7684 SSH \u4e3b\u673a\u4e0a\uff0c\u800c\u8be5\u4e3b\u673a\u4e0a\u7684 Chrome \u672a\u5f00\u542f\u8fdc\u7a0b\u8c03\u8bd5\u3002\u8bf7\u5728 SSH \u4e3b\u673a\u4e0a\uff08\u800c\u975e\u672c\u5730\u7535\u8111\uff09\u5b8c\u6210\u4ee5\u4e0b\u6b65\u9aa4\uff1a",
  "Browser: you took over": "\u6d4f\u89c8\u5668\uff1a\u60a8\u5df2\u63a5\u7ba1\u63a7\u5236",
  "Browsing data": "\u6d4f\u89c8\u6570\u636e",
  "Browsing history": "\u6d4f\u89c8\u5386\u53f2\u8bb0\u5f55",
  "Bug Report": "\u7f3a\u9677\u62a5\u544a",
  "Buganizer": "Buganizer",
  "Build With Google": "\u57fa\u4e8e Google \u6784\u5efa",
  "Build With Google Plugins": "\u57fa\u4e8e Google \u6784\u5efa\u7684\u63d2\u4ef6",
  "Build With Google plugins": "Build With Google \u63d2\u4ef6",
  "Build a dashboard from my sheet": "\u6839\u636e\u6211\u7684\u8868\u683c\u751f\u6210\u4eea\u8868\u677f",
  "Build a page from my Figma design": "\u6839\u636e\u6211\u7684 Figma \u8bbe\u8ba1\u7a3f\u6784\u5efa\u9875\u9762",
  "Build me a web app": "\u5e2e\u6211\u6784\u5efa\u4e00\u4e2a Web \u5e94\u7528",
  "Build new features": "\u5f00\u53d1\u65b0\u529f\u80fd",
  "Build on Google's developer platforms, including Android, Chrome, Gemini, and Google Cloud.": "\u57fa\u4e8e Google \u5f00\u53d1\u8005\u5e73\u53f0\u6784\u5efa\uff0c\u5305\u62ec Android\u3001Chrome\u3001Gemini \u548c Google Cloud\u3002",
  "Build with Google": "\u4f7f\u7528 Google \u6280\u672f\u6784\u5efa",
  "Build with one agent or a team": "\u4f7f\u7528\u5355\u4e2a\u667a\u80fd\u4f53\u6216\u534f\u4f5c\u56e2\u961f\u6784\u5efa",
  "Built In": "\u5185\u7f6e",
  "Built to help, not hurt": "\u4e13\u4e3a\u9ad8\u6548\u534f\u4f5c\u4e0e\u5b89\u5168\u8f85\u52a9\u800c\u751f",
  "Built-in Browser": "\u5185\u7f6e\u6d4f\u89c8\u5668",
  "Builtin-in Browser": "\u5185\u7f6e\u6d4f\u89c8\u5668",
  "Bundle installation is not available.": "\u6682\u4e0d\u652f\u6301\u5b89\u88c5\u5408\u96c6\u3002",
  "Bundle membership updates are not available.": "\u6682\u4e0d\u652f\u6301\u66f4\u65b0\u5408\u96c6\u6210\u5458\u3002",
  "Bundled With the App": "\u968f\u5e94\u7528\u5185\u7f6e",
  "Bundles": "\u5408\u96c6\u5305",
  "Business": "\u5546\u52a1\u4e0e\u4f01\u4e1a",
  "Business Account Sign In": "\u4f01\u4e1a\u8d26\u6237\u767b\u5f55",
  "By default, agents work in folders you choose and ask before sensitive changes. Adjust this anytime in Settings.": "\u9ed8\u8ba4\u60c5\u51b5\u4e0b\uff0c\u667a\u80fd\u4f53\u4ec5\u5728\u60a8\u9009\u62e9\u7684\u6587\u4ef6\u5939\u4e2d\u5de5\u4f5c\uff0c\u5e76\u5728\u6267\u884c\u654f\u611f\u4fee\u6539\u524d\u5411\u60a8\u786e\u8ba4\u3002\u60a8\u968f\u65f6\u53ef\u5728\u8bbe\u7f6e\u4e2d\u8c03\u6574\u3002",
  "By using this app, you agree to its": "\u4f7f\u7528\u672c\u5e94\u7528\u5373\u8868\u793a\u60a8\u540c\u610f\u5176",
  "CEL Expression Reference": "CEL \u8868\u8fbe\u5f0f\u53c2\u8003",
  "CEL Reference": "CEL \u53c2\u8003\u6587\u6863",
  "CONVERSATION": "\u5bf9\u8bdd\u4ea4\u4e92",
  "CSV spreadsheet attachment": "CSV \u8868\u683c\u9644\u4ef6",
  "Cache:": "\u7f13\u5b58\uff1a",
  "Cancel": "\u53d6\u6d88",
  "Cancel All Tasks": "\u53d6\u6d88\u5168\u90e8\u4efb\u52a1",
  "Cancel Generation": "\u505c\u6b62\u751f\u6210",
  "Cancel Questionnaire and Stop the Agent": "\u53d6\u6d88\u95ee\u5377\u5e76\u505c\u6b62\u667a\u80fd\u4f53",
  "Cancel Render Page Failed": "\u53d6\u6d88\u9875\u9762\u6e32\u67d3\u5931\u8d25",
  "Cancel Render Thumbnail Failed": "\u53d6\u6d88\u7f29\u7565\u56fe\u6e32\u67d3\u5931\u8d25",
  "Cancel Sending Message": "\u53d6\u6d88\u53d1\u9001\u6d88\u606f",
  "Cancel Step": "\u53d6\u6d88\u6b65\u9aa4",
  "Cancel Task": "\u53d6\u6d88\u4efb\u52a1",
  "Cancel download": "\u53d6\u6d88\u4e0b\u8f7d",
  "Cancel questionnaire": "\u53d6\u6d88\u95ee\u5377",
  "Cancel recording": "\u53d6\u6d88\u5f55\u5236",
  "Cancel step": "\u53d6\u6d88\u6b65\u9aa4",
  "Canceled": "\u5df2\u53d6\u6d88",
  "Canceled bookmark of": "\u5df2\u53d6\u6d88\u6536\u85cf\uff1a",
  "Canceled creation of": "\u5df2\u53d6\u6d88\u521b\u5efa\uff1a",
  "Canceled deletion of": "\u5df2\u53d6\u6d88\u5220\u9664\uff1a",
  "Canceled edit to": "\u5df2\u53d6\u6d88\u7f16\u8f91\uff1a",
  "Canceled removal of bookmark": "\u5df2\u53d6\u6d88\u79fb\u9664\u4e66\u7b7e",
  "Canceling": "\u6b63\u5728\u53d6\u6d88",
  "Cancelled": "\u5df2\u53d6\u6d88",
  "Cannot open folder": "\u65e0\u6cd5\u6253\u5f00\u6587\u4ef6\u5939",
  "Cannot parse folder URI.": "\u65e0\u6cd5\u89e3\u6790\u6587\u4ef6\u5939 URI\u3002",
  "Cannot start best-of-N mode while the agent is running": "\u667a\u80fd\u4f53\u8fd0\u884c\u671f\u95f4\u65e0\u6cd5\u542f\u52a8\u591a\u65b9\u6848\u4f18\u9009 (Best-of-N)",
  "Cannot start best-of-N mode: background tasks are still running.": "\u65e0\u6cd5\u542f\u52a8\u591a\u65b9\u6848\u4f18\u9009\uff1a\u4ecd\u6709\u540e\u53f0\u4efb\u52a1\u5728\u8fd0\u884c\u3002",
  "Cannot start best-of-N mode: some subagents are still running.": "\u65e0\u6cd5\u542f\u52a8\u591a\u65b9\u6848\u4f18\u9009\uff1a\u4ecd\u6709\u5b50\u667a\u80fd\u4f53\u5728\u8fd0\u884c\u3002",
  "Canvas page \u00b7 display only": "\u753b\u5e03\u9875\u9762 \u00b7 \u4ec5\u4f9b\u5c55\u793a",
  "Canvas \u00b7 written by your Chief of Staff \u00b7 display only": "\u753b\u5e03 \u00b7 \u7531\u60a8\u7684\u53c2\u8c0b\u957f\u64b0\u5199 \u00b7 \u4ec5\u4f9b\u5c55\u793a",
  "Capture Console Logs": "\u6355\u83b7\u63a7\u5236\u53f0\u65e5\u5fd7",
  "Capture Screenshot": "\u6355\u83b7\u5c4f\u5e55\u622a\u56fe",
  "Capture session failed": "\u5c4f\u5e55\u6355\u83b7\u4f1a\u8bdd\u5931\u8d25",
  "Captured DOM tree for": "\u5df2\u6355\u83b7 DOM \u6811\uff1a",
  "Capturing": "\u6b63\u5728\u6355\u83b7",
  "Card": "\u5361\u7247\u89c6\u56fe",
  "Carries out the plan: searches, edits, builds, and tests. Pick a faster, cheaper model.": "\u8d1f\u8d23\u6267\u884c\u8ba1\u5212\uff1a\u641c\u7d22\u3001\u7f16\u8f91\u3001\u6784\u5efa\u4e0e\u6d4b\u8bd5\u3002\u5efa\u8bae\u9009\u62e9\u54cd\u5e94\u66f4\u5feb\u3001\u6210\u672c\u66f4\u4f4e\u7684\u6a21\u578b\u3002",
  "Catch up on my recent meeting notes": "\u68b3\u7406\u6211\u8fd1\u671f\u7684\u4f1a\u8bae\u7eaa\u8981",
  "Category": "\u5206\u7c7b",
  "Certificate details": "\u8bc1\u4e66\u8be6\u60c5",
  "Certificate is not valid": "\u8bc1\u4e66\u65e0\u6548",
  "Certificate is valid": "\u8bc1\u4e66\u6709\u6548",
  "Change": "\u66f4\u6539",
  "Change VCS in General settings, under Advanced": "\u53ef\u5728\u201c\u5e38\u89c4\u8bbe\u7f6e -> \u9ad8\u7ea7\u201d\u4e2d\u66f4\u6539\u7248\u672c\u63a7\u5236\u7cfb\u7edf",
  "Change details unavailable": "\u66f4\u6539\u8be6\u60c5\u4e0d\u53ef\u7528",
  "Change model": "\u5207\u6362\u6a21\u578b",
  "Change schedule": "\u4fee\u6539\u5b9a\u65f6\u8ba1\u5212",
  "Changes": "\u66f4\u6539",
  "Changes plugins can make without asking.": "\u63d2\u4ef6\u65e0\u9700\u6bcf\u6b21\u8be2\u95ee\u5373\u53ef\u81ea\u52a8\u5e94\u7528\u7684\u66f4\u6539\u8303\u56f4\u3002",
  "Chat": "\u5bf9\u8bdd",
  "Chat Layout": "\u5bf9\u8bdd\u5e03\u5c40",
  "Chat Settings": "\u804a\u5929\u8bbe\u7f6e",
  "Chat anyways": "\u4ecd\u7ee7\u7eed\u5bf9\u8bdd",
  "Check a BigQuery table for anomalies": "\u68c0\u67e5 BigQuery \u8868\u4e2d\u7684\u5f02\u5e38\u6570\u636e",
  "Check again": "\u91cd\u65b0\u68c0\u67e5",
  "Check for Updates": "\u68c0\u67e5\u66f4\u65b0",
  "Check for Updates...": "\u68c0\u67e5\u66f4\u65b0...",
  "Check for Updates\u2026": "\u68c0\u67e5\u66f4\u65b0\u2026",
  "Check that the microphone is unmuted and the right input device is selected.": "\u8bf7\u68c0\u67e5\u9ea6\u514b\u98ce\u672a\u9759\u97f3\uff0c\u4e14\u5df2\u9009\u62e9\u6b63\u786e\u7684\u8f93\u5165\u8bbe\u5907\u3002",
  "Checked command status": "\u5df2\u68c0\u67e5\u547d\u4ee4\u72b6\u6001",
  "Checking access...": "\u6b63\u5728\u68c0\u67e5\u8bbf\u95ee\u6743\u9650...",
  "Checking access\u2026": "\u6b63\u5728\u68c0\u67e5\u8bbf\u95ee\u6743\u9650\u2026",
  "Checking availability\u2026": "\u6b63\u5728\u68c0\u67e5\u53ef\u7528\u6027\u2026",
  "Checking command status": "\u6b63\u5728\u68c0\u67e5\u547d\u4ee4\u72b6\u6001",
  "Checking for Updates": "\u6b63\u5728\u68c0\u67e5\u66f4\u65b0",
  "Checking for Updates...": "\u6b63\u5728\u68c0\u67e5\u66f4\u65b0...",
  "Checking for Updates\u2026": "\u6b63\u5728\u68c0\u67e5\u66f4\u65b0\u2026",
  "Checking...": "\u6b63\u5728\u68c0\u67e5...",
  "Checking\u2026": "\u6b63\u5728\u68c0\u67e5\u2026",
  "Checkpoint": "\u68c0\u67e5\u70b9",
  "Chief of Staff canvas": "\u53c2\u8c0b\u957f\u753b\u5e03",
  "Chief of Staff voice mode is active": "\u53c2\u8c0b\u957f\u8bed\u97f3\u6a21\u5f0f\u5df2\u5f00\u542f",
  "Chime volume": "\u63d0\u793a\u97f3\u97f3\u91cf",
  "Choose Region": "\u9009\u62e9\u533a\u57df",
  "Choose a Passkey": "\u9009\u62e9\u901a\u884c\u5bc6\u94a5",
  "Choose a Subscription": "\u9009\u62e9\u8ba2\u9605\u65b9\u6848",
  "Choose a predefined security preset for the agent.": "\u4e3a\u667a\u80fd\u4f53\u9009\u62e9\u9884\u8bbe\u7684\u5b89\u5168\u7b56\u7565\u3002",
  "Choose a predefined security preset for the agent. This controls terminal auto-execution policy, and file access policy.": "\u4e3a\u667a\u80fd\u4f53\u9009\u62e9\u9884\u8bbe\u7684\u5b89\u5168\u7ea7\u522b\u3002\u8be5\u8bbe\u7f6e\u7528\u4e8e\u63a7\u5236\u7ec8\u7aef\u81ea\u52a8\u6267\u884c\u7b56\u7565\u53ca\u6587\u4ef6\u8bbf\u95ee\u6743\u9650\u3002",
  "Choose an SSH config file": "\u9009\u62e9 SSH \u914d\u7f6e\u6587\u4ef6",
  "Choose another SSH config file": "\u9009\u62e9\u5176\u4ed6 SSH \u914d\u7f6e\u6587\u4ef6",
  "Choose between non-colliding VS Code defaults or standalone Antigravity chords.": "\u9009\u62e9\u65e0\u51b2\u7a81\u7684 VS Code \u9ed8\u8ba4\u5feb\u6377\u952e\u6216\u72ec\u7acb\u7684 Antigravity \u7ec4\u5408\u952e\u65b9\u6848\u3002",
  "Choose how much detail is shown during a conversation.": "\u9009\u62e9\u5728\u5bf9\u8bdd\u8fc7\u7a0b\u4e2d\u5c55\u793a\u591a\u5c11\u6267\u884c\u7ec6\u8282\u3002",
  "Choose icon and color": "\u9009\u62e9\u56fe\u6807\u4e0e\u989c\u8272",
  "Choose the models Orchestrator uses. A larger, smarter orchestrator model with a faster, cheaper executor gives high quality for fewer tokens.": "\u9009\u62e9\u7f16\u6392\u5668\u4f7f\u7528\u7684\u6a21\u578b\u3002\u4f7f\u7528\u66f4\u5f3a\u5927\u806a\u660e\u7684\u7f16\u6392\u6a21\u578b\u642d\u914d\u66f4\u5feb\u3001\u66f4\u7ecf\u6d4e\u7684\u6267\u884c\u6a21\u578b\uff0c\u53ef\u5728\u6d88\u8017\u66f4\u5c11 Token \u7684\u540c\u65f6\u83b7\u5f97\u66f4\u9ad8\u8d28\u91cf\u3002",
  "Choose what to clear from the built-in browser. It can't be undone.": "\u9009\u62e9\u8981\u4ece\u5185\u7f6e\u6d4f\u89c8\u5668\u4e2d\u6e05\u9664\u7684\u6570\u636e\u3002\u6b64\u64cd\u4f5c\u65e0\u6cd5\u64a4\u9500\u3002",
  "Choose where links open by default when clicked.": "\u9009\u62e9\u70b9\u51fb\u94fe\u63a5\u65f6\u9ed8\u8ba4\u5728\u4f55\u5904\u6253\u5f00\u3002",
  "Choose where terminal sessions appear.": "\u9009\u62e9\u7ec8\u7aef\u4f1a\u8bdd\u7a97\u53e3\u7684\u663e\u793a\u4f4d\u7f6e\u3002",
  "Choose which key sends a message in the chat composer.": "\u9009\u62e9\u5728\u5bf9\u8bdd\u8f93\u5165\u6846\u4e2d\u7528\u4e8e\u53d1\u9001\u6d88\u606f\u7684\u6309\u952e\u3002",
  "Chosen": "\u5df2\u9009\u62e9",
  "Chrome on the machine you are controlling is not accepting remote debugging. Complete these steps on that machine, not in this tab:": "\u60a8\u6b63\u5728\u63a7\u5236\u7684\u8bbe\u5907\u4e0a\u7684 Chrome \u672a\u5f00\u542f\u8fdc\u7a0b\u8c03\u8bd5\u7aef\u53e3\u3002\u8bf7\u5728\u8be5\u8bbe\u5907\u4e0a\uff08\u800c\u975e\u5f53\u524d\u6807\u7b7e\u9875\u5185\uff09\u5b8c\u6210\u4ee5\u4e0b\u6b65\u9aa4\uff1a",
  "CitC Clone": "CitC \u514b\u9686",
  "CitC Workspace": "CitC \u5de5\u4f5c\u533a",
  "CitC workspace type": "CitC \u5de5\u4f5c\u533a\u7c7b\u578b",
  "Claude and GPT models": "Claude \u4e0e GPT \u7cfb\u5217\u6a21\u578b",
  "Clear": "\u6e05\u9664",
  "Clear All": "\u6e05\u9664\u5168\u90e8",
  "Clear Browsing Data?": "\u6e05\u9664\u6d4f\u89c8\u6570\u636e\uff1f",
  "Clear Conversations": "\u6e05\u9664\u5bf9\u8bdd\u8bb0\u5f55",
  "Clear History": "\u6e05\u9664\u5386\u53f2\u8bb0\u5f55",
  "Clear Search": "\u6e05\u7a7a\u641c\u7d22",
  "Clear all history": "\u6e05\u9664\u5168\u90e8\u5386\u53f2\u8bb0\u5f55",
  "Clear and friendly": "\u6e05\u6670\u53cb\u5584",
  "Clear category": "\u6e05\u9664\u5206\u7c7b\u7b5b\u9009",
  "Clear cookies and site data": "\u6e05\u9664 Cookie \u4e0e\u7ad9\u70b9\u6570\u636e",
  "Clear file filter": "\u6e05\u9664\u6587\u4ef6\u7b5b\u9009",
  "Clear filter": "\u6e05\u9664\u7b5b\u9009",
  "Clear history, cookies and site data from the built-in browser, or manage cookies for each site.": "\u6e05\u9664\u5185\u7f6e\u6d4f\u89c8\u5668\u4e2d\u7684\u6d4f\u89c8\u8bb0\u5f55\u3001Cookie \u4e0e\u7ad9\u70b9\u6570\u636e\uff0c\u6216\u6309\u7ad9\u70b9\u5355\u72ec\u7ba1\u7406 Cookie\u3002",
  "Clear row filter": "\u6e05\u9664\u884c\u7b5b\u9009",
  "Clear search": "\u6e05\u9664\u641c\u7d22",
  "Clear visited URLs and autocomplete suggestions from side panel preview.": "\u6e05\u9664\u4fa7\u8fb9\u680f\u9884\u89c8\u4e2d\u4fdd\u5b58\u7684\u8bbf\u95ee URL \u4e0e\u81ea\u52a8\u8865\u5168\u8bb0\u5f55\u3002",
  "Clear visited URLs and autocomplete suggestions from the built-in browser.": "\u6e05\u9664\u5185\u7f6e\u6d4f\u89c8\u5668\u4e2d\u7684\u8bbf\u95ee\u5386\u53f2\u4e0e\u5730\u5740\u680f\u81ea\u52a8\u8865\u5168\u5efa\u8bae\u3002",
  "Cleared Count": "\u5df2\u6e05\u9664\u6570\u91cf",
  "Cleared built-in browser data": "\u5df2\u6e05\u9664\u5185\u7f6e\u6d4f\u89c8\u5668\u6570\u636e",
  "Cleared built-in browser history": "\u5df2\u6e05\u9664\u5185\u7f6e\u6d4f\u89c8\u5668\u5386\u53f2\u8bb0\u5f55",
  "Clearing cookies and site data for": "\u6b63\u5728\u6e05\u9664\u4ee5\u4e0b\u7ad9\u70b9\u7684 Cookie \u548c\u6570\u636e\uff1a",
  "Click items to multi-select \u00b7 Drag or \u2039/\u203a pills to reorder": "\u70b9\u51fb\u53ef\u591a\u9009 \u00b7 \u62d6\u52a8\u6216\u70b9\u51fb \u2039/\u203a \u6807\u7b7e\u8c03\u6574\u987a\u5e8f",
  "Click to Open Docs": "\u70b9\u51fb\u6253\u5f00\u6587\u6863",
  "Click to copy URL": "\u70b9\u51fb\u590d\u5236 URL",
  "Click to disable tool": "\u70b9\u51fb\u7981\u7528\u6b64\u5de5\u5177",
  "Click to enable tool": "\u70b9\u51fb\u542f\u7528\u6b64\u5de5\u5177",
  "Click to learn more about sources": "\u70b9\u51fb\u4e86\u89e3\u4fe1\u606f\u6765\u6e90\u8be6\u60c5",
  "Click to open docs": "\u70b9\u51fb\u6253\u5f00\u6587\u6863",
  "Click to respond to the question.": "\u70b9\u51fb\u56de\u590d\u8be5\u95ee\u9898\u3002",
  "Click to respond to the questions.": "\u70b9\u51fb\u56de\u590d\u8fd9\u4e9b\u95ee\u9898\u3002",
  "Click to view more": "\u70b9\u51fb\u67e5\u770b\u66f4\u591a",
  "Click to view or edit comment": "\u70b9\u51fb\u67e5\u770b\u6216\u7f16\u8f91\u8bc4\u8bba",
  "Clicked": "\u5df2\u70b9\u51fb",
  "Clicked in Browser": "\u5df2\u5728\u6d4f\u89c8\u5668\u4e2d\u70b9\u51fb",
  "Clicking": "\u6b63\u5728\u70b9\u51fb",
  "Clicking in Browser": "\u6b63\u5728\u6d4f\u89c8\u5668\u4e2d\u70b9\u51fb",
  "Clone current workspace into a new independent workspace": "\u5c06\u5f53\u524d\u5de5\u4f5c\u533a\u514b\u9686\u4e3a\u65b0\u7684\u72ec\u7acb\u5de5\u4f5c\u533a",
  "Clone from Remote": "\u4ece\u8fdc\u7a0b\u514b\u9686",
  "Clone from This Computer": "\u4ece\u6b64\u7535\u8111\u514b\u9686",
  "Clone locally": "\u672c\u5730\u514b\u9686",
  "Cloning locally...": "\u6b63\u5728\u672c\u5730\u514b\u9686...",
  "Cloning locally\u2026": "\u6b63\u5728\u514b\u9686\u5230\u672c\u5730\u2026",
  "Close": "\u5173\u95ed",
  "Close (Esc)": "\u5173\u95ed (Esc)",
  "Close (Escape)": "\u5173\u95ed (Escape)",
  "Close Conversation": "\u5173\u95ed\u5bf9\u8bdd",
  "Close Logs Modal": "\u5173\u95ed\u65e5\u5fd7\u5f39\u7a97",
  "Close Other Tabs": "\u5173\u95ed\u5176\u4ed6\u9009\u9879\u5361",
  "Close Panel": "\u5173\u95ed\u9762\u677f",
  "Close Project": "\u5173\u95ed\u9879\u76ee",
  "Close Sidebar": "\u6536\u8d77\u4fa7\u8fb9\u680f",
  "Close Tab": "\u5173\u95ed\u6807\u7b7e\u9875",
  "Close Tabs to the Left": "\u5173\u95ed\u5de6\u4fa7\u9009\u9879\u5361",
  "Close Tabs to the Right": "\u5173\u95ed\u53f3\u4fa7\u9009\u9879\u5361",
  "Close Window": "\u5173\u95ed\u7a97\u53e3",
  "Close details": "\u5173\u95ed\u8be6\u60c5",
  "Close downloads": "\u5173\u95ed\u4e0b\u8f7d\u680f",
  "Close message": "\u5173\u95ed\u63d0\u793a\u6d88\u606f",
  "Close references": "\u5173\u95ed\u53c2\u8003\u5f15\u7528",
  "Close search": "\u5173\u95ed\u641c\u7d22",
  "Close search (Esc)": "\u5173\u95ed\u641c\u7d22 (Esc)",
  "Close split view and go to forked conversation": "\u5173\u95ed\u5206\u680f\u89c6\u56fe\u5e76\u8df3\u8f6c\u81f3\u5206\u652f\u5bf9\u8bdd",
  "Close to Tray": "\u5173\u95ed\u65f6\u6700\u5c0f\u5316\u5230\u6258\u76d8",
  "Cloud Conversation": "\u4e91\u7aef\u5bf9\u8bdd",
  "Cloud Hosting & Deployment": "\u4e91\u6258\u7ba1\u4e0e\u90e8\u7f72",
  "Cloud Permissions": "\u4e91\u7aef\u6743\u9650",
  "Cloud automation": "\u4e91\u7aef\u81ea\u52a8\u5316",
  "Cloud automation credentials expire soon \u2014 renew to keep runs going.": "\u4e91\u7aef\u81ea\u52a8\u5316\u51ed\u636e\u5373\u5c06\u8fc7\u671f \u2014 \u8bf7\u7eed\u671f\u4ee5\u4fdd\u6301\u5b9a\u65f6\u4efb\u52a1\u7ee7\u7eed\u8fd0\u884c\u3002",
  "Cloud automation credentials expired \u2014 re-authorize to resume scheduled runs.": "\u4e91\u7aef\u81ea\u52a8\u5316\u51ed\u636e\u5df2\u8fc7\u671f \u2014 \u8bf7\u91cd\u65b0\u6388\u6743\u4ee5\u6062\u590d\u5b9a\u65f6\u4efb\u52a1\u3002",
  "Cloud conversation": "\u4e91\u7aef\u5bf9\u8bdd",
  "Cloud trigger": "\u4e91\u7aef\u89e6\u53d1\u5668",
  "Cmd+click to open": "\u6309\u4f4f Cmd \u5e76\u70b9\u51fb\u6253\u5f00",
  "Code": "\u4ee3\u7801",
  "Code Change Summary": "\u4ee3\u7801\u53d8\u66f4\u6458\u8981",
  "Code Preview": "\u4ee3\u7801\u9884\u89c8",
  "Code Search": "\u4ee3\u7801\u641c\u7d22",
  "Code block": "\u4ee3\u7801\u5757",
  "Code in the environment can read this value directly. Use Network Secrets for API keys instead.": "\u73af\u5883\u4e2d\u7684\u4ee3\u7801\u53ef\u76f4\u63a5\u8bfb\u53d6\u6b64\u503c\u3002\u5982\u9700\u5b58\u50a8 API \u5bc6\u94a5\uff0c\u8bf7\u6539\u7528\u201c\u7f51\u7edc\u5bc6\u94a5\u201d\u3002",
  "Code search": "\u4ee3\u7801\u641c\u7d22",
  "Code snippet": "\u4ee3\u7801\u7247\u6bb5",
  "Cog Workspace": "Cog \u5de5\u4f5c\u533a",
  "Collapse All": "\u5168\u90e8\u6298\u53e0",
  "Collapse All Folders": "\u6298\u53e0\u5168\u90e8\u6587\u4ef6\u5939",
  "Collapse Diffs": "\u6298\u53e0\u5dee\u5f02\u5bf9\u6bd4",
  "Collapse Questionnaire": "\u6536\u8d77\u95ee\u5377",
  "Collapse command": "\u6536\u8d77\u547d\u4ee4",
  "Collapse panel": "\u6536\u8d77\u9762\u677f",
  "Collapse questionnaire": "\u6536\u8d77\u95ee\u5377",
  "Collapse queued messages": "\u6536\u8d77\u6392\u961f\u6d88\u606f",
  "Collapse sidebar": "\u6298\u53e0\u4fa7\u8fb9\u680f",
  "Collapse subagents": "\u6536\u8d77\u5b50\u667a\u80fd\u4f53",
  "Color": "\u989c\u8272",
  "Color Theme": "\u989c\u8272\u4e3b\u9898",
  "Command": "\u547d\u4ee4",
  "Command Palette": "\u547d\u4ee4\u9762\u677f",
  "Command prompt": "\u547d\u4ee4\u63d0\u793a\u7b26",
  "Command setup script": "\u547d\u4ee4\u521d\u59cb\u5316\u811a\u672c",
  "Command:": "\u547d\u4ee4\uff1a",
  "Commands": "\u547d\u4ee4",
  "Commands Outside Sandbox": "\u6c99\u76d2\u5916\u547d\u4ee4",
  "Commands and files these agents can use.": "\u8fd9\u4e9b\u667a\u80fd\u4f53\u53ef\u4f7f\u7528\u7684\u547d\u4ee4\u4e0e\u6587\u4ef6\u8303\u56f4\u3002",
  "Commands outside sandbox": "\u6c99\u7bb1\u5916\u90e8\u547d\u4ee4",
  "Comment": "\u8bc4\u8bba",
  "Comment on Selection": "\u5bf9\u9009\u4e2d\u5185\u5bb9\u53d1\u8868\u8bc4\u8bba",
  "Comment on plan": "\u5bf9\u8ba1\u5212\u53d1\u8868\u8bc4\u8bba",
  "Comment on the plan before your agent starts, and get a walkthrough when it finishes.": "\u5728\u667a\u80fd\u4f53\u542f\u52a8\u524d\u5bf9\u6267\u884c\u8ba1\u5212\u6279\u6ce8\u8bc4\u8bba\uff0c\u5e76\u5728\u5b8c\u6210\u540e\u67e5\u770b\u5b8c\u6574\u6f14\u7ec3\u8bf4\u660e\u3002",
  "Commented on:": "\u6279\u6ce8\u4e8e\uff1a",
  "Comments": "\u8bc4\u8bba",
  "Comments unavailable at this screen size": "\u5f53\u524d\u7a97\u53e3\u5c3a\u5bf8\u4e0b\u6682\u4e0d\u652f\u6301\u663e\u793a\u8bc4\u8bba",
  "Commit": "\u63d0\u4ea4",
  "Commit staged changes": "\u63d0\u4ea4\u6682\u5b58\u66f4\u6539",
  "Commit succeeded": "\u63d0\u4ea4\u6210\u529f",
  "Commits": "\u63d0\u4ea4\u8bb0\u5f55",
  "Community Discord": "\u52a0\u5165 Discord \u793e\u533a",
  "Compact the conversation now (summarize history to free up the context window)": "\u7acb\u5373\u538b\u7f29\u4e0a\u4e0b\u6587\uff08\u603b\u7ed3\u5bf9\u8bdd\u5386\u53f2\u4ee5\u91ca\u653e\u4e0a\u4e0b\u6587\u7a97\u53e3\uff09",
  "Compact the conversation now (summarize history to free up the context window).": "\u7acb\u5373\u538b\u7f29\u4e0a\u4e0b\u6587\uff08\u603b\u7ed3\u5bf9\u8bdd\u5386\u53f2\u4ee5\u91ca\u653e\u4e0a\u4e0b\u6587\u7a97\u53e3\uff09\u3002",
  "Compacting": "\u6b63\u5728\u538b\u7f29\u4e0a\u4e0b\u6587",
  "Compare Changes": "\u5bf9\u6bd4\u5dee\u5f02",
  "Complete verification": "\u5b8c\u6210\u9a8c\u8bc1",
  "Completed": "\u5df2\u5b8c\u6210",
  "Completed Tasks": "\u5df2\u5b8c\u6210\u4efb\u52a1",
  "Completion Tokens": "\u8865\u5168 Token \u6570",
  "Computer": "\u672c\u673a\u7535\u8111",
  "Conditions": "\u6761\u4ef6",
  "Confident and clear": "\u81ea\u4fe1\u6e05\u6670",
  "Configuration parameters are required before this server can be started": "\u542f\u52a8\u6b64\u670d\u52a1\u5668\u524d\u9700\u586b\u5199\u914d\u7f6e\u53c2\u6570",
  "Configuration saved.": "\u914d\u7f6e\u5df2\u4fdd\u5b58\u3002",
  "Configure": "\u914d\u7f6e",
  "Configure Branches": "\u914d\u7f6e\u5206\u652f\u6743\u9650",
  "Configure GitHub access policies.": "\u914d\u7f6e GitHub \u8bbf\u95ee\u6743\u9650\u7b56\u7565\u3002",
  "Configure MCP Server": "\u914d\u7f6e MCP \u670d\u52a1",
  "Configure agent execution, queued message delivery, and permissions.": "\u914d\u7f6e\u667a\u80fd\u4f53\u6267\u884c\u3001\u6392\u961f\u6d88\u606f\u53d1\u9001\u4e0e\u6743\u9650\u8bbe\u7f6e\u3002",
  "Configure allowed and denied URLs for browser actuation": "\u914d\u7f6e\u5141\u8bb8\u548c\u7981\u6b62\u6d4f\u89c8\u5668\u6267\u884c\u81ea\u52a8\u5316\u64cd\u4f5c\u7684 URL \u5730\u5740",
  "Configure allowed and denied URLs for browser actuation.": "\u914d\u7f6e\u5141\u8bb8\u548c\u7981\u6b62\u6d4f\u89c8\u5668\u6267\u884c\u81ea\u52a8\u5316\u64cd\u4f5c\u7684 URL \u5730\u5740\u3002",
  "Configure allowed and denied URLs for reading": "\u914d\u7f6e\u5141\u8bb8\u548c\u7981\u6b62\u8bfb\u53d6\u7684\u7f51\u7edc URL \u5730\u5740",
  "Configure allowed and denied URLs for reading.": "\u914d\u7f6e\u5141\u8bb8\u548c\u7981\u6b62\u8bfb\u53d6\u7684\u7f51\u7edc URL \u5730\u5740\u3002",
  "Configure allowed and denied URLs for the browser subagent (invoked with /browser). Requires": "\u4e3a\u6d4f\u89c8\u5668\u5b50\u667a\u80fd\u4f53\uff08\u901a\u8fc7 /browser \u8c03\u7528\uff09\u914d\u7f6e\u5141\u8bb8\u4e0e\u62d2\u7edd\u8bbf\u95ee\u7684 URL\u3002\u9700\u8981\u5148\u542f\u7528",
  "Configure allowed and denied URLs for the browser subagent. It runs in the built-in browser, so no separate browser install is needed.": "\u914d\u7f6e\u6d4f\u89c8\u5668\u5b50\u667a\u80fd\u4f53\u5141\u8bb8\u4e0e\u62d2\u7edd\u8bbf\u95ee\u7684 URL\u3002\u5b83\u5c06\u4f7f\u7528\u5185\u7f6e\u6d4f\u89c8\u5668\u8fd0\u884c\uff0c\u65e0\u9700\u989d\u5916\u5b89\u88c5\u72ec\u7acb\u6d4f\u89c8\u5668\u3002",
  "Configure allowed and denied paths for file reads and writes": "\u914d\u7f6e\u6587\u4ef6\u8bfb\u53d6\u548c\u5199\u5165\u7684\u5141\u8bb8\u4e0e\u62d2\u7edd\u8def\u5f84",
  "Configure allowed and denied paths for file reads and writes.": "\u914d\u7f6e\u6587\u4ef6\u8bfb\u53d6\u548c\u5199\u5165\u7684\u5141\u8bb8\u4e0e\u62d2\u7edd\u8def\u5f84\u3002",
  "Configure allowed commands outside the sandbox": "\u914d\u7f6e\u5141\u8bb8\u5728\u6c99\u7bb1\u73af\u5883\u5916\u90e8\u6267\u884c\u7684\u547d\u4ee4\u5217\u8868",
  "Configure allowed commands outside the sandbox.": "\u914d\u7f6e\u5141\u8bb8\u5728\u6c99\u7bb1\u73af\u5883\u5916\u90e8\u6267\u884c\u7684\u547d\u4ee4\u5217\u8868\u3002",
  "Configure allowed terminal commands.": "\u914d\u7f6e\u5141\u8bb8\u81ea\u52a8\u8fd0\u884c\u7684\u7ec8\u7aef\u547d\u4ee4\u3002",
  "Configure built-in browser, link opening, and browser subagent preferences.": "\u914d\u7f6e\u5185\u7f6e\u6d4f\u89c8\u5668\u3001\u94fe\u63a5\u6253\u5f00\u65b9\u5f0f\u53ca\u6d4f\u89c8\u5668\u5b50\u667a\u80fd\u4f53\u504f\u597d\u3002",
  "Configure default behaviors, skills, and MCP servers.": "\u914d\u7f6e\u9ed8\u8ba4\u884c\u4e3a\u3001\u6280\u80fd\u53ca MCP \u670d\u52a1\u5668\u3002",
  "Configure default behaviors, skills, and MCP servers. Learn more": "\u914d\u7f6e\u9ed8\u8ba4\u884c\u4e3a\u3001\u6280\u80fd\u4e0e MCP \u670d\u52a1\u3002\u4e86\u89e3\u66f4\u591a",
  "Configure default behaviors, skills, and MCP servers. Learn more.": "\u914d\u7f6e\u9ed8\u8ba4\u884c\u4e3a\u3001\u6280\u80fd\u4e0e MCP \u670d\u52a1\u3002\u4e86\u89e3\u66f4\u591a\u3002",
  "Configure external tools via Model Context Protocol": "\u901a\u8fc7\u6a21\u578b\u4e0a\u4e0b\u6587\u534f\u8bae (MCP) \u914d\u7f6e\u5916\u90e8\u6269\u5c55\u5de5\u5177",
  "Configure external tools via Model Context Protocol.": "\u901a\u8fc7 Model Context Protocol (MCP) \u914d\u7f6e\u5916\u90e8\u5de5\u5177\u3002",
  "Configure global allowed and denied resource permissions.": "\u914d\u7f6e\u5168\u5c40\u5141\u8bb8\u4e0e\u62d2\u7edd\u7684\u8d44\u6e90\u8bbf\u95ee\u6743\u9650\u3002",
  "Configure global network secrets and environment variables for your remote environments.": "\u4e3a\u8fdc\u7a0b\u73af\u5883\u914d\u7f6e\u5168\u5c40\u7f51\u7edc\u5bc6\u94a5\u4e0e\u73af\u5883\u53d8\u91cf\u3002",
  "Configure global network secrets for your remote environments.": "\u4e3a\u8fdc\u7a0b\u73af\u5883\u914d\u7f6e\u5168\u5c40\u7f51\u7edc\u5bc6\u94a5\u3002",
  "Configure hooks that run on agent lifecycle events.": "\u914d\u7f6e\u5728\u667a\u80fd\u4f53\u751f\u547d\u5468\u671f\u4e8b\u4ef6\u89e6\u53d1\u65f6\u8fd0\u884c\u7684\u94a9\u5b50\u3002",
  "Configure the agent's visual theme and display preferences.": "\u914d\u7f6e\u667a\u80fd\u4f53\u7684\u89c6\u89c9\u4e3b\u9898\u4e0e\u754c\u9762\u663e\u793a\u504f\u597d\u3002",
  "Configure the browser subagent. It requires Google Chrome to be installed.": "\u914d\u7f6e\u6d4f\u89c8\u5668\u5b50\u667a\u80fd\u4f53\u3002\u6b64\u529f\u80fd\u8981\u6c42\u672c\u5730\u5df2\u5b89\u88c5 Google Chrome \u6d4f\u89c8\u5668\u3002",
  "Configure the browser subagent. It requires Google Chrome to be installed. The browser subagent can be invoked by typing /browser in the conversation input box.": "\u914d\u7f6e\u6d4f\u89c8\u5668\u5b50\u667a\u80fd\u4f53\u3002\u6b64\u529f\u80fd\u8981\u6c42\u672c\u5730\u5b89\u88c5 Google Chrome \u6d4f\u89c8\u5668\u3002\u5728\u5bf9\u8bdd\u6846\u8f93\u5165 /browser \u5373\u53ef\u8c03\u7528\u3002",
  "Configure the default width of markdown artifacts.": "\u914d\u7f6e Markdown \u751f\u6210\u7269\u7684\u9ed8\u8ba4\u663e\u793a\u5bbd\u5ea6\u3002",
  "Configure the maximum width of the conversation panel.": "\u914d\u7f6e\u5bf9\u8bdd\u9762\u677f\u7684\u6700\u5927\u5bbd\u5ea6\u3002",
  "Configure what the agent can do in local and remote conversations.": "\u914d\u7f6e\u667a\u80fd\u4f53\u5728\u672c\u5730\u548c\u8fdc\u7a0b\u5bf9\u8bdd\u4e2d\u7684\u53ef\u6267\u884c\u6743\u9650\u3002",
  "Configure when follow-up messages are sent.": "\u914d\u7f6e\u540e\u7eed\u6d88\u606f\u7684\u53d1\u9001\u65f6\u673a\u3002",
  "Configure workspace-specific permissions, resources, and customizations.": "\u914d\u7f6e\u7279\u5b9a\u4e8e\u5de5\u4f5c\u533a\u7684\u6743\u9650\u3001\u8d44\u6e90\u4e0e\u81ea\u5b9a\u4e49\u9879\u3002",
  "Configured servers": "\u5df2\u914d\u7f6e\u670d\u52a1",
  "Configures how the agent tries to access files outside of its working folders.": "\u914d\u7f6e\u667a\u80fd\u4f53\u5c1d\u8bd5\u8bbf\u95ee\u5de5\u4f5c\u76ee\u5f55\u4ee5\u5916\u6587\u4ef6\u65f6\u7684\u5904\u7406\u7b56\u7565\u3002",
  "Confirm": "\u786e\u8ba4",
  "Confirm & Save": "\u786e\u8ba4\u5e76\u4fdd\u5b58",
  "Confirm Browser Interaction": "\u786e\u8ba4\u6d4f\u89c8\u5668\u4ea4\u4e92\u64cd\u4f5c",
  "Confirm Command Execution": "\u786e\u8ba4\u547d\u4ee4\u6267\u884c",
  "Confirm Quit": "\u786e\u8ba4\u9000\u51fa",
  "Confirm Selection": "\u786e\u8ba4\u9009\u62e9",
  "Confirm Undo": "\u786e\u8ba4\u64a4\u9500",
  "Confirm the command is safe to run outside of the sandbox with full network and disk access.": "\u8bf7\u786e\u8ba4\u6b64\u547d\u4ee4\u53ef\u5b89\u5168\u5730\u5728\u6c99\u7bb1\u5916\u90e8\u8fd0\u884c\uff08\u5c06\u62e5\u6709\u5b8c\u6574\u7f51\u7edc\u4e0e\u78c1\u76d8\u6743\u9650\uff09\u3002",
  "Confirmation required to execute this step": "\u9700\u8981\u60a8\u7684\u786e\u8ba4\u624d\u80fd\u6267\u884c\u6b64\u6b65\u9aa4",
  "Confirming this undo action will make the following changes:": "\u786e\u8ba4\u6b64\u64a4\u9500\u64cd\u4f5c\u5c06\u4ea7\u751f\u4ee5\u4e0b\u66f4\u6539\uff1a",
  "Conflict": "\u51b2\u7a81",
  "Connect": "\u8fde\u63a5",
  "Connect GitHub": "\u8fde\u63a5 GitHub",
  "Connect GitHub with the GitHub plugin": "\u901a\u8fc7 GitHub \u63d2\u4ef6\u8fde\u63a5 GitHub",
  "Connect GitHub: Run gh auth login in a terminal": "\u8fde\u63a5 GitHub\uff1a\u8bf7\u5728\u7ec8\u7aef\u4e2d\u8fd0\u884c gh auth login",
  "Connect GitHub: run `gh auth login` in a terminal": "\u8fde\u63a5 GitHub\uff1a\u8bf7\u5728\u7ec8\u7aef\u4e2d\u8fd0\u884c `gh auth login`",
  "Connect MCP Server": "\u8fde\u63a5 MCP \u670d\u52a1",
  "Connect a device": "\u8fde\u63a5\u8bbe\u5907",
  "Connect an account so the agent can run automations.": "\u8bf7\u8fde\u63a5\u8d26\u6237\uff0c\u4ee5\u4fbf\u667a\u80fd\u4f53\u8fd0\u884c\u81ea\u52a8\u5316\u4efb\u52a1\u3002",
  "Connect an account so the agent can use this app.": "\u8bf7\u8fde\u63a5\u8d26\u6237\uff0c\u4ee5\u4fbf\u667a\u80fd\u4f53\u8c03\u7528\u6b64\u5e94\u7528\u3002",
  "Connect to Google Workspace, including Docs, Sheets, Slides, Drive, Calendar, and Gmail.": "\u8fde\u63a5 Google Workspace\uff0c\u5305\u62ec Docs\u3001Sheets\u3001Slides\u3001Drive\u3001Calendar \u548c Gmail\u3002",
  "Connect to SSH Host": "\u8fde\u63a5\u5230 SSH \u4e3b\u673a",
  "Connect to SSH Host...": "\u8fde\u63a5\u5230 SSH \u4e3b\u673a...",
  "Connect to SSH Host\u2026": "\u8fde\u63a5\u5230 SSH \u4e3b\u673a\u2026",
  "Connect to WSL": "\u8fde\u63a5\u5230 WSL",
  "Connect your account to browse": "\u8fde\u63a5\u60a8\u7684\u8d26\u53f7\u4ee5\u6d4f\u89c8",
  "Connected": "\u5df2\u8fde\u63a5",
  "Connected Google Drive and GitHub resources": "\u5df2\u8fde\u63a5\u7684 Google Drive \u4e0e GitHub \u8d44\u6e90",
  "Connected account": "\u5df2\u8fde\u63a5\u8d26\u6237",
  "Connecting to language server...": "\u6b63\u5728\u8fde\u63a5\u8bed\u8a00\u670d\u52a1\u5668\u2026",
  "Connecting to language server\u2026": "\u6b63\u5728\u8fde\u63a5\u8bed\u8a00\u670d\u52a1\u5668\u2026",
  "Connecting to terminal...": "\u6b63\u5728\u8fde\u63a5\u7ec8\u7aef...",
  "Connecting to terminal\u2026": "\u6b63\u5728\u8fde\u63a5\u7ec8\u7aef\u2026",
  "Connecting...": "\u6b63\u5728\u8fde\u63a5...",
  "Connecting\u2026": "\u6b63\u5728\u8fde\u63a5\u2026",
  "Connection closed": "\u8fde\u63a5\u5df2\u5173\u95ed",
  "Connection has closed.": "\u8fde\u63a5\u5df2\u65ad\u5f00\u3002",
  "Connection info": "\u8fde\u63a5\u4fe1\u606f",
  "Connection info...": "\u8fde\u63a5\u4fe1\u606f...",
  "Connection info\u2026": "\u8fde\u63a5\u4fe1\u606f\u2026",
  "Connection is secure": "\u8fde\u63a5\u5b89\u5168",
  "Connection security information is not available for this page": "\u6b64\u9875\u9762\u6682\u65e0\u8fde\u63a5\u5b89\u5168\u4fe1\u606f",
  "Connections": "\u8fde\u63a5",
  "Connectors": "\u8fde\u63a5\u5668",
  "Console Telemetry": "\u63a7\u5236\u53f0\u9065\u6d4b\u65e5\u5fd7",
  "Constrain voice dictation to selected languages in priority order. Leave empty to auto-detect.": "\u6309\u4f18\u5148\u7ea7\u5c06\u8bed\u97f3\u542c\u5199\u9650\u5236\u4e3a\u6240\u9009\u8bed\u8a00\uff1b\u7559\u7a7a\u5219\u81ea\u52a8\u68c0\u6d4b\u3002",
  "Contact your administrator to set up Gemini Enterprise for this project": "\u8bf7\u8054\u7cfb\u60a8\u7684\u7ba1\u7406\u5458\u4e3a\u6b64\u9879\u76ee\u914d\u7f6e Gemini Enterprise",
  "Contents": "\u5185\u5bb9",
  "Context Providers": "\u4e0a\u4e0b\u6587\u63d0\u4f9b\u5668",
  "Context Window": "\u4e0a\u4e0b\u6587\u7a97\u53e3",
  "Context and quota indicator": "\u4e0a\u4e0b\u6587\u4e0e\u989d\u5ea6\u6307\u793a\u5668",
  "Context usage": "\u4e0a\u4e0b\u6587\u7528\u91cf",
  "Continue": "\u7ee7\u7eed",
  "Continue Task \u2192": "\u7ee7\u7eed\u4efb\u52a1 \u2192",
  "Continue as a New Conversation": "\u4f5c\u4e3a\u65b0\u5bf9\u8bdd\u7ee7\u7eed",
  "Continue as a new conversation": "\u4f5c\u4e3a\u65b0\u5bf9\u8bdd\u7ee7\u7eed",
  "Continue in Current Workspace": "\u5728\u5f53\u524d\u5de5\u4f5c\u533a\u7ee7\u7eed",
  "Continue in New Workspace": "\u5728\u65b0\u5de5\u4f5c\u533a\u7ee7\u7eed",
  "Continue in Shared Workspace": "\u5728\u5171\u4eab\u5de5\u4f5c\u533a\u7ee7\u7eed",
  "Continue only if you just chose to sign in with your organization": "\u4ec5\u5f53\u60a8\u521a\u9009\u62e9\u901a\u8fc7\u6240\u5c5e\u7ec4\u7ec7\u767b\u5f55\u65f6\u624d\u7ee7\u7eed",
  "Continue with Google": "\u4f7f\u7528 Google \u8d26\u53f7\u7ee7\u7eed",
  "Continue with Google Cloud": "\u4f7f\u7528 Google Cloud \u7ee7\u7eed",
  "Continue with SSO": "\u4f7f\u7528 SSO \u5355\u70b9\u767b\u5f55",
  "Continue with different account": "\u4f7f\u7528\u5176\u4ed6\u8d26\u53f7\u7ee7\u7eed",
  "Continue your work from another device with Remote Control. Scan the QR code or open the link below.": "\u4f7f\u7528\u201c\u8fdc\u7a0b\u63a7\u5236\u201d\u5728\u5176\u4ed6\u8bbe\u5907\u4e0a\u7ee7\u7eed\u60a8\u7684\u5de5\u4f5c\u3002\u8bf7\u626b\u63cf\u4e8c\u7ef4\u7801\u6216\u6253\u5f00\u4e0b\u65b9\u94fe\u63a5\u3002",
  "Contrast": "\u5bf9\u6bd4\u5ea6",
  "Control": "\u63a7\u5236",
  "Controls how much time and quota the model spends reasoning before responding. Higher effort improves accuracy on hard problems, at the cost of slower responses and higher quota use.": "\u63a7\u5236\u6a21\u578b\u5728\u56de\u590d\u524d\u6295\u5165\u7684\u601d\u8003\u6df1\u5ea6\u4e0e\u914d\u989d\u6d88\u8017\u3002\u66f4\u9ad8\u7684\u601d\u8003\u529b\u5ea6\u53ef\u63d0\u5347\u96be\u9898\u51c6\u786e\u7387\uff0c\u4f46\u4f1a\u589e\u52a0\u8017\u65f6\u548c\u914d\u989d\u6d88\u8017\u3002",
  "Controls permissions for remote conversations.": "\u63a7\u5236\u8fdc\u7a0b\u5bf9\u8bdd\u7684\u6743\u9650\u7b56\u7565\u3002",
  "Controls the actions the agent can take.": "\u63a7\u5236\u667a\u80fd\u4f53\u53ef\u6267\u884c\u7684\u64cd\u4f5c\u3002",
  "Controls whether terminal commands require your approval before running.": "\u63a7\u5236\u7ec8\u7aef\u547d\u4ee4\u8fd0\u884c\u524d\u662f\u5426\u9700\u8981\u60a8\u7684\u6279\u51c6\u3002",
  "Controls whether terminal commands require your approval before running.\n\nNote: A change to this setting will only apply to new messages sent to the agent. In-progress responses will use the previous setting value.": "\u63a7\u5236\u7ec8\u7aef\u547d\u4ee4\u8fd0\u884c\u524d\u662f\u5426\u9700\u8981\u60a8\u7684\u6279\u51c6\u3002\n\n\u6ce8\u610f\uff1a\u4fee\u6539\u6b64\u8bbe\u7f6e\u4ec5\u5bf9\u53d1\u9001\u7ed9\u667a\u80fd\u4f53\u7684\u65b0\u6d88\u606f\u751f\u6548\uff0c\u6b63\u5728\u8fdb\u884c\u7684\u54cd\u5e94\u5c06\u7ee7\u7eed\u4f7f\u7528\u65e7\u8bbe\u7f6e\u3002",
  "Controls whether the agent can run custom JavaScript to automate complex browser actions.": "\u63a7\u5236\u667a\u80fd\u4f53\u662f\u5426\u53ef\u8fd0\u884c\u81ea\u5b9a\u4e49 JavaScript \u4ee5\u81ea\u52a8\u5316\u6267\u884c\u590d\u6742\u7684\u6d4f\u89c8\u5668\u64cd\u4f5c\u3002",
  "Conversation": "\u5bf9\u8bdd",
  "Conversation Archived": "\u5bf9\u8bdd\u5df2\u5f52\u6863",
  "Conversation History": "\u5386\u53f2\u5bf9\u8bdd",
  "Conversation ID": "\u5bf9\u8bdd ID",
  "Conversation Log": "\u5bf9\u8bdd\u65e5\u5fd7",
  "Conversation Name": "\u5bf9\u8bdd\u540d\u79f0",
  "Conversation Telemetry": "\u5bf9\u8bdd\u9065\u6d4b",
  "Conversation Unarchived": "\u5df2\u53d6\u6d88\u5f52\u6863\u5bf9\u8bdd",
  "Conversation Width": "\u5bf9\u8bdd\u7a97\u53e3\u5bbd\u5ea6",
  "Conversation copied as Markdown to clipboard": "\u5df2\u5c06\u5bf9\u8bdd\u4ee5 Markdown \u683c\u5f0f\u590d\u5236\u5230\u526a\u8d34\u677f",
  "Conversation details unavailable": "\u5bf9\u8bdd\u8be6\u60c5\u4e0d\u53ef\u7528",
  "Conversation input": "\u5bf9\u8bdd\u8f93\u5165\u6846",
  "Conversation is not open in this Hub window": "\u6b64\u5bf9\u8bdd\u672a\u5728\u5f53\u524d Hub \u7a97\u53e3\u4e2d\u6253\u5f00",
  "Conversation limit reached": "\u5df2\u8fbe\u5bf9\u8bdd\u6570\u91cf\u4e0a\u9650",
  "Conversation link": "\u5bf9\u8bdd\u94fe\u63a5",
  "Conversation name": "\u5bf9\u8bdd\u540d\u79f0",
  "Conversation resolved": "\u5bf9\u8bdd\u5df2\u89e3\u51b3",
  "Conversation steps": "\u5bf9\u8bdd\u6b65\u9aa4\u5c55\u793a",
  "Conversation turns": "\u5bf9\u8bdd\u8f6e\u6b21",
  "Conversation unavailable": "\u5bf9\u8bdd\u4e0d\u53ef\u7528",
  "Conversation width": "\u5bf9\u8bdd\u680f\u5bbd\u5ea6",
  "Conversations": "\u8fd1\u671f\u5bf9\u8bdd",
  "Cookie": "Cookie",
  "Cookie name": "Cookie \u540d\u79f0",
  "Cookies and other site data": "Cookie \u53ca\u5176\u4ed6\u7ad9\u70b9\u6570\u636e",
  "Cookies and site data": "Cookie \u4e0e\u7ad9\u70b9\u6570\u636e",
  "Cookies by Site": "\u6309\u7ad9\u70b9\u67e5\u770b Cookie",
  "Cookies the built-in browser stores for each site. Deleting a site's cookies usually signs you out of it. Other site data (local storage, IndexedDB, cache) is cleared only by Browsing data \u2192 Clear.": "\u5185\u7f6e\u6d4f\u89c8\u5668\u4e3a\u5404\u7f51\u7ad9\u4fdd\u5b58\u7684 Cookie\u3002\u5220\u9664\u67d0\u7f51\u7ad9\u7684 Cookie \u901a\u5e38\u4f1a\u4f7f\u60a8\u9000\u51fa\u8be5\u7f51\u7ad9\u7684\u767b\u5f55\u72b6\u6001\u3002\u5176\u4ed6\u7f51\u7ad9\u6570\u636e\uff08\u672c\u5730\u5b58\u50a8\u3001IndexedDB\u3001\u7f13\u5b58\uff09\u4ec5\u5728\u6267\u884c\u300c\u6d4f\u89c8\u6570\u636e \u2192 \u6e05\u9664\u300d\u65f6\u6e05\u7406\u3002",
  "Cookies, site storage and cache. Signs you out of all sites in the built-in browser and reloads its open tabs.": "\u5305\u542b Cookie\u3001\u7ad9\u70b9\u5b58\u50a8\u4e0e\u7f13\u5b58\u3002\u6e05\u9664\u540e\u4f1a\u9000\u51fa\u5185\u7f6e\u6d4f\u89c8\u5668\u4e2d\u6240\u6709\u7f51\u7ad9\u7684\u767b\u5f55\u72b6\u6001\u5e76\u91cd\u65b0\u52a0\u8f7d\u5df2\u6253\u5f00\u7684\u6807\u7b7e\u9875\u3002",
  "Coordinator": "\u534f\u8c03\u5668",
  "Coordinator goal": "\u534f\u8c03\u8005\u76ee\u6807",
  "Coordinator name": "\u534f\u8c03\u8005\u540d\u79f0",
  "Coordinator settings": "\u534f\u8c03\u8005\u8bbe\u7f6e",
  "Copied": "\u5df2\u590d\u5236",
  "Copied sign-in link to clipboard": "\u5df2\u5c06\u767b\u5f55\u94fe\u63a5\u590d\u5236\u5230\u526a\u8d34\u677f",
  "Copied to clipboard": "\u5df2\u590d\u5236\u5230\u526a\u8d34\u677f",
  "Copied transcript": "\u5df2\u590d\u5236\u8f6c\u5f55\u6587\u672c",
  "Copied version details": "\u5df2\u590d\u5236\u7248\u672c\u8be6\u60c5",
  "Copied!": "\u5df2\u590d\u5236\uff01",
  "Copy": "\u590d\u5236",
  "Copy Artifact": "\u590d\u5236\u4ea7\u7269",
  "Copy Command": "\u590d\u5236\u547d\u4ee4",
  "Copy Config File Path": "\u590d\u5236\u914d\u7f6e\u6587\u4ef6\u8def\u5f84",
  "Copy Content": "\u590d\u5236\u5185\u5bb9",
  "Copy Conversation ID": "\u590d\u5236\u5bf9\u8bdd ID",
  "Copy Conversation Markdown": "\u590d\u5236\u5bf9\u8bdd\u4e3a Markdown",
  "Copy File Name": "\u590d\u5236\u6587\u4ef6\u540d",
  "Copy File Path": "\u590d\u5236\u6587\u4ef6\u8def\u5f84",
  "Copy Image": "\u590d\u5236\u56fe\u7247",
  "Copy Image Address": "\u590d\u5236\u56fe\u7247\u5730\u5740",
  "Copy Link": "\u590d\u5236\u94fe\u63a5",
  "Copy Link Address": "\u590d\u5236\u94fe\u63a5\u5730\u5740",
  "Copy Message": "\u590d\u5236\u6d88\u606f",
  "Copy Path": "\u590d\u5236\u8def\u5f84",
  "Copy Relative Path": "\u590d\u5236\u76f8\u5bf9\u8def\u5f84",
  "Copy Trajectory ID": "\u590d\u5236\u8f68\u8ff9 ID",
  "Copy as Markdown": "\u590d\u5236\u4e3a Markdown",
  "Copy code": "\u590d\u5236\u4ee3\u7801",
  "Copy command": "\u590d\u5236\u547d\u4ee4",
  "Copy conversation link": "\u590d\u5236\u5bf9\u8bdd\u94fe\u63a5",
  "Copy debug info": "\u590d\u5236\u8c03\u8bd5\u4fe1\u606f",
  "Copy error messages": "\u590d\u5236\u9519\u8bef\u4fe1\u606f",
  "Copy full URL to clipboard": "\u590d\u5236\u5b8c\u6574 URL \u5230\u526a\u8d34\u677f",
  "Copy gh auth login command": "\u590d\u5236 gh auth login \u547d\u4ee4",
  "Copy image": "\u590d\u5236\u56fe\u7247",
  "Copy link": "\u590d\u5236\u94fe\u63a5",
  "Copy message": "\u590d\u5236\u6d88\u606f",
  "Copy output": "\u590d\u5236\u8f93\u51fa",
  "Copy path": "\u590d\u5236\u8def\u5f84",
  "Copy sign-in link": "\u590d\u5236\u767b\u5f55\u94fe\u63a5",
  "Copy the folder elsewhere first if you might want it back.": "\u82e5\u65e5\u540e\u53ef\u80fd\u8fd8\u9700\u8981\uff0c\u8bf7\u5148\u5c06\u8be5\u6587\u4ef6\u5939\u5907\u4efd\u81f3\u522b\u5904\u3002",
  "Copy to clipboard": "\u590d\u5236\u5230\u526a\u8d34\u677f",
  "Copy transcript": "\u590d\u5236\u8f6c\u5f55\u6587\u672c",
  "Copy version details": "\u590d\u5236\u7248\u672c\u8be6\u60c5",
  "Could not clear site data for": "\u65e0\u6cd5\u6e05\u9664\u4ee5\u4e0b\u7ad9\u70b9\u7684\u6570\u636e\uff1a",
  "Could not create Cog workspace": "\u65e0\u6cd5\u521b\u5efa Cog \u5de5\u4f5c\u533a",
  "Could not create project": "\u65e0\u6cd5\u521b\u5efa\u9879\u76ee",
  "Could not determine MCP config file path": "\u65e0\u6cd5\u786e\u5b9a MCP \u914d\u7f6e\u6587\u4ef6\u8def\u5f84",
  "Could not determine MCP config file path. Please check your home directory settings.": "\u65e0\u6cd5\u786e\u5b9a MCP \u914d\u7f6e\u6587\u4ef6\u8def\u5f84\uff0c\u8bf7\u68c0\u67e5\u60a8\u7684\u4e3b\u76ee\u5f55\u8bbe\u7f6e\u3002",
  "Could not determine the GitHub username for this token.": "\u65e0\u6cd5\u83b7\u53d6\u6b64\u4ee4\u724c\u5bf9\u5e94\u7684 GitHub \u7528\u6237\u540d\u3002",
  "Could not load": "\u52a0\u8f7d\u5931\u8d25\uff1a",
  "Could not load the app view:": "\u65e0\u6cd5\u52a0\u8f7d\u5e94\u7528\u89c6\u56fe\uff1a",
  "Could not reach GitHub to validate the token. Check your connection.": "\u65e0\u6cd5\u8fde\u63a5 GitHub \u9a8c\u8bc1\u4ee4\u724c\uff0c\u8bf7\u68c0\u67e5\u7f51\u7edc\u3002",
  "Could not read MCP config file": "\u65e0\u6cd5\u8bfb\u53d6 MCP \u914d\u7f6e\u6587\u4ef6",
  "Could not restart the SSH server": "\u65e0\u6cd5\u91cd\u542f SSH \u670d\u52a1\u5668",
  "Couldn't clear browsing data. Try again.": "\u65e0\u6cd5\u6e05\u9664\u6d4f\u89c8\u6570\u636e\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "Couldn't connect": "\u65e0\u6cd5\u8fde\u63a5",
  "Couldn't connect to": "\u65e0\u6cd5\u8fde\u63a5\u5230",
  "Couldn't delete cookies for": "\u65e0\u6cd5\u5220\u9664\u4ee5\u4e0b\u7ad9\u70b9\u7684 Cookie\uff1a",
  "Couldn't delete your data. Try again.": "\u65e0\u6cd5\u5220\u9664\u60a8\u7684\u6570\u636e\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "Couldn't edit queued message": "\u65e0\u6cd5\u7f16\u8f91\u6392\u961f\u4e2d\u7684\u6d88\u606f",
  "Couldn't fetch the Google Drive file's title. The link was kept as-is.": "\u65e0\u6cd5\u83b7\u53d6 Google Drive \u6587\u4ef6\u6807\u9898\uff0c\u5df2\u4fdd\u7559\u539f\u59cb\u94fe\u63a5\u3002",
  "Couldn't load Google Drive link title": "\u65e0\u6cd5\u52a0\u8f7d Google Drive \u94fe\u63a5\u6807\u9898",
  "Couldn't load branches": "\u65e0\u6cd5\u52a0\u8f7d\u5206\u652f\u5217\u8868",
  "Couldn't load cookies.": "\u65e0\u6cd5\u52a0\u8f7d Cookie\u3002",
  "Couldn't load message": "\u65e0\u6cd5\u52a0\u8f7d\u6d88\u606f",
  "Couldn't load older messages \u00b7 Retry": "\u65e0\u6cd5\u52a0\u8f7d\u66f4\u65e9\u7684\u6d88\u606f \u00b7 \u70b9\u51fb\u91cd\u8bd5",
  "Couldn't load older messages \u2014 retry": "\u65e0\u6cd5\u52a0\u8f7d\u66f4\u65e9\u7684\u6d88\u606f \u2014 \u70b9\u51fb\u91cd\u8bd5",
  "Couldn't load plugin configuration.": "\u65e0\u6cd5\u52a0\u8f7d\u63d2\u4ef6\u914d\u7f6e\u3002",
  "Couldn't load the suggested plugin.": "\u65e0\u6cd5\u52a0\u8f7d\u63a8\u8350\u63d2\u4ef6\u3002",
  "Couldn't load your SSH hosts": "\u65e0\u6cd5\u52a0\u8f7d\u60a8\u7684 SSH \u4e3b\u673a\u5217\u8868",
  "Couldn't load your SSH hosts. You can still type one.": "\u65e0\u6cd5\u52a0\u8f7d\u60a8\u7684 SSH \u4e3b\u673a\u5217\u8868\uff0c\u4f46\u60a8\u4ecd\u53ef\u624b\u52a8\u8f93\u5165\u3002",
  "Couldn't mark conversations as read": "\u65e0\u6cd5\u5c06\u5bf9\u8bdd\u6807\u8bb0\u4e3a\u5df2\u8bfb",
  "Couldn't search files": "\u65e0\u6cd5\u641c\u7d22\u6587\u4ef6",
  "Couldn't send. Try again.": "\u53d1\u9001\u5931\u8d25\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "Couldn't start the coordinator:": "\u65e0\u6cd5\u542f\u52a8\u534f\u8c03\u8005\uff1a",
  "Couldn't switch accounts:": "\u65e0\u6cd5\u5207\u6362\u8d26\u53f7\uff1a",
  "Couldn\u2019t send. Try again.": "\u53d1\u9001\u5931\u8d25\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "Count": "\u6570\u91cf",
  "Create": "\u521b\u5efa",
  "Create Agent": "\u521b\u5efa\u667a\u80fd\u4f53",
  "Create Coordinator": "\u521b\u5efa\u534f\u8c03\u8005",
  "Create Group": "\u521b\u5efa\u5206\u7ec4",
  "Create New": "\u65b0\u5efa",
  "Create New Project": "\u65b0\u5efa\u9879\u76ee",
  "Create Project": "\u521b\u5efa\u9879\u76ee",
  "Create a Plugin with the Agent": "\u8ba9\u667a\u80fd\u4f53\u5e2e\u60a8\u521b\u5efa\u63d2\u4ef6",
  "Create a Project": "\u521b\u5efa\u9879\u76ee",
  "Create a new project from one or more folders.": "\u4ece\u4e00\u4e2a\u6216\u591a\u4e2a\u6587\u4ef6\u5939\u521b\u5efa\u65b0\u9879\u76ee\u3002",
  "Create a new project using normal folders and/or citc workspaces.": "\u4f7f\u7528\u5e38\u89c4\u6587\u4ef6\u5939\u548c/\u6216 CitC \u5de5\u4f5c\u533a\u521b\u5efa\u65b0\u9879\u76ee\u3002",
  "Create a new workspace from your first message.": "\u6839\u636e\u60a8\u7684\u9996\u6761\u6d88\u606f\u521b\u5efa\u65b0\u5de5\u4f5c\u533a\u3002",
  "Create a project first.": "\u8bf7\u5148\u521b\u5efa\u4e00\u4e2a\u9879\u76ee\u3002",
  "Create a project on a machine you reach over SSH. It opens in that host's own window.": "\u5728\u901a\u8fc7 SSH \u8fde\u63a5\u7684\u8fdc\u7a0b\u4e3b\u673a\u4e0a\u521b\u5efa\u9879\u76ee\uff08\u5c06\u5728\u8be5\u4e3b\u673a\u5bf9\u5e94\u7684\u7a97\u53e3\u4e2d\u6253\u5f00\uff09\u3002",
  "Create a project on this computer or remotely.": "\u5728\u672c\u5730\u6216\u8fdc\u7a0b\u8ba1\u7b97\u673a\u4e0a\u521b\u5efa\u9879\u76ee\u3002",
  "Create automation": "\u521b\u5efa\u81ea\u52a8\u5316\u4efb\u52a1",
  "Create plugin": "\u521b\u5efa\u63d2\u4ef6",
  "Create with Prompt": "\u901a\u8fc7\u63d0\u793a\u8bcd\u521b\u5efa",
  "Created": "\u5df2\u65b0\u5efa",
  "Created a new branch on GitHub.": "\u5df2\u5728 GitHub \u4e0a\u521b\u5efa\u65b0\u5206\u652f\u3002",
  "Created a new branch on Origin.": "\u5df2\u5728\u8fdc\u7a0b\u4ed3\u5e93 (Origin) \u4e0a\u521b\u5efa\u65b0\u5206\u652f\u3002",
  "Created outline": "\u5df2\u751f\u6210\u5927\u7eb2",
  "Creates a git worktree of this repository, with a working copy of its own.": "\u4e3a\u8be5\u4ed3\u5e93\u521b\u5efa\u4e00\u4e2a\u72ec\u7acb\u7684 Git Worktree \u5de5\u4f5c\u6811\u53ca\u5de5\u4f5c\u526f\u672c\u3002",
  "Creates a local automation that runs on this computer": "\u521b\u5efa\u5728\u6b64\u7535\u8111\u4e0a\u8fd0\u884c\u7684\u672c\u5730\u81ea\u52a8\u5316\u4efb\u52a1",
  "Creating": "\u6b63\u5728\u521b\u5efa",
  "Creating Fork...": "\u6b63\u5728\u521b\u5efa\u5bf9\u8bdd\u5206\u652f...",
  "Creating Fork\u2026": "\u6b63\u5728\u521b\u5efa\u5bf9\u8bdd\u5206\u652f\u2026",
  "Creating environment...": "\u6b63\u5728\u521b\u5efa\u73af\u5883...",
  "Creating environment\u2026": "\u6b63\u5728\u521b\u5efa\u73af\u5883\u2026",
  "Creating git worktree for the forked conversation...": "\u6b63\u5728\u4e3a\u5206\u53c9\u5bf9\u8bdd\u521b\u5efa Git Worktree...",
  "Creating projects for your conversations": "\u6b63\u5728\u4e3a\u60a8\u7684\u5bf9\u8bdd\u521b\u5efa\u9879\u76ee",
  "Creating terminal...": "\u6b63\u5728\u521b\u5efa\u7ec8\u7aef...",
  "Creating terminal\u2026": "\u6b63\u5728\u521b\u5efa\u7ec8\u7aef\u2026",
  "Creating the forked conversation...": "\u6b63\u5728\u521b\u5efa\u5206\u53c9\u5bf9\u8bdd...",
  "Creating workspace for the forked conversation...": "\u6b63\u5728\u4e3a\u5206\u53c9\u5bf9\u8bdd\u521b\u5efa\u5de5\u4f5c\u533a...",
  "Creating worktree for the forked conversation...": "\u6b63\u5728\u4e3a\u5206\u53c9\u5bf9\u8bdd\u521b\u5efa\u5de5\u4f5c\u6811...",
  "Creating...": "\u6b63\u5728\u521b\u5efa...",
  "Creating\u2026": "\u6b63\u5728\u521b\u5efa\u2026",
  "Credentials": "\u51ed\u636e",
  "Credentials are only sent to the domains listed.": "\u51ed\u636e\u53ea\u4f1a\u53d1\u9001\u81f3\u5217\u51fa\u7684\u57df\u540d\u3002",
  "Credentials expired. This automation will not run until credentials are refreshed": "\u51ed\u636e\u5df2\u8fc7\u671f\u3002\u5237\u65b0\u51ed\u636e\u524d\uff0c\u6b64\u81ea\u52a8\u5316\u4efb\u52a1\u5c06\u65e0\u6cd5\u8fd0\u884c",
  "Credentials expiring soon. Refresh credentials to keep this automation running": "\u51ed\u636e\u5373\u5c06\u8fc7\u671f\u3002\u8bf7\u53ca\u65f6\u5237\u65b0\u4ee5\u4fdd\u8bc1\u6b64\u81ea\u52a8\u5316\u4efb\u52a1\u6b63\u5e38\u8fd0\u884c",
  "Credentials for one or more automations expire in less than a week.": "\u4e00\u9879\u6216\u591a\u9879\u81ea\u52a8\u5316\u4efb\u52a1\u7684\u51ed\u636e\u5c06\u5728\u4e00\u5468\u5185\u8fc7\u671f\u3002",
  "Credentials for one or more automations have expired.": "\u4e00\u9879\u6216\u591a\u9879\u81ea\u52a8\u5316\u4efb\u52a1\u7684\u51ed\u636e\u5df2\u8fc7\u671f\u3002",
  "Credentials stay on this machine and are only sent to the domains listed.": "\u51ed\u636e\u4ec5\u4fdd\u7559\u5728\u672c\u5730\u8bbe\u5907\u4e0a\uff0c\u4e14\u53ea\u4f1a\u53d1\u9001\u81f3\u5217\u51fa\u7684\u57df\u540d\u3002",
  "Credits Balance": "\u8d26\u6237\u70b9\u6570\u4f59\u989d",
  "Critique": "\u5ba1\u9605\u8bc4\u4f30",
  "Ctrl+click to open": "\u6309\u4f4f Ctrl \u5e76\u70b9\u51fb\u6253\u5f00",
  "Cumulative Total": "\u7d2f\u8ba1\u603b\u8ba1",
  "Curated sets of plugins for common workflows and roles.": "\u9488\u5bf9\u5e38\u89c1\u5de5\u4f5c\u6d41\u4e0e\u89d2\u8272\u7cbe\u9009\u7684\u63d2\u4ef6\u5408\u96c6\u3002",
  "Current Page": "\u5f53\u524d\u9875\u9762",
  "Current parameter:": "\u5f53\u524d\u53c2\u6570\uff1a",
  "Current workspace": "\u5f53\u524d\u5de5\u4f5c\u533a",
  "Currently installed": "\u5f53\u524d\u5df2\u5b89\u88c5",
  "Custom": "\u81ea\u5b9a\u4e49",
  "Custom Agent Error:": "\u81ea\u5b9a\u4e49\u667a\u80fd\u4f53\u9519\u8bef\uff1a",
  "Custom Agents": "\u81ea\u5b9a\u4e49\u667a\u80fd\u4f53",
  "Custom CSS": "\u81ea\u5b9a\u4e49\u6837\u5f0f\u8868 (CSS)",
  "Custom Flags": "\u81ea\u5b9a\u4e49\u6807\u5fd7",
  "Custom Model": "\u81ea\u5b9a\u4e49\u6a21\u578b",
  "Custom Order": "\u81ea\u5b9a\u4e49\u6392\u5e8f",
  "Custom View": "\u81ea\u5b9a\u4e49\u89c6\u56fe",
  "Custom context menus": "\u81ea\u5b9a\u4e49\u53f3\u952e\u83dc\u5355",
  "Custom flag to turn on": "\u8981\u542f\u7528\u7684\u81ea\u5b9a\u4e49\u6807\u5fd7",
  "Custom models are only supported on Linux machines.": "\u81ea\u5b9a\u4e49\u6a21\u578b\u4ec5\u652f\u6301\u5728 Linux \u673a\u5668\u4e0a\u4f7f\u7528\u3002",
  "Custom schedule": "\u81ea\u5b9a\u4e49\u8ba1\u5212",
  "Customization": "\u4e2a\u6027\u5316\u914d\u7f6e",
  "Customization token budget exceeded. Large customizations are excluded from context.": "\u81ea\u5b9a\u4e49\u914d\u7f6e\u8d85\u51fa Token \u9884\u7b97\uff0c\u4f53\u79ef\u8fc7\u5927\u7684\u914d\u7f6e\u5df2\u4ece\u4e0a\u4e0b\u6587\u4e2d\u6392\u9664\u3002",
  "Customizations": "\u81ea\u5b9a\u4e49\u529f\u80fd",
  "Customizations views": "\u81ea\u5b9a\u4e49\u9879\u89c6\u56fe",
  "Customize": "\u5b9a\u5236",
  "Customize Global Skills": "\u81ea\u5b9a\u4e49\u5168\u5c40\u6280\u80fd",
  "Customize Sections": "\u81ea\u5b9a\u4e49\u5206\u533a",
  "Customize Shortcuts": "\u81ea\u5b9a\u4e49\u5feb\u6377\u952e",
  "Customize Sidebar": "\u81ea\u5b9a\u4e49\u4fa7\u8fb9\u680f",
  "Customize your experience across the agent, plugins, and product from the settings and marketplace. We won\u2019t show you ads or let advertisers influence what": "\u60a8\u53ef\u4ee5\u5728\u8bbe\u7f6e\u4e0e\u5e02\u573a\u4e2d\u81ea\u5b9a\u4e49\u667a\u80fd\u4f53\u3001\u63d2\u4ef6\u53ca\u4ea7\u54c1\u4f53\u9a8c\u3002\u6211\u4eec\u4e0d\u4f1a\u5411\u60a8\u5c55\u793a\u5e7f\u544a\uff0c\u4e5f\u4e0d\u4f1a\u8ba9\u5e7f\u544a\u5546\u5f71\u54cd\u60a8\u770b\u5230\u7684",
  "Custom\u2026": "\u81ea\u5b9a\u4e49\u2026",
  "Cut": "\u526a\u5207",
  "Daily": "\u6bcf\u5929",
  "Daily Quota": "\u6bcf\u65e5\u514d\u8d39\u914d\u989d",
  "Daily Quota Exceeded": "\u6bcf\u65e5\u914d\u989d\u5df2\u7528\u5c3d",
  "Daily conversation limit reached": "\u5df2\u8fbe\u5230\u6bcf\u65e5\u5bf9\u8bdd\u4e0a\u9650",
  "Daily environment time used": "\u4eca\u65e5\u73af\u5883\u5df2\u7528\u65f6\u957f",
  "Daily limit": "\u6bcf\u65e5\u9650\u989d",
  "Danger Zone": "\u5371\u9669\u64cd\u4f5c\u533a",
  "Dangerous Command Detected": "\u68c0\u6d4b\u5230\u9ad8\u5371\u547d\u4ee4",
  "Dark": "\u6df1\u8272",
  "Dark Mode": "\u6df1\u8272\u6a21\u5f0f",
  "Dark Theme": "\u6df1\u8272\u4e3b\u9898",
  "Dark preview": "\u6df1\u8272\u9884\u89c8",
  "Data & Analytics": "\u6570\u636e\u4e0e\u5206\u6790",
  "Day of the month": "\u6bcf\u6708\u65e5\u671f",
  "Day of the week": "\u661f\u671f\u51e0",
  "Days": "\u5929",
  "Debug and fix": "\u8c03\u8bd5\u4e0e\u4fee\u590d",
  "Declared by": "\u58f0\u660e\u6765\u6e90\uff1a",
  "Decline": "\u62d2\u7edd",
  "Decorations": "\u88c5\u9970\u6837\u5f0f",
  "Deep and velvety": "\u4f4e\u6c89\u9187\u539a",
  "Default": "\u9ed8\u8ba4",
  "Default (Gemini Pro)": "\u9ed8\u8ba4 (Gemini Pro)",
  "Default (Mendel)": "\u9ed8\u8ba4 (Mendel)",
  "Default Cog branch / ref": "\u9ed8\u8ba4 Cog \u5206\u652f / \u5f15\u7528",
  "Default Cog repository": "\u9ed8\u8ba4 Cog \u4ed3\u5e93",
  "Default Customizations": "\u9ed8\u8ba4\u81ea\u5b9a\u4e49\u914d\u7f6e",
  "Default Dark": "\u9ed8\u8ba4\u6df1\u8272",
  "Default Light": "\u9ed8\u8ba4\u6d45\u8272",
  "Default uses server-managed routing and Orchestrator quota. Custom pins specific models for orchestration and execution.": "\u300c\u9ed8\u8ba4\u300d\u4f7f\u7528\u670d\u52a1\u7aef\u6258\u7ba1\u8def\u7531\u548c\u7f16\u6392\u5668\u989d\u5ea6\uff1b\u300c\u81ea\u5b9a\u4e49\u300d\u5219\u5206\u522b\u6307\u5b9a\u7528\u4e8e\u7f16\u6392\u4e0e\u6267\u884c\u7684\u6a21\u578b\u3002",
  "Default workspace VCS": "\u9ed8\u8ba4\u5de5\u4f5c\u533a\u7248\u672c\u63a7\u5236 (VCS)",
  "Definition:": "\u5b9a\u4e49\uff1a",
  "Delete": "\u5220\u9664",
  "Delete All Conversations": "\u5220\u9664\u6240\u6709\u5bf9\u8bdd",
  "Delete All Data": "\u5220\u9664\u6240\u6709\u6570\u636e",
  "Delete All Remote Agents Data?": "\u786e\u5b9a\u5220\u9664\u6240\u6709\u8fdc\u7a0b\u667a\u80fd\u4f53\u6570\u636e\u5417\uff1f",
  "Delete Conversation": "\u5220\u9664\u5bf9\u8bdd",
  "Delete Custom Model": "\u5220\u9664\u81ea\u5b9a\u4e49\u6a21\u578b",
  "Delete Environment Variable": "\u5220\u9664\u73af\u5883\u53d8\u91cf",
  "Delete File": "\u5220\u9664\u6587\u4ef6",
  "Delete Group": "\u5220\u9664\u5206\u7ec4",
  "Delete Handler": "\u5220\u9664\u5904\u7406\u5668",
  "Delete Hook": "\u5220\u9664\u94a9\u5b50",
  "Delete MCP Server": "\u5220\u9664 MCP \u670d\u52a1",
  "Delete Network Secret": "\u5220\u9664\u7f51\u7edc\u5bc6\u94a5",
  "Delete Permanently": "\u6c38\u4e45\u5220\u9664",
  "Delete Project": "\u5220\u9664\u9879\u76ee",
  "Delete Side Question": "\u5220\u9664\u652f\u7ebf\u63d0\u95ee",
  "Delete Skill": "\u5220\u9664\u6280\u80fd",
  "Delete Task": "\u5220\u9664\u4efb\u52a1",
  "Delete Terminal": "\u5220\u9664\u7ec8\u7aef",
  "Delete agent": "\u5220\u9664\u667a\u80fd\u4f53",
  "Delete all": "\u5168\u90e8\u5220\u9664",
  "Delete all Remote Agents data": "\u5220\u9664\u6240\u6709\u8fdc\u7a0b\u667a\u80fd\u4f53\u6570\u636e",
  "Delete all recordings?": "\u786e\u5b9a\u5220\u9664\u6240\u6709\u5f55\u97f3\u5417\uff1f",
  "Delete comment": "\u5220\u9664\u8bc4\u8bba",
  "Delete organization policy": "\u5220\u9664\u7ec4\u7ec7\u7b56\u7565",
  "Delete plugin": "\u5220\u9664\u63d2\u4ef6",
  "Delete repository policy": "\u5220\u9664\u4ed3\u5e93\u7b56\u7565",
  "Delete server": "\u5220\u9664\u670d\u52a1\u5668",
  "Delete side question": "\u5220\u9664\u652f\u7ebf\u63d0\u95ee",
  "Deleted": "\u5df2\u5220\u9664",
  "Deleted environment variables cannot be recovered.": "\u5df2\u5220\u9664\u7684\u73af\u5883\u53d8\u91cf\u65e0\u6cd5\u6062\u590d\u3002",
  "Deleted secrets cannot be recovered.": "\u5df2\u5220\u9664\u7684\u5bc6\u94a5\u65e0\u6cd5\u6062\u590d\u3002",
  "Deleting": "\u6b63\u5728\u5220\u9664",
  "Deleting...": "\u6b63\u5728\u5220\u9664...",
  "Deleting\u2026": "\u6b63\u5728\u5220\u9664\u2026",
  "Deliverable": "\u4ea4\u4ed8\u6210\u679c",
  "Deliverable ready to review.": "\u4ea4\u4ed8\u6210\u679c\u5df2\u5c31\u7eea\uff0c\u53ef\u4f9b\u5ba1\u9605\u3002",
  "Denied Sites": "\u5df2\u62d2\u7edd\u7ad9\u70b9",
  "Deny": "\u62d2\u7edd",
  "Deny setting up browser": "\u62d2\u7edd\u8bbe\u7f6e\u6d4f\u89c8\u5668",
  "Deploy and host your apps, sites, and their backends.": "\u90e8\u7f72\u5e76\u6258\u7ba1\u60a8\u7684\u5e94\u7528\u3001\u7f51\u7ad9\u53ca\u5176\u540e\u7aef\u670d\u52a1\u3002",
  "Describe the bug you encountered...": "\u8bf7\u8be6\u7ec6\u63cf\u8ff0\u60a8\u9047\u5230\u7684\u7f3a\u9677(Bug)...",
  "Describe the bug you encountered\u2026": "\u8bf7\u8be6\u7ec6\u63cf\u8ff0\u60a8\u9047\u5230\u7684\u7f3a\u9677(Bug)\u2026",
  "Describe the feature you would like to see...": "\u8bf7\u63cf\u8ff0\u60a8\u5e0c\u671b\u770b\u5230\u7684\u529f\u80fd...",
  "Describe what you want. Your agent plans and builds it, and brings in other agents when needed.": "\u63cf\u8ff0\u60a8\u7684\u9700\u6c42\uff0c\u60a8\u7684\u667a\u80fd\u4f53\u5c06\u8d1f\u8d23\u89c4\u5212\u5e76\u6784\u5efa\u5b9e\u73b0\uff0c\u5e76\u5728\u9700\u8981\u65f6\u534f\u4f5c\u8c03\u7528\u5176\u4ed6\u667a\u80fd\u4f53\u3002",
  "Describe your Remote Control issue...": "\u8bf7\u63cf\u8ff0\u60a8\u9047\u5230\u7684\u8fdc\u7a0b\u63a7\u5236\u95ee\u9898...",
  "Describe your auth or billing issue...": "\u8bf7\u63cf\u8ff0\u60a8\u7684\u8d26\u53f7\u6388\u6743\u6216\u8d26\u5355\u95ee\u9898...",
  "Describe your changes": "\u63cf\u8ff0\u60a8\u7684\u66f4\u6539",
  "Describe your changes, or leave empty to auto-generate": "\u63cf\u8ff0\u60a8\u7684\u66f4\u6539\u5185\u5bb9\uff0c\u6216\u7559\u7a7a\u7531 AI \u81ea\u52a8\u751f\u6210",
  "Describe your feature request...": "\u8bf7\u8be6\u7ec6\u63cf\u8ff0\u60a8\u671f\u5f85\u7684\u65b0\u529f\u80fd\u6216\u6539\u8fdb\u5efa\u8bae...",
  "Describe your feature request\u2026": "\u8bf7\u8be6\u7ec6\u63cf\u8ff0\u60a8\u671f\u5f85\u7684\u65b0\u529f\u80fd\u6216\u6539\u8fdb\u5efa\u8bae\u2026",
  "Description": "\u95ee\u9898\u63cf\u8ff0",
  "Design": "\u8bbe\u8ba1",
  "Design Doc": "\u8bbe\u8ba1\u6587\u6863",
  "Design, Creative & Media": "\u8bbe\u8ba1\u3001\u521b\u610f\u4e0e\u5a92\u4f53",
  "Design, creative, and media tools.": "\u8bbe\u8ba1\u3001\u521b\u610f\u4e0e\u5a92\u4f53\u5de5\u5177\u3002",
  "Details": "\u8be6\u7ec6\u4fe1\u606f",
  "Determines the markup language of the output.": "\u51b3\u5b9a\u8f93\u51fa\u7ed3\u679c\u7684\u6807\u8bb0\u8bed\u8a00\u3002",
  "Dev mode: Localhost server automatically detected": "\u5f00\u53d1\u6a21\u5f0f\uff1a\u5df2\u81ea\u52a8\u68c0\u6d4b\u5230 Localhost \u672c\u5730\u670d\u52a1",
  "DevTools port is still closed. Please make sure Chrome is running with remote debugging enabled.": "DevTools \u8c03\u8bd5\u7aef\u53e3\u4ecd\u5904\u4e8e\u5173\u95ed\u72b6\u6001\uff0c\u8bf7\u786e\u8ba4 Chrome \u5df2\u542f\u7528\u8fdc\u7a0b\u8c03\u8bd5\u5e76\u6b63\u5728\u8fd0\u884c\u3002",
  "Developer": "\u5f00\u53d1\u8005",
  "Developer Tools": "\u5f00\u53d1\u8005\u5de5\u5177",
  "Developer-only tools. These settings do not affect other users.": "\u4ec5\u9650\u5f00\u53d1\u8005\u4f7f\u7528\u7684\u8c03\u8bd5\u5de5\u5177\uff0c\u8fd9\u4e9b\u8bbe\u7f6e\u4e0d\u4f1a\u5f71\u54cd\u5176\u4ed6\u7528\u6237\u3002",
  "Developer: Reset NUX": "\u5f00\u53d1\u8005\uff1a\u91cd\u7f6e\u9996\u6b21\u5f15\u5bfc (NUX)",
  "Developer: Reset Onboarding": "\u5f00\u53d1\u8005\uff1a\u91cd\u7f6e\u65b0\u624b\u5f15\u5bfc",
  "Device Name": "\u8bbe\u5907\u540d\u79f0",
  "Device name": "\u8bbe\u5907\u540d\u79f0",
  "Diagnose why it failed. If a dependency it needs (for example node/npx, uv/uvx, python) is missing, check what is installed and tell me how to install it for my OS. If the server config is wrong, propose the fix. When it is fixed, tell me to restart the server from the Customizations tab.": "\u8bf7\u8bca\u65ad\u542f\u52a8\u5931\u8d25\u7684\u539f\u56e0\u3002\u5982\u679c\u7f3a\u5c11\u5fc5\u8981\u4f9d\u8d56\uff08\u5982 node/npx\u3001uv/uvx\u3001python\uff09\uff0c\u8bf7\u68c0\u67e5\u5f53\u524d\u5df2\u5b89\u88c5\u7684\u73af\u5883\u5e76\u544a\u77e5\u9002\u5408\u6211\u64cd\u4f5c\u7cfb\u7edf\u7684\u5b89\u88c5\u65b9\u6cd5\uff1b\u5982\u679c\u670d\u52a1\u5668\u914d\u7f6e\u6709\u8bef\uff0c\u8bf7\u7ed9\u51fa\u4fee\u590d\u5efa\u8bae\u5e76\u5728\u4fee\u590d\u540e\u63d0\u793a\u6211\u5728\u300c\u81ea\u5b9a\u4e49\u914d\u7f6e\u300d\u6807\u7b7e\u9875\u91cd\u542f\u670d\u52a1\u5668\u3002",
  "Dictation language options": "\u542c\u5199\u8bed\u8a00\u9009\u9879",
  "Dictation languages": "\u8bed\u97f3\u542c\u5199\u8bed\u8a00",
  "Did restarting the desktop app help?": "\u91cd\u542f\u684c\u9762\u5ba2\u6237\u7aef\u662f\u5426\u89e3\u51b3\u4e86\u95ee\u9898\uff1f",
  "Diff": "\u5dee\u5f02\u5bf9\u6bd4",
  "Diff View": "\u5dee\u5f02\u89c6\u56fe",
  "Diff contents are no longer available.": "\u5dee\u5f02\u5185\u5bb9\u5df2\u4e0d\u518d\u53ef\u7528\u3002",
  "Directories": "\u76ee\u5f55",
  "Directory": "\u76ee\u5f55",
  "Directory Viewer": "\u76ee\u5f55\u67e5\u770b\u5668",
  "Disable": "\u7981\u7528",
  "Disable AI Credit Overages": "\u5173\u95ed\u70b9\u6570\u8d85\u989d\u6263\u8d39",
  "Disable MCP Server": "\u7981\u7528 MCP \u670d\u52a1",
  "Disable Text Selection": "\u7981\u7528\u6587\u672c\u9009\u62e9",
  "Disabled": "\u5df2\u7981\u7528",
  "Disabled by organization policy": "\u5df2\u88ab\u7ec4\u7ec7\u7b56\u7565\u7981\u7528",
  "Disabled by your organization": "\u5df2\u88ab\u60a8\u7684\u7ec4\u7ec7\u7981\u7528",
  "Disabled. Open Details to finish setup or enable.": "\u5df2\u7981\u7528\u3002\u6253\u5f00\u8be6\u60c5\u4ee5\u5b8c\u6210\u914d\u7f6e\u6216\u542f\u7528\u3002",
  "Disabled. Open the plugin page to finish setup.": "\u5df2\u7981\u7528\u3002\u6253\u5f00\u63d2\u4ef6\u9875\u9762\u4ee5\u5b8c\u6210\u8bbe\u7f6e\u3002",
  "Disables all safety barriers for maximal iteration velocity.": "\u5173\u95ed\u5168\u90e8\u5b89\u5168\u9650\u5236\uff0c\u4ee5\u83b7\u5f97\u6700\u5feb\u8fed\u4ee3\u901f\u5ea6\u3002",
  "Disabling or removing this bundle doesn't affect it.": "\u7981\u7528\u6216\u79fb\u9664\u6b64\u5408\u96c6\u5305\u4e0d\u4f1a\u5f71\u54cd\u8be5\u9879\u76ee\u3002",
  "Discard": "\u653e\u5f03",
  "Discard Changes": "\u653e\u5f03\u66f4\u6539",
  "Discard comment draft": "\u4e22\u5f03\u8bc4\u8bba\u8349\u7a3f",
  "Discard unstaged changes": "\u653e\u5f03\u672a\u6682\u5b58\u66f4\u6539",
  "Disconnect": "\u65ad\u5f00\u8fde\u63a5",
  "Disconnect MCP Server": "\u65ad\u5f00 MCP \u670d\u52a1",
  "Disconnect account": "\u65ad\u5f00\u8d26\u53f7\u8fde\u63a5",
  "Disconnected": "\u5df2\u65ad\u5f00\u8fde\u63a5",
  "Disk is full. Search will no longer match in conversation bodies until you clear up space and restart.": "\u78c1\u76d8\u7a7a\u95f4\u5df2\u6ee1\u3002\u8bf7\u6e05\u7406\u78c1\u76d8\u5e76\u91cd\u542f\u540e\uff0c\u624d\u80fd\u7ee7\u7eed\u641c\u7d22\u5bf9\u8bdd\u6b63\u6587\u5185\u5bb9\u3002",
  "Dismiss": "\u5ffd\u7565",
  "Dismiss Tip": "\u5ffd\u7565\u63d0\u793a",
  "Dismiss artifact update notice": "\u5173\u95ed\u4ea7\u7269\u66f4\u65b0\u901a\u77e5",
  "Dismiss conversation open elsewhere warning": "\u5173\u95ed\u591a\u7aef\u6253\u5f00\u5bf9\u8bdd\u8b66\u544a",
  "Dismiss error": "\u5ffd\u7565\u9519\u8bef",
  "Dismiss microphone warning": "\u5173\u95ed\u9ea6\u514b\u98ce\u8b66\u544a",
  "Dismiss notification": "\u5ffd\u7565\u901a\u77e5",
  "Dismiss service announcement": "\u5173\u95ed\u670d\u52a1\u516c\u544a",
  "Dismiss suggestion": "\u5ffd\u7565\u5efa\u8bae",
  "Dismiss text selection notice": "\u5173\u95ed\u6587\u672c\u9009\u62e9\u63d0\u793a",
  "Dismissed": "\u5df2\u5ffd\u7565",
  "Display": "\u663e\u793a",
  "Display Options": "\u663e\u793a\u9009\u9879",
  "Display and preserve intermediate thinking steps.": "\u5c55\u793a\u5e76\u4fdd\u7559\u667a\u80fd\u4f53\u7684\u4e2d\u95f4\u601d\u8003\u6b65\u9aa4\u3002",
  "Do not use for PII/NTK data.": "\u8bf7\u52ff\u7528\u4e8e PII/NTK \u654f\u611f\u6570\u636e\u3002",
  "Do you want to run this command?": "\u60a8\u786e\u5b9a\u8981\u6267\u884c\u6b64\u7ec8\u7aef\u547d\u4ee4\u5417\uff1f",
  "Doc reviewed": "\u6587\u6863\u5df2\u5ba1\u9605",
  "Docs": "\u5b98\u65b9\u6587\u6863",
  "Docs, Sheets, Slides, and folders": "\u6587\u6863\u3001\u8868\u683c\u3001\u5e7b\u706f\u7247\u4e0e\u6587\u4ef6\u5939",
  "Document": "\u6587\u6863",
  "Document Answers": "\u6587\u6863\u95ee\u7b54",
  "Document created and ready to review.": "\u6587\u6863\u5df2\u521b\u5efa\u5e76\u53ef\u5f00\u59cb\u5ba1\u9605\u3002",
  "Document file size exceeds 10MB limit": "\u6587\u6863\u5927\u5c0f\u8d85\u8fc7 10 MB \u4e0a\u9650",
  "Documentation": "\u5b98\u65b9\u6587\u6863",
  "Documents": "\u6587\u6863",
  "Domains:": "\u57df\u540d\u5217\u8868\uff1a",
  "Don't enter corp passwords": "\u5207\u52ff\u8f93\u5165\u4f01\u4e1a\u5185\u90e8\u5bc6\u7801",
  "Don't show this for 2 days": "2 \u5929\u5185\u4e0d\u518d\u663e\u793a",
  "Done": "\u5b8c\u6210",
  "Download": "\u4e0b\u8f7d",
  "Download Artifact": "\u4e0b\u8f7d\u4ea7\u7269",
  "Download Diagnostics": "\u4e0b\u8f7d\u8bca\u65ad\u4fe1\u606f",
  "Download File": "\u4e0b\u8f7d\u6587\u4ef6",
  "Download PDF": "\u4e0b\u8f7d PDF",
  "Download files": "\u4e0b\u8f7d\u6587\u4ef6",
  "Download from": "\u4e0b\u8f7d\u81ea\uff1a",
  "Download image": "\u4e0b\u8f7d\u56fe\u7247",
  "Download location": "\u4e0b\u8f7d\u4fdd\u5b58\u4f4d\u7f6e",
  "Download the Antigravity IDE": "\u4e0b\u8f7d Antigravity IDE \u7f16\u8f91\u5668",
  "Download this site as an app to get notified when the agent needs your attention or completes a task.": "\u5c06\u6b64\u7f51\u7ad9\u5b89\u88c5\u4e3a\u684c\u9762\u5e94\u7528\uff0c\u5f53\u667a\u80fd\u4f53\u9700\u8981\u60a8\u5904\u7406\u6216\u5b8c\u6210\u4efb\u52a1\u65f6\u5373\u53ef\u6536\u5230\u7cfb\u7edf\u901a\u77e5\u3002",
  "Download video": "\u4e0b\u8f7d\u89c6\u9891",
  "Downloading Update": "\u6b63\u5728\u4e0b\u8f7d\u66f4\u65b0",
  "Downloading Update...": "\u6b63\u5728\u4e0b\u8f7d\u66f4\u65b0...",
  "Downloading Update\u2026": "\u6b63\u5728\u4e0b\u8f7d\u66f4\u65b0\u2026",
  "Downloading...": "\u6b63\u5728\u4e0b\u8f7d...",
  "Downloading\u2026": "\u6b63\u5728\u4e0b\u8f7d\u2026",
  "Downloads": "\u4e0b\u8f7d\u5185\u5bb9",
  "Downloads, in progress": "\u6b63\u5728\u4e0b\u8f7d\u4e2d",
  "Draft": "\u8349\u7a3f",
  "Draft documents, emails, and notes that sound like you.": "\u8d77\u8349\u8d34\u5408\u60a8\u4e2a\u4eba\u98ce\u683c\u7684\u6587\u6863\u3001\u90ae\u4ef6\u4e0e\u7b14\u8bb0\u3002",
  "Drag to move": "\u62d6\u52a8\u79fb\u52a8",
  "Drag to resize, double-click to reset": "\u62d6\u52a8\u8c03\u6574\u5927\u5c0f\uff0c\u53cc\u51fb\u91cd\u7f6e",
  "Drag to select a region to comment": "\u6846\u9009\u533a\u57df\u4ee5\u53d1\u8868\u8bc4\u8bba",
  "Dragged in Browser": "\u5df2\u5728\u6d4f\u89c8\u5668\u4e2d\u62d6\u62fd",
  "Dragging in Browser": "\u6b63\u5728\u6d4f\u89c8\u5668\u4e2d\u62d6\u62fd",
  "Drop files here to upload": "\u62d6\u62fd\u6587\u4ef6\u81f3\u6b64\u5904\u4e0a\u4f20",
  "Drop to add to group": "\u62d6\u653e\u81f3\u6b64\u5904\u4ee5\u6dfb\u52a0\u5230\u5206\u7ec4",
  "Drop to attach": "\u62d6\u653e\u81f3\u6b64\u5904\u4ee5\u9644\u52a0\u6587\u4ef6",
  "Duplicate Conversation": "\u590d\u5236\u5bf9\u8bdd",
  "Dynatrace API token": "Dynatrace API \u4ee4\u724c",
  "E.g. locations/global/workforcePools...": "\u4f8b\u5982 locations/global/workforcePools...",
  "E.g. locations/global/workforcePools\u2026": "\u4f8b\u5982 locations/global/workforcePools\u2026",
  "ELMO Composite": "ELMO \u5408\u6210\u58f0\u97f3",
  "Each rule lets the agent run the listed workflow files on the listed refs \u2014 each a comma-separated list like ci.yml, deploy.yml and main, dev (glob patterns like fix-* allowed), or * for all. Both fields must be set for a rule to grant anything.": "\u6bcf\u6761\u89c4\u5219\u5141\u8bb8\u667a\u80fd\u4f53\u5728\u6240\u5217\u5f15\u7528\u5206\u652f\u4e0a\u8fd0\u884c\u6307\u5b9a\u7684\u5de5\u4f5c\u6d41\u6587\u4ef6\u2014\u2014\u5747\u4ee5\u9017\u53f7\u5206\u9694\uff08\u5982 ci.yml, deploy.yml \u4e0e main, dev\uff0c\u652f\u6301 fix-* \u901a\u914d\u7b26\uff09\uff0c\u6216\u586b * \u4ee3\u8868\u5168\u90e8\u3002\u4e24\u4e2a\u5b57\u6bb5\u5747\u9700\u586b\u5199\u65b9\u80fd\u751f\u6548\u3002",
  "Edit": "\u7f16\u8f91",
  "Edit Comment": "\u7f16\u8f91\u6279\u6ce8",
  "Edit Conversation Title": "\u7f16\u8f91\u5bf9\u8bdd\u6807\u9898",
  "Edit Custom Model": "\u7f16\u8f91\u81ea\u5b9a\u4e49\u6a21\u578b",
  "Edit MCP Server": "\u7f16\u8f91 MCP \u670d\u52a1",
  "Edit Model": "\u7f16\u8f91\u6a21\u578b",
  "Edit Shortcut": "\u7f16\u8f91\u5feb\u6377\u952e",
  "Edit comment": "\u7f16\u8f91\u8bc4\u8bba",
  "Edit permission target": "\u7f16\u8f91\u6743\u9650\u76ee\u6807",
  "Edit task title": "\u7f16\u8f91\u4efb\u52a1\u6807\u9898",
  "Edit title": "\u7f16\u8f91\u6807\u9898",
  "Edited": "\u5df2\u7f16\u8f91",
  "Editing": "\u6b63\u5728\u7f16\u8f91",
  "Editor Font Size": "\u7f16\u8f91\u5668\u5b57\u53f7",
  "Edits the conversation title": "\u7f16\u8f91\u5bf9\u8bdd\u6807\u9898",
  "Electron (Android Desktop)": "Electron\uff08Android \u684c\u9762\u7aef\uff09",
  "Electron (Desktop)": "Electron\uff08\u684c\u9762\u7aef\uff09",
  "Electron (Gemini App)": "Electron\uff08Gemini \u5e94\u7528\uff09",
  "Email": "\u7535\u5b50\u90ae\u7bb1",
  "Embedded web preview": "\u5185\u5d4c\u7f51\u9875\u9884\u89c8",
  "Embedding Limitations": "\u9875\u9762\u5d4c\u5165\u9650\u5236",
  "Emoji & Symbols": "\u8868\u60c5\u4e0e\u7279\u6b8a\u7b26\u53f7",
  "Empty directory": "\u7a7a\u76ee\u5f55",
  "Empty log": "\u6682\u65e0\u65e5\u5fd7",
  "Empty message": "\u7a7a\u6d88\u606f",
  "Empty table": "\u7a7a\u8868\u683c",
  "Enable": "\u542f\u7528",
  "Enable AI Credit Overages": "\u5f00\u542f\u70b9\u6570\u8d85\u989d\u6263\u8d39",
  "Enable AI credit overages": "\u542f\u7528 AI \u70b9\u6570\u8d85\u989d\u4f7f\u7528",
  "Enable Best-of-2": "\u542f\u7528\u4e8c\u8def\u62e9\u4f18 (Best-of-2)",
  "Enable Desktop Notifications": "\u542f\u7528\u684c\u9762\u7cfb\u7edf\u901a\u77e5",
  "Enable MCP Server": "\u542f\u7528 MCP \u670d\u52a1",
  "Enable Notifications": "\u542f\u7528\u901a\u77e5",
  "Enable Overages": "\u542f\u7528\u8d85\u989d\u4f7f\u7528",
  "Enable Recommended Skills": "\u542f\u7528\u63a8\u8350\u6280\u80fd",
  "Enable Remote Control": "\u542f\u7528\u8fdc\u7a0b\u63a7\u5236",
  "Enable Sandbox Mode": "\u542f\u7528\u6c99\u7bb1\u6a21\u5f0f",
  "Enable Telemetry": "\u542f\u7528\u9065\u6d4b\u6570\u636e\u6536\u96c6",
  "Enable Text Selection": "\u542f\u7528\u6587\u672c\u9009\u62e9",
  "Enable browser agent": "\u542f\u7528\u6d4f\u89c8\u5668\u667a\u80fd\u4f53",
  "Enable credits overage": "\u5f00\u542f\u70b9\u6570\u8d85\u989d\u6263\u8d39",
  "Enable fine-grained GitHub permissions and define the org, repository, and resource-level access the agent is allowed to use.": "\u542f\u7528\u7ec6\u7c92\u5ea6 GitHub \u6743\u9650\u63a7\u5236\uff0c\u914d\u7f6e\u5141\u8bb8\u667a\u80fd\u4f53\u8bbf\u95ee\u7684\u7ec4\u7ec7\u3001\u4ed3\u5e93\u53ca\u8d44\u6e90\u7ea7\u6743\u9650\u3002",
  "Enable macOS Permissions": "\u6388\u4e88 macOS \u7cfb\u7edf\u6743\u9650",
  "Enable notifications for agent": "\u542f\u7528\u667a\u80fd\u4f53\u7cfb\u7edf\u901a\u77e5",
  "Enable recommended skills": "\u542f\u7528\u63a8\u8350\u6280\u80fd",
  "Enable sandbox mode": "\u542f\u7528\u6c99\u7bb1\u6a21\u5f0f",
  "Enable sounds for agent": "\u542f\u7528\u667a\u80fd\u4f53\u63d0\u793a\u97f3",
  "Enable telemetry": "\u542f\u7528\u9065\u6d4b\u6570\u636e\u6536\u96c6",
  "Enable telemetry in Settings before changing per-conversation telemetry.": "\u8bf7\u5148\u5728\u5168\u5c40\u8bbe\u7f6e\u4e2d\u542f\u7528\u9065\u6d4b\uff0c\u518d\u4fee\u6539\u5355\u4e2a\u5bf9\u8bdd\u7684\u9065\u6d4b\u8bbe\u7f6e\u3002",
  "Enable terminal sandbox": "\u542f\u7528\u7ec8\u7aef\u6c99\u76d2",
  "Enable the plugin to sign in.": "\u8bf7\u5148\u542f\u7528\u63d2\u4ef6\u518d\u767b\u5f55\u3002",
  "Enable this plugin to manage its accounts.": "\u542f\u7528\u6b64\u63d2\u4ef6\u5373\u53ef\u7ba1\u7406\u5176\u5173\u8054\u8d26\u6237\u3002",
  "Enabled": "\u5df2\u542f\u7528",
  "Enabling...": "\u6b63\u5728\u542f\u7528...",
  "Enabling\u2026": "\u6b63\u5728\u542f\u7528\u2026",
  "Encountered an error while running the plugin.": "\u8fd0\u884c\u63d2\u4ef6\u65f6\u53d1\u751f\u9519\u8bef\u3002",
  "End": "\u7ed3\u675f",
  "End Live chat": "\u7ed3\u675f\u5b9e\u65f6\u8bed\u97f3\u5bf9\u8bdd",
  "End Voice mode": "\u9000\u51fa\u8bed\u97f3\u6a21\u5f0f",
  "Enlarged media": "\u653e\u5927\u5a92\u4f53",
  "Enter API Key": "\u8f93\u5165 API \u5bc6\u94a5",
  "Enter Fullscreen": "\u8fdb\u5165\u5168\u5c4f",
  "Enter Google Cloud Project Details": "\u8f93\u5165 Google Cloud \u9879\u76ee\u4fe1\u606f",
  "Enter [user@]host[:port], or pick a host from your SSH config.": "\u8f93\u5165 [user@]host[:port]\uff0c\u6216\u4ece\u60a8\u7684 SSH \u914d\u7f6e\u4e2d\u9009\u62e9\u4e3b\u673a\u3002",
  "Enter a prompt for the agent to run...": "\u8f93\u5165\u63d0\u793a\u8bcd\u4ee5\u8ba9\u667a\u80fd\u4f53\u6267\u884c\u4efb\u52a1...",
  "Enter a prompt for the agent to run\u2026": "\u8f93\u5165\u63d0\u793a\u8bcd\u4ee5\u8ba9\u667a\u80fd\u4f53\u6267\u884c\u4efb\u52a1\u2026",
  "Enter a side question after /btw": "\u5728 /btw \u540e\u8f93\u5165\u652f\u7ebf\u63d0\u95ee",
  "Enter always submits. This adds a second shortcut.": "Enter \u952e\u59cb\u7ec8\u76f4\u63a5\u53d1\u9001\u6d88\u606f\uff0c\u6b64\u5904\u53ef\u989d\u5916\u8bbe\u7f6e\u7b2c\u4e8c\u7ec4\u53d1\u9001\u5feb\u6377\u952e\u3002",
  "Enter an SSH host, for example": "\u8f93\u5165 SSH \u4e3b\u673a\u5730\u5740\uff0c\u4f8b\u5982",
  "Enter authorization code...": "\u8f93\u5165\u6388\u6743\u7801...",
  "Enter authorization code\u2026": "\u8f93\u5165\u6388\u6743\u7801\u2026",
  "Enter device name...": "\u8f93\u5165\u8bbe\u5907\u540d\u79f0...",
  "Enter device name\u2026": "\u8f93\u5165\u8bbe\u5907\u540d\u79f0\u2026",
  "Enter project name...": "\u8f93\u5165\u9879\u76ee\u540d\u79f0...",
  "Enter project name\u2026": "\u8f93\u5165\u9879\u76ee\u540d\u79f0\u2026",
  "Enter target...": "\u8f93\u5165\u76ee\u6807...",
  "Enter the configuration values this MCP server needs. Saving restarts the server with them.": "\u8f93\u5165\u6b64 MCP \u670d\u52a1\u6240\u9700\u7684\u914d\u7f6e\u53c2\u6570\uff0c\u4fdd\u5b58\u540e\u5c06\u4f7f\u7528\u65b0\u914d\u7f6e\u91cd\u542f\u8be5\u670d\u52a1\u3002",
  "Enter the required configuration values to install this MCP server.": "\u8bf7\u8f93\u5165\u5fc5\u586b\u7684\u914d\u7f6e\u53c2\u6570\u4ee5\u5b89\u88c5\u6b64 MCP \u670d\u52a1\u5668\u3002",
  "Enter to send": "\u6309 Enter \u53d1\u9001",
  "Enter tool name or server...": "\u8f93\u5165\u5de5\u5177\u540d\u79f0\u6216\u670d\u52a1\u540d...",
  "Enter tool name or server\u2026": "\u8f93\u5165\u5de5\u5177\u540d\u79f0\u6216\u670d\u52a1\u540d\u2026",
  "Enter value": "\u8f93\u5165\u503c",
  "Enter value (hidden after saving; multiline supported)": "\u8f93\u5165\u5bc6\u94a5\u503c\uff08\u4fdd\u5b58\u540e\u81ea\u52a8\u9690\u85cf\uff0c\u652f\u6301\u591a\u884c\uff09",
  "Enter your feedback here...": "\u8bf7\u5728\u6b64\u8f93\u5165\u60a8\u7684\u53cd\u9988...",
  "Entering your corp password in the web terminal triggers a Chrome Password Alert (Watchword) forced password reset, so this prompt was automatically cancelled.": "\u5728\u7f51\u9875\u7ec8\u7aef\u4e2d\u8f93\u5165\u4f01\u4e1a\u5bc6\u7801\u4f1a\u89e6\u53d1 Chrome \u5bc6\u7801\u5b89\u5168\u8b66\u62a5\u5e76\u5f3a\u5236\u91cd\u7f6e\u5bc6\u7801\uff0c\u56e0\u6b64\u5df2\u81ea\u52a8\u53d6\u6d88\u6b64\u6b21\u8f93\u5165\u3002",
  "Enterprise": "\u4f01\u4e1a\u7248",
  "Env var": "\u73af\u5883\u53d8\u91cf",
  "Env var (optional)": "\u73af\u5883\u53d8\u91cf\uff08\u53ef\u9009\uff09",
  "Environment": "\u73af\u5883",
  "Environment URL": "\u73af\u5883 URL",
  "Environment Variable": "\u73af\u5883\u53d8\u91cf",
  "Environment error": "\u73af\u5883\u5f02\u5e38",
  "Environment paused": "\u73af\u5883\u5df2\u6682\u505c",
  "Environment variables": "\u73af\u5883\u53d8\u91cf",
  "Environments": "\u8fd0\u884c\u73af\u5883",
  "Equality and list membership (e.g.": "\u76f8\u7b49\u5224\u65ad\u4e0e\u5217\u8868\u5305\u542b\uff08\u4f8b\u5982",
  "Equalize Split Panes": "\u5747\u5206\u5206\u680f\u7a97\u683c",
  "Error": "\u9519\u8bef",
  "Error Details:": "\u9519\u8bef\u8be6\u60c5\uff1a",
  "Error ID:": "\u9519\u8bef ID\uff1a",
  "Error Loading Models": "\u52a0\u8f7d\u6a21\u578b\u5931\u8d25",
  "Error during tool execution": "\u5de5\u5177\u6267\u884c\u671f\u95f4\u51fa\u9519",
  "Error editing file": "\u7f16\u8f91\u6587\u4ef6\u65f6\u51fa\u9519",
  "Error editing notebook": "\u7f16\u8f91 Notebook \u65f6\u51fa\u9519",
  "Error fetching MCP prompt": "\u83b7\u53d6 MCP \u63d0\u793a\u8bcd\u5931\u8d25",
  "Error loading Browser recording": "\u52a0\u8f7d\u6d4f\u89c8\u5668\u5f55\u5236\u5931\u8d25",
  "Error occurred during import.": "\u5bfc\u5165\u8fc7\u7a0b\u4e2d\u53d1\u751f\u9519\u8bef\u3002",
  "Error reading notebook": "\u8bfb\u53d6 Notebook \u65f6\u51fa\u9519",
  "Error rendering playback": "\u56de\u653e\u6e32\u67d3\u5931\u8d25",
  "Error viewing file": "\u67e5\u770b\u6587\u4ef6\u65f6\u51fa\u9519",
  "Error while analyzing directory": "\u5206\u6790\u76ee\u5f55\u65f6\u51fa\u9519",
  "Error while editing": "\u7f16\u8f91\u65f6\u51fa\u9519",
  "Error while editing notebook": "\u7f16\u8f91 Notebook \u65f6\u51fa\u9519",
  "Error while reading notebook": "\u8bfb\u53d6 Notebook \u65f6\u51fa\u9519",
  "Error while running MCP tool": "\u8fd0\u884c MCP \u5de5\u5177\u65f6\u51fa\u9519",
  "Error while running command": "\u8fd0\u884c\u547d\u4ee4\u65f6\u51fa\u9519",
  "Error while searching": "\u641c\u7d22\u65f6\u51fa\u9519",
  "Error while searching filesystem": "\u641c\u7d22\u6587\u4ef6\u7cfb\u7edf\u65f6\u51fa\u9519",
  "Error while searching the web": "\u7f51\u9875\u641c\u7d22\u65f6\u51fa\u9519",
  "Error while semantic searching": "\u8bed\u4e49\u641c\u7d22\u65f6\u51fa\u9519",
  "Error while viewing": "\u67e5\u770b\u65f6\u51fa\u9519",
  "Error:": "\u9519\u8bef\uff1a",
  "Error: Artifacts from remote conversations are not available here.": "\u9519\u8bef\uff1a\u6b64\u5904\u65e0\u6cd5\u67e5\u770b\u8fdc\u7a0b\u5bf9\u8bdd\u751f\u6210\u7684\u4ea7\u7269\u3002",
  "Error: No artifact URI provided in URL parameters.": "\u9519\u8bef\uff1aURL \u53c2\u6570\u4e2d\u672a\u63d0\u4f9b\u4ea7\u7269 URI\u3002",
  "Errored": "\u51fa\u9519",
  "Errors": "\u9519\u8bef",
  "Europe": "\u6b27\u6d32",
  "Event": "\u4e8b\u4ef6",
  "Event fired": "\u4e8b\u4ef6\u5df2\u89e6\u53d1",
  "Event type": "\u4e8b\u4ef6\u7c7b\u578b",
  "Event:": "\u4e8b\u4ef6\uff1a",
  "Events": "\u4e8b\u4ef6",
  "Events and stdout streams will appear here as they occur.": "\u4e8b\u4ef6\u4e0e\u6807\u51c6\u8f93\u51fa\u6d41\u5c06\u5728\u53d1\u751f\u65f6\u663e\u793a\u4e8e\u6b64\u3002",
  "Every command requires approval.": "\u6bcf\u6761\u547d\u4ee4\u8fd0\u884c\u524d\u5747\u9700\u7ecf\u60a8\u6279\u51c6\u3002",
  "Every day": "\u6bcf\u5929",
  "Every hour": "\u6bcf\u5c0f\u65f6",
  "Every week": "\u6bcf\u5468",
  "Every weekday": "\u6bcf\u4e2a\u5de5\u4f5c\u65e5",
  "Everything here is handled. Switch back to All to see the rest of your stream.": "\u5f53\u524d\u5f85\u529e\u5747\u5df2\u5904\u7406\u5b8c\u6bd5\uff0c\u5207\u6362\u56de\u201c\u5168\u90e8\u201d\u53ef\u67e5\u770b\u5176\u4f59\u52a8\u6001\u3002",
  "Excluded": "\u5df2\u6392\u9664",
  "Execute URLs": "\u8bbf\u95ee\u7f51\u9875 URL",
  "Executed": "\u5df2\u6267\u884c",
  "Executing": "\u6b63\u5728\u6267\u884c",
  "Executing command": "\u6b63\u5728\u6267\u884c\u547d\u4ee4",
  "Executing command...": "\u6b63\u5728\u6267\u884c\u547d\u4ee4...",
  "Executing command\u2026": "\u6b63\u5728\u6267\u884c\u547d\u4ee4\u2026",
  "Executing...": "\u6267\u884c\u4e2d...",
  "Executing\u2026": "\u6267\u884c\u4e2d\u2026",
  "Execution": "\u6267\u884c\u63a7\u5236",
  "Execution Identity": "\u6267\u884c\u8eab\u4efd",
  "Executor Model": "\u6267\u884c\u6a21\u578b",
  "Exit": "\u9000\u51fa",
  "Exit Fullscreen": "\u9000\u51fa\u5168\u5c4f",
  "Exit fullscreen (f)": "\u9000\u51fa\u5168\u5c4f (f)",
  "Exit inspect element mode (Esc)": "\u9000\u51fa\u68c0\u67e5\u5143\u7d20\u6a21\u5f0f (Esc)",
  "Expand": "\u5c55\u5f00",
  "Expand All": "\u5168\u90e8\u5c55\u5f00",
  "Expand All Folders": "\u5c55\u5f00\u5168\u90e8\u6587\u4ef6\u5939",
  "Expand Diffs": "\u5c55\u5f00\u5dee\u5f02\u5bf9\u6bd4",
  "Expand Questionnaire": "\u5c55\u5f00\u95ee\u5377",
  "Expand full view": "\u5c55\u5f00\u5b8c\u6574\u89c6\u56fe",
  "Expand message": "\u5c55\u5f00\u6d88\u606f",
  "Expand panel": "\u5c55\u5f00\u9762\u677f",
  "Expand questionnaire": "\u5c55\u5f00\u95ee\u5377",
  "Expand queued messages": "\u5c55\u5f00\u6392\u961f\u6d88\u606f",
  "Expand sidebar": "\u5c55\u5f00\u4fa7\u8fb9\u680f",
  "Expand subagents": "\u5c55\u5f00\u5b50\u667a\u80fd\u4f53",
  "Expected behavior": "\u671f\u671b\u7ed3\u679c",
  "Experimental": "\u5b9e\u9a8c\u6027",
  "Expired \u00b7 Action not taken": "\u5df2\u8fc7\u671f \u00b7 \u672a\u6267\u884c\u64cd\u4f5c",
  "Explore other marketplace customizations": "\u63a2\u7d22\u5e02\u573a\u4e2d\u7684\u66f4\u591a\u6269\u5c55\u5b9a\u5236",
  "Explore the new Antigravity": "\u7acb\u5373\u4f53\u9a8c\u5168\u65b0 Antigravity",
  "Explore the plugin marketplace": "\u63a2\u7d22\u63d2\u4ef6\u5e02\u573a",
  "Explore the proteins behind our 24-hour body clock.": "\u63a2\u7d22\u4eba\u4f53 24 \u5c0f\u65f6\u751f\u7269\u949f\u80cc\u540e\u7684\u86cb\u767d\u8d28\u3002",
  "Explore the synthesis of aspirin.": "\u63a2\u7d22\u963f\u53f8\u5339\u6797\u7684\u5408\u6210\u8def\u5f84\u3002",
  "Explored": "\u5df2\u63a2\u7d22",
  "Exploring": "\u6b63\u5728\u63a2\u7d22",
  "Export Artifact": "\u5bfc\u51fa\u4ea7\u7269",
  "Export Conversation": "\u5bfc\u51fa\u5bf9\u8bdd",
  "Export artifact": "\u5bfc\u51fa\u4ea7\u7269",
  "Export as PDF": "\u5bfc\u51fa\u4e3a PDF",
  "Extension": "IDE \u6269\u5c55",
  "Extension (Antigravity IDE)": "\u6269\u5c55\uff08Antigravity IDE\uff09",
  "Extension (Cider)": "\u6269\u5c55\uff08Cider\uff09",
  "Extension (Eclipse)": "\u6269\u5c55\uff08Eclipse\uff09",
  "Extension (VS Code)": "\u6269\u5c55\uff08VS Code\uff09",
  "Extension (Visual Studio)": "\u6269\u5c55\uff08Visual Studio\uff09",
  "External": "\u5916\u90e8\u7528\u6237",
  "External Browser": "\u5916\u90e8\u6d4f\u89c8\u5668",
  "External tools the agent can call via Model Context Protocol.": "\u667a\u80fd\u4f53\u53ef\u901a\u8fc7 Model Context Protocol (MCP) \u8c03\u7528\u7684\u5916\u90e8\u5de5\u5177\u3002",
  "Extra": "\u8d85\u9ad8",
  "Extra High": "\u8d85\u9ad8",
  "Extracted DOM elements": "\u5df2\u63d0\u53d6 DOM \u5143\u7d20",
  "Extracting DOM elements": "\u6b63\u5728\u63d0\u53d6 DOM \u5143\u7d20",
  "FORWARD": "\u524d\u8fdb",
  "FYI": "\u4ec5\u4f9b\u53c2\u8003",
  "Failed": "\u5931\u8d25",
  "Failed Tasks": "\u5df2\u5931\u8d25\u4efb\u52a1",
  "Failed to Amend": "\u4fee\u8865\u63d0\u4ea4\u5931\u8d25",
  "Failed to Commit": "\u63d0\u4ea4\u5931\u8d25",
  "Failed to Generate Commit Message": "\u751f\u6210\u63d0\u4ea4\u4fe1\u606f\u5931\u8d25",
  "Failed to Push": "\u63a8\u9001\u5931\u8d25",
  "Failed to add bundle.": "\u6dfb\u52a0\u5408\u96c6\u5931\u8d25\u3002",
  "Failed to add bundle. Please try again.": "\u6dfb\u52a0\u5408\u96c6\u5931\u8d25\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "Failed to add plugin.": "\u6dfb\u52a0\u63d2\u4ef6\u5931\u8d25\u3002",
  "Failed to add plugin. Please try again.": "\u6dfb\u52a0\u63d2\u4ef6\u5931\u8d25\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "Failed to clone project locally": "\u672c\u5730\u514b\u9686\u9879\u76ee\u5931\u8d25",
  "Failed to continue": "\u7ee7\u7eed\u64cd\u4f5c\u5931\u8d25",
  "Failed to create CitC clone workspace": "\u521b\u5efa CitC \u514b\u9686\u5de5\u4f5c\u533a\u5931\u8d25",
  "Failed to create automation.": "\u521b\u5efa\u81ea\u52a8\u5316\u4efb\u52a1\u5931\u8d25\u3002",
  "Failed to create remote project": "\u521b\u5efa\u8fdc\u7a0b\u9879\u76ee\u5931\u8d25",
  "Failed to create terminal": "\u521b\u5efa\u7ec8\u7aef\u5931\u8d25",
  "Failed to create worktree": "\u521b\u5efa Worktree \u5931\u8d25",
  "Failed to delete conversation": "\u5220\u9664\u5bf9\u8bdd\u5931\u8d25",
  "Failed to delete plugin.": "\u5220\u9664\u63d2\u4ef6\u5931\u8d25\u3002",
  "Failed to delete plugin. Please try again.": "\u5220\u9664\u63d2\u4ef6\u5931\u8d25\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "Failed to delete side question": "\u5220\u9664\u652f\u7ebf\u63d0\u95ee\u5931\u8d25",
  "Failed to delete skill.": "\u5220\u9664\u6280\u80fd\u5931\u8d25\u3002",
  "Failed to delete skill. Please try again.": "\u5220\u9664\u6280\u80fd\u5931\u8d25\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "Failed to download Firebase skill.": "\u4e0b\u8f7d Firebase \u6280\u80fd\u5931\u8d25\u3002",
  "Failed to edit": "\u7f16\u8f91\u5931\u8d25",
  "Failed to execute": "\u6267\u884c\u5931\u8d25",
  "Failed to export artifact": "\u5bfc\u51fa\u4ea7\u7269\u5931\u8d25",
  "Failed to fetch diffs": "\u83b7\u53d6\u5dee\u5f02\u5bf9\u6bd4\u5931\u8d25",
  "Failed to fork conversation": "\u5206\u652f\u5bf9\u8bdd\u5931\u8d25",
  "Failed to get all annotations": "\u83b7\u53d6\u5168\u90e8\u6279\u6ce8\u5931\u8d25",
  "Failed to get annotations": "\u83b7\u53d6\u6279\u6ce8\u5931\u8d25",
  "Failed to inspect license for this project": "\u68c0\u67e5\u6b64\u9879\u76ee\u8bb8\u53ef\u8bc1\u5931\u8d25",
  "Failed to load comments": "\u52a0\u8f7d\u8bc4\u8bba\u5931\u8d25",
  "Failed to load diff contents.": "\u65e0\u6cd5\u52a0\u8f7d\u5dee\u5f02\u5185\u5bb9\u3002",
  "Failed to load diff.": "\u52a0\u8f7d\u5dee\u5f02\u5931\u8d25\u3002",
  "Failed to load image": "\u52a0\u8f7d\u56fe\u7247\u5931\u8d25",
  "Failed to load media": "\u52a0\u8f7d\u5a92\u4f53\u5931\u8d25",
  "Failed to load plugins": "\u52a0\u8f7d\u63d2\u4ef6\u5931\u8d25",
  "Failed to load plugins. Please try again.": "\u52a0\u8f7d\u63d2\u4ef6\u5931\u8d25\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "Failed to load resources": "\u52a0\u8f7d\u8d44\u6e90\u5931\u8d25",
  "Failed to load shared conversation": "\u52a0\u8f7d\u5206\u4eab\u5bf9\u8bdd\u5931\u8d25",
  "Failed to load some diffs": "\u90e8\u5206\u5dee\u5f02\u52a0\u8f7d\u5931\u8d25",
  "Failed to load your customizations. Please try again.": "\u52a0\u8f7d\u81ea\u5b9a\u4e49\u914d\u7f6e\u5931\u8d25\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "Failed to open MCP config file": "\u6253\u5f00 MCP \u914d\u7f6e\u6587\u4ef6\u5931\u8d25",
  "Failed to parse settings. Fix and restart.": "\u8bbe\u7f6e\u89e3\u6790\u5931\u8d25\uff0c\u8bf7\u4fee\u590d\u914d\u7f6e\u6587\u4ef6\u5e76\u91cd\u542f\u3002",
  "Failed to proceed": "\u65e0\u6cd5\u7ee7\u7eed\u6267\u884c",
  "Failed to read": "\u8bfb\u53d6\u5931\u8d25",
  "Failed to read file": "\u8bfb\u53d6\u6587\u4ef6\u5931\u8d25",
  "Failed to read file content": "\u8bfb\u53d6\u6587\u4ef6\u5185\u5bb9\u5931\u8d25",
  "Failed to refresh credentials": "\u5237\u65b0\u51ed\u636e\u5931\u8d25",
  "Failed to rename conversation": "\u91cd\u547d\u540d\u5bf9\u8bdd\u5931\u8d25",
  "Failed to render diagram": "\u56fe\u8868\u6e32\u67d3\u5931\u8d25",
  "Failed to render math": "\u516c\u5f0f\u6e32\u67d3\u5931\u8d25",
  "Failed to revert conversation": "\u56de\u9000\u5bf9\u8bdd\u5931\u8d25",
  "Failed to save token to ~/.env": "\u4fdd\u5b58\u4ee4\u724c\u81f3 ~/.env \u5931\u8d25",
  "Failed to send queued message": "\u53d1\u9001\u6392\u961f\u6d88\u606f\u5931\u8d25",
  "Failed to send side question": "\u53d1\u9001\u652f\u7ebf\u63d0\u95ee\u5931\u8d25",
  "Failed to start Best of N mode": "\u542f\u52a8\u591a\u8def\u62e9\u4f18\u6a21\u5f0f\u5931\u8d25",
  "Failed to start conversation": "\u542f\u52a8\u5bf9\u8bdd\u5931\u8d25",
  "Failed to start side question": "\u53d1\u8d77\u652f\u7ebf\u63d0\u95ee\u5931\u8d25",
  "Failed to stop agent": "\u505c\u6b62\u667a\u80fd\u4f53\u5931\u8d25",
  "Failed to stop agent browser": "\u505c\u6b62\u6d4f\u89c8\u5668\u667a\u80fd\u4f53\u5931\u8d25",
  "Failed to stop conversation": "\u505c\u6b62\u5bf9\u8bdd\u5931\u8d25",
  "Failed to toggle plugin. Please try again.": "\u5207\u6362\u63d2\u4ef6\u72b6\u6001\u5931\u8d25\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "Failed to unarchive local project": "\u53d6\u6d88\u5f52\u6863\u672c\u5730\u9879\u76ee\u5931\u8d25",
  "Failed to upload HTML artifact to Drive": "\u4e0a\u4f20 HTML \u4ea7\u7269\u81f3 Google Drive \u5931\u8d25",
  "Failed to validate the saved GitHub token.": "\u5df2\u4fdd\u5b58\u7684 GitHub \u4ee4\u724c\u9a8c\u8bc1\u5931\u8d25\u3002",
  "Fallback Summary Used": "\u5df2\u4f7f\u7528\u964d\u7ea7\u6458\u8981",
  "Feature Environment Override": "\u7279\u6027\u5f00\u5173\u73af\u5883\u8986\u76d6",
  "Feature Request": "\u529f\u80fd\u9700\u6c42",
  "Featured": "\u7cbe\u9009\u63a8\u8350",
  "Feedback": "\u610f\u89c1\u53cd\u9988",
  "Feedback Type": "\u53cd\u9988\u7c7b\u578b",
  "Feeds": "\u52a8\u6001\u6e90",
  "Fetched network request": "\u5df2\u83b7\u53d6\u7f51\u7edc\u8bf7\u6c42",
  "Fetched network request for page.": "\u5df2\u83b7\u53d6\u9875\u9762\u7f51\u7edc\u8bf7\u6c42\u3002",
  "Fetched network requests": "\u5df2\u83b7\u53d6\u591a\u4e2a\u7f51\u7edc\u8bf7\u6c42",
  "Fetched network requests for page.": "\u5df2\u83b7\u53d6\u9875\u9762\u7f51\u7edc\u8bf7\u6c42\u5217\u8868\u3002",
  "Fetching network request": "\u6b63\u5728\u83b7\u53d6\u7f51\u7edc\u8bf7\u6c42",
  "Fetching network requests": "\u6b63\u5728\u83b7\u53d6\u7f51\u7edc\u8bf7\u6c42\u5217\u8868",
  "Fields": "\u5b57\u6bb5",
  "Fig share": "Fig \u5171\u4eab\u76ee\u5f55",
  "File": "\u6587\u4ef6",
  "File Access Policy": "\u6587\u4ef6\u8bbf\u95ee\u7b56\u7565",
  "File Access Rules": "\u6587\u4ef6\u8bbf\u95ee\u89c4\u5219",
  "File Changes": "\u6587\u4ef6\u53d8\u66f4",
  "File Comments": "\u6587\u4ef6\u8bc4\u8bba",
  "File Diff Comments": "\u6587\u4ef6\u5dee\u5f02\u8bc4\u8bba",
  "File Explorer": "\u6587\u4ef6\u6d4f\u89c8\u5668",
  "File Permissions": "\u6587\u4ef6\u6743\u9650",
  "File Picker": "\u6587\u4ef6\u9009\u62e9\u5668",
  "File Reads": "\u6587\u4ef6\u8bfb\u53d6",
  "File Tree Component is not loaded.": "\u6587\u4ef6\u6811\u7ec4\u4ef6\u672a\u52a0\u8f7d\u3002",
  "File Viewer": "\u6587\u4ef6\u67e5\u770b\u5668",
  "File Writes": "\u6587\u4ef6\u5199\u5165",
  "File access rules": "\u6587\u4ef6\u8bbf\u95ee\u89c4\u5219",
  "File attachment": "\u6587\u4ef6\u9644\u4ef6",
  "File exceeds 512 KB table preview limit.": "\u6587\u4ef6\u5927\u5c0f\u8d85\u8fc7 512 KB \u8868\u683c\u9884\u89c8\u4e0a\u9650\u3002",
  "File exceeds the 200MB display limit, so it can't be opened or downloaded here.": "\u6587\u4ef6\u5927\u5c0f\u8d85\u8fc7 200 MB \u663e\u793a\u4e0a\u9650\uff0c\u65e0\u6cd5\u5728\u6b64\u5904\u6253\u5f00\u6216\u4e0b\u8f7d\u3002",
  "File explorer": "\u6587\u4ef6\u6d4f\u89c8\u5668",
  "File not found": "\u672a\u627e\u5230\u6587\u4ef6",
  "File path breadcrumbs": "\u6587\u4ef6\u8def\u5f84\u5bfc\u822a\u680f",
  "File reads": "\u8bfb\u53d6\u6587\u4ef6",
  "File writes": "\u5199\u5165\u6587\u4ef6",
  "Files": "\u6587\u4ef6",
  "Files Changed": "\u5df2\u4fee\u6539\u6587\u4ef6",
  "Files and resources in cloud workspaces": "\u4e91\u7aef\u5de5\u4f5c\u533a\u4e2d\u7684\u6587\u4ef6\u4e0e\u8d44\u6e90",
  "Files modified by the agent in this conversation": "\u672c\u6b21\u5bf9\u8bdd\u4e2d\u667a\u80fd\u4f53\u4fee\u6539\u7684\u6587\u4ef6",
  "Files to edit:": "\u5f85\u7f16\u8f91\u6587\u4ef6\uff1a",
  "Files, folders, and repositories you connect are accessible to your agent in this project, including during background or scheduled runs.": "\u60a8\u5173\u8054\u7684\u6587\u4ef6\u3001\u6587\u4ef6\u5939\u548c\u4ee3\u7801\u4ed3\u5e93\u5c06\u5728\u672c\u9879\u76ee\u4e2d\u5bf9\u667a\u80fd\u4f53\u5f00\u653e\u8bbf\u95ee\uff08\u5305\u542b\u540e\u53f0\u8fd0\u884c\u53ca\u5b9a\u65f6\u4efb\u52a1\uff09\u3002",
  "Fill": "\u94fa\u6ee1",
  "Filter": "\u7b5b\u9009",
  "Filter agents": "\u7b5b\u9009\u667a\u80fd\u4f53",
  "Filter agents...": "\u7b5b\u9009\u667a\u80fd\u4f53...",
  "Filter agents\u2026": "\u7b5b\u9009\u667a\u80fd\u4f53\u2026",
  "Filter by date": "\u6309\u65e5\u671f\u7b5b\u9009",
  "Filter by project": "\u6309\u9879\u76ee\u7b5b\u9009",
  "Filter feed": "\u7b5b\u9009\u52a8\u6001",
  "Filter files": "\u7b5b\u9009\u6587\u4ef6",
  "Filter files...": "\u7b5b\u9009\u6587\u4ef6...",
  "Filter files\u2026": "\u7b5b\u9009\u6587\u4ef6\u2026",
  "Filter plugins": "\u7b5b\u9009\u63d2\u4ef6",
  "Filter resources...": "\u7b5b\u9009\u8d44\u6e90...",
  "Filter resources\u2026": "\u7b5b\u9009\u8d44\u6e90\u2026",
  "Filter rows": "\u7b5b\u9009\u884c",
  "Filter rows...": "\u7b5b\u9009\u884c...",
  "Filter rows\u2026": "\u7b5b\u9009\u884c\u2026",
  "Filters": "\u7b5b\u9009\u6761\u4ef6",
  "Finalizing transcription...": "\u6b63\u5728\u5b8c\u6210\u8bed\u97f3\u8f6c\u5199...",
  "Finalizing transcription\u2026": "\u6b63\u5728\u5b8c\u6210\u8bed\u97f3\u8f6c\u5199\u2026",
  "Finalizing...": "\u6b63\u5728\u5b8c\u6210\u6536\u5c3e...",
  "Find": "\u67e5\u627e",
  "Find References": "\u67e5\u627e\u5f15\u7528",
  "Find in Conversation": "\u5728\u5bf9\u8bdd\u4e2d\u67e5\u627e",
  "Find in Pane": "\u5728\u7a97\u683c\u4e2d\u67e5\u627e",
  "Find plugins - bundles of skills, agents, MCP servers, UI extensions and more, and install them in one click.": "\u67e5\u627e\u63d2\u4ef6\uff08\u96c6\u6210\u6280\u80fd\u3001\u5b50\u667a\u80fd\u4f53\u3001MCP \u670d\u52a1\u3001UI \u6269\u5c55\u7b49\uff09\uff0c\u5e76\u652f\u6301\u4e00\u952e\u5b89\u88c5\u3002",
  "Find skills, agents, and more in the Marketplace.": "\u5728\u63d2\u4ef6\u5e02\u573a\u4e2d\u53d1\u73b0\u66f4\u591a\u6280\u80fd\u3001\u667a\u80fd\u4f53\u53ca\u6269\u5c55\u3002",
  "Finish": "\u5b8c\u6210",
  "Finish signing in in your browser.": "\u8bf7\u5728\u60a8\u7684\u6d4f\u89c8\u5668\u4e2d\u5b8c\u6210\u767b\u5f55\u3002",
  "Finish signing in to": "\u5b8c\u6210\u767b\u5f55\u5230",
  "Fires after a tool step completes.": "\u5728\u5de5\u5177\u6b65\u9aa4\u5b8c\u6210\u540e\u89e6\u53d1\u3002",
  "Fires after tool calls finish.": "\u5728\u5de5\u5177\u8c03\u7528\u7ed3\u675f\u540e\u89e6\u53d1\u3002",
  "Fires before a tool step executes.": "\u5728\u5de5\u5177\u6b65\u9aa4\u6267\u884c\u524d\u89e6\u53d1\u3002",
  "Fires before the model is called.": "\u5728\u8c03\u7528\u6a21\u578b\u524d\u89e6\u53d1\u3002",
  "Fires when the execution loop terminates.": "\u5728\u6267\u884c\u5faa\u73af\u7ec8\u6b62\u65f6\u89e6\u53d1\u3002",
  "Fit": "\u9002\u5e94",
  "Fit Mode": "\u7f29\u653e\u9002\u5e94\u6a21\u5f0f",
  "Fit to Page": "\u9002\u5e94\u6574\u9875",
  "Fit to Width": "\u9002\u5e94\u9875\u5bbd",
  "Five Hour Limit Remaining": "5\u5c0f\u65f6\u5269\u4f59\u989d\u5ea6",
  "Fix": "\u4fee\u590d",
  "Fix with Agent": "\u4f7f\u7528\u667a\u80fd\u4f53\u4fee\u590d",
  "Flags come from Mendel experiments and from the host app. Overrides are local to this browser and change how every feature gated on the flag resolves. Some features are only read at startup \u2014 reload the window if a change does not take effect.": "\u529f\u80fd\u5f00\u5173\u6765\u81ea Mendel \u5b9e\u9a8c\u914d\u7f6e\u548c\u5bbf\u4e3b\u5e94\u7528\u3002\u672c\u5730\u8986\u76d6\u4ec5\u5bf9\u5f53\u524d\u6d4f\u89c8\u5668\u751f\u6548\uff0c\u4f1a\u6539\u53d8\u6240\u6709\u53d7\u8be5\u5f00\u5173\u63a7\u5236\u7684\u529f\u80fd\u903b\u8f91\u3002\u90e8\u5206\u529f\u80fd\u4ec5\u5728\u542f\u52a8\u65f6\u8bfb\u53d6\u2014\u2014\u82e5\u4fee\u6539\u672a\u7acb\u5373\u751f\u6548\uff0c\u8bf7\u91cd\u8f7d\u7a97\u53e3\u3002",
  "Focus Input": "\u805a\u7126\u8f93\u5165\u6846",
  "Focus this tile": "\u805a\u7126\u6b64\u7a97\u683c",
  "Fold code block": "\u6298\u53e0\u4ee3\u7801\u5757",
  "Folder": "\u6587\u4ef6\u5939",
  "Folder doesn't exist": "\u6587\u4ef6\u5939\u4e0d\u5b58\u5728",
  "Folder is on the Windows filesystem": "\u8be5\u6587\u4ef6\u5939\u4f4d\u4e8e Windows \u6587\u4ef6\u7cfb\u7edf\u4e2d",
  "Folder where files downloaded in the built-in browser are saved.": "\u5185\u7f6e\u6d4f\u89c8\u5668\u4e0b\u8f7d\u6587\u4ef6\u7684\u9ed8\u8ba4\u4fdd\u5b58\u76ee\u5f55\u3002",
  "Folders": "\u6587\u4ef6\u5939",
  "Folders these agents can access.": "\u667a\u80fd\u4f53\u53ef\u8bbf\u95ee\u7684\u6587\u4ef6\u5939\u8303\u56f4\u3002",
  "Follow System": "\u8ddf\u968f\u7cfb\u7edf",
  "Follow System Theme": "\u8ddf\u968f\u7cfb\u7edf\u4e3b\u9898",
  "Font": "\u5b57\u4f53",
  "Font Family": "\u754c\u9762\u5b57\u4f53",
  "Font Size": "\u5b57\u53f7\u5927\u5c0f",
  "Font size": "\u5b57\u53f7",
  "For Antigravity Business consumption options, see": "\u6709\u5173 Antigravity Business \u7684\u6d88\u8017\u9009\u9879\uff0c\u8bf7\u53c2\u9605",
  "For Turn": "\u672c\u8f6e\u6b21",
  "For any feedback that does not fit into the above categories.": "\u9002\u7528\u4e8e\u4e0d\u5c5e\u4e8e\u4ee5\u4e0a\u4efb\u4f55\u5206\u7c7b\u7684\u53cd\u9988\u3002",
  "For corp passwords (such as": "\u82e5\u9700\u8f93\u5165\u4f01\u4e1a\u5185\u90e8\u5bc6\u7801\uff08\u5982",
  "For example: Morning bug summary": "\u4f8b\u5982\uff1a\u6bcf\u65e5\u65e9\u95f4 Bug \u6c47\u603b",
  "For example: every morning, summarize new bugs assigned to me and anything that changed overnight.": "\u4f8b\u5982\uff1a\u6bcf\u5929\u65e9\u4e0a\u603b\u7ed3\u65b0\u5206\u914d\u7ed9\u6211\u7684 Bug \u4ee5\u53ca\u6628\u591c\u53d1\u751f\u7684\u6240\u6709\u53d8\u66f4\u3002",
  "For speed and efficiency in execution tasks": "\u5728\u6267\u884c\u4efb\u52a1\u4e2d\u517c\u987e\u901f\u5ea6\u4e0e\u6548\u7387",
  "For speed and efficiency in execution tasks.": "\u5728\u6267\u884c\u4efb\u52a1\u4e2d\u517c\u987e\u901f\u5ea6\u4e0e\u6548\u7387\u3002",
  "Force Reload": "\u5f3a\u5236\u91cd\u65b0\u52a0\u8f7d",
  "Foreground": "\u524d\u666f\u8272",
  "Fork": "\u5206\u652f\u5bf9\u8bdd (Fork)",
  "Fork Conversation": "\u5206\u652f\u5bf9\u8bdd",
  "Fork Environment Notice": "\u5206\u53c9\u73af\u5883\u63d0\u793a",
  "Fork conversation in this folder": "\u5728\u5f53\u524d\u6587\u4ef6\u5939\u5206\u652f\u65b0\u5bf9\u8bdd",
  "Fork in Current Folder": "\u5728\u5f53\u524d\u6587\u4ef6\u5939\u4e2d\u5206\u652f",
  "Fork in Current Workspace": "\u5728\u5f53\u524d\u5de5\u4f5c\u533a\u521b\u5efa\u5206\u652f\u5bf9\u8bdd",
  "Fork in New Git Worktree": "\u5728\u65b0\u7684 Git Worktree \u4e2d\u5206\u652f",
  "Fork in New Workspace": "\u5728\u65b0\u5efa\u5de5\u4f5c\u533a\u4e2d\u5206\u652f",
  "Fork in Shared Workspace": "\u5728\u5171\u4eab\u5de5\u4f5c\u533a\u521b\u5efa\u5206\u652f\u5bf9\u8bdd",
  "Fork warning": "\u5206\u652f\u63d0\u793a",
  "Forked conversation": "\u5df2\u5206\u652f\u5bf9\u8bdd",
  "Forked from": "\u5206\u652f\u81ea",
  "Forward": "\u524d\u8fdb",
  "Forward 5s (\u2192)": "\u524d\u8fdb 5 \u79d2 (\u2192)",
  "Found references to": "\u5df2\u627e\u5230\u5f15\u7528\uff1a",
  "Frequency Penalty": "\u9891\u7387\u60e9\u7f5a",
  "From": "\u6765\u81ea",
  "From a plugin": "\u6765\u81ea\u63d2\u4ef6",
  "Full Access": "\u5b8c\u5168\u8bbf\u95ee",
  "Full Error": "\u5b8c\u6574\u9519\u8bef\u4fe1\u606f",
  "Full Logs": "\u5b8c\u6574\u65e5\u5fd7",
  "Full Machine": "\u6574\u673a\u6388\u6743",
  "Full View": "\u5b8c\u6574\u89c6\u56fe",
  "Full interface for coding, developer tools, and managing agents.": "\u5305\u542b\u7f16\u7801\u3001\u5f00\u53d1\u8005\u5de5\u5177\u548c\u667a\u80fd\u4f53\u7ba1\u7406\u7684\u5b8c\u6574\u754c\u9762\u3002",
  "Full output written to": "\u5b8c\u6574\u8f93\u51fa\u5df2\u5199\u5165\u81f3",
  "Full screen": "\u5168\u5c4f",
  "Fullscreen": "\u5168\u5c4f",
  "Fullscreen (f)": "\u5168\u5c4f (f)",
  "Gemini 3.5 Flash will be taken down soon": "Gemini 3.5 Flash \u5373\u5c06\u4e0b\u7ebf",
  "Gemini Models": "Gemini \u7cfb\u5217\u6a21\u578b",
  "General": "\u5e38\u89c4",
  "General Feedback": "\u5e38\u89c4\u53cd\u9988",
  "Generated image": "\u5df2\u751f\u6210\u56fe\u7247",
  "Generated image preview": "\u751f\u6210\u7684\u56fe\u7247\u9884\u89c8",
  "Generated media": "\u751f\u6210\u7684\u5a92\u4f53\u6587\u4ef6",
  "Generating commit message...": "\u6b63\u5728\u751f\u6210\u63d0\u4ea4\u4fe1\u606f...",
  "Generation Steps (": "\u751f\u6210\u6b65\u9aa4 (",
  "Generations": "\u751f\u6210\u8bb0\u5f55",
  "Get API key": "\u83b7\u53d6 API \u5bc6\u94a5",
  "Get Anything Done with": "\u501f\u52a9\u667a\u80fd\u9ad8\u6548\u5b8c\u6210\u4e00\u5207\uff1a",
  "Get More AI Credits": "\u83b7\u53d6\u66f4\u591a AI \u70b9\u6570",
  "Get Started": "\u5f00\u59cb\u4f7f\u7528",
  "Get notified when the agent needs your attention or completes a task.": "\u5f53\u667a\u80fd\u4f53\u9700\u8981\u60a8\u786e\u8ba4\u6216\u5b8c\u6210\u4efb\u52a1\u65f6\u63a5\u6536\u7cfb\u7edf\u901a\u77e5\u3002",
  "Get started": "\u5feb\u901f\u5f00\u59cb",
  "Get started with Remote Control": "\u5f00\u59cb\u4f7f\u7528\u8fdc\u7a0b\u63a7\u5236",
  "Getting scripts...": "\u6b63\u5728\u83b7\u53d6\u811a\u672c...",
  "Getting scripts\u2026": "\u6b63\u5728\u83b7\u53d6\u811a\u672c\u2026",
  "Getting started with Google Antigravity": "Google Antigravity \u5165\u95e8\u6307\u5357",
  "Git commit": "Git \u63d0\u4ea4",
  "Git-on-Borg repository used when creating a new Cog workspace from your initial prompt (e.g., chromium/chromium/src or android/platform/superproject).": "\u6839\u636e\u9996\u6761\u63d0\u793a\u8bcd\u521b\u5efa\u65b0 Cog \u5de5\u4f5c\u533a\u65f6\u6240\u4f7f\u7528\u7684 Git-on-Borg \u4ed3\u5e93\uff08\u4f8b\u5982 chromium/chromium/src \u6216 android/platform/superproject\uff09\u3002",
  "GitHub Permissions": "GitHub \u6743\u9650",
  "GitHub Personal Access Token": "GitHub \u4e2a\u4eba\u8bbf\u95ee\u4ee4\u724c",
  "GitHub Policies": "GitHub \u5b89\u5168\u7b56\u7565",
  "GitHub Repositories": "GitHub \u4ed3\u5e93",
  "GitHub rejected GH_TOKEN. Update or unset it, then restart the app.": "GitHub \u62d2\u7edd\u4e86 GH_TOKEN\u3002\u8bf7\u66f4\u65b0\u6216\u53d6\u6d88\u8be5\u73af\u5883\u53d8\u91cf\uff0c\u7136\u540e\u91cd\u542f\u5e94\u7528\u3002",
  "GitHub: not signed in": "GitHub\uff1a\u672a\u767b\u5f55",
  "Give Feedback": "\u63d0\u4ea4\u53cd\u9988",
  "Global": "\u5168\u5c40",
  "Global (all projects)": "\u5168\u5c40\uff08\u6240\u6709\u9879\u76ee\uff09",
  "Global Permissions": "\u5168\u5c40\u6743\u9650",
  "Go Back": "\u540e\u9000",
  "Go Forward": "\u524d\u8fdb",
  "Go to": "\u524d\u5f80",
  "Go to Accounts": "\u524d\u5f80\u8d26\u6237\u8bbe\u7f6e",
  "Go to General settings": "\u524d\u5f80\u5e38\u89c4\u8bbe\u7f6e",
  "Go to Home": "\u8fd4\u56de\u4e3b\u9875",
  "Go to the machine you are controlling and quit Antigravity. It installs pending updates the next time it starts.": "\u8bf7\u524d\u5f80\u60a8\u6b63\u5728\u8fdc\u7a0b\u63a7\u5236\u7684\u8ba1\u7b97\u673a\u5e76\u9000\u51fa Antigravity\uff0c\u4e0b\u6b21\u542f\u52a8\u65f6\u5c06\u81ea\u52a8\u5b89\u88c5\u5f85\u5904\u7406\u66f4\u65b0\u3002",
  "Goal": "\u76ee\u6807",
  "Goals": "\u76ee\u6807",
  "Going back": "\u6b63\u5728\u8fd4\u56de",
  "Going forward": "\u6b63\u5728\u524d\u8fdb",
  "Good Response": "\u6ee1\u610f\u8be5\u56de\u590d",
  "Good response": "\u6ee1\u610f\u8be5\u56de\u590d",
  "Good to see you. What's next?": "\u5f88\u9ad8\u5174\u89c1\u5230\u60a8\uff0c\u63a5\u4e0b\u6765\u51c6\u5907\u505a\u4ec0\u4e48\uff1f",
  "Google (internal)": "Google\uff08\u5185\u90e8\u7248\uff09",
  "Google Antigravity - Experience liftoff": "Google Antigravity - \u4f53\u9a8c\u975e\u51e1\u6548\u7387",
  "Google Antigravity Terms of Service": "Google Antigravity \u670d\u52a1\u6761\u6b3e",
  "Google Cloud Project ID": "Google Cloud \u9879\u76ee ID",
  "Google One referral": "Google One \u63a8\u8350",
  "Google Privacy Policy": "Google \u9690\u79c1\u6743\u653f\u7b56",
  "Google does not control the availability or functionality of third party developer tools. Your data from third party developer tools connected to your Antigravity instance may be shared with Google. Google will protect any such data in accordance with the Google Privacy Policy, found here:": "Google \u65e0\u6cd5\u63a7\u5236\u7b2c\u4e09\u65b9\u5f00\u53d1\u8005\u5de5\u5177\u7684\u53ef\u7528\u6027\u6216\u529f\u80fd\u3002\u8fde\u63a5\u5230\u60a8 Antigravity \u5b9e\u4f8b\u7684\u7b2c\u4e09\u65b9\u5f00\u53d1\u8005\u5de5\u5177\u4e2d\u7684\u6570\u636e\u53ef\u80fd\u4f1a\u4e0e Google \u5171\u4eab\u3002Google \u5c06\u6309\u7167\u6b64\u5904\u7684\u300aGoogle \u9690\u79c1\u6743\u653f\u7b56\u300b\u4fdd\u62a4\u6b64\u7c7b\u6570\u636e\uff1a",
  "Google3 Configuration": "Google3 \u914d\u7f6e",
  "Google3 projects are being deprecated. Select a CitC workspace instead.": "Google3 \u9879\u76ee\u5373\u5c06\u5f03\u7528\uff0c\u8bf7\u6539\u7528 CitC \u5de5\u4f5c\u533a\u3002",
  "Google3 projects are deprecated": "Google3 \u9879\u76ee\u5df2\u5f03\u7528",
  "Got it": "\u77e5\u9053\u4e86",
  "Grand Total": "\u603b\u8ba1",
  "Grant administrator access for": "\u6388\u4e88\u7ba1\u7406\u5458\u6743\u9650\u7ed9\uff1a",
  "Grant create, update, or delete access to specific branches.": "\u6388\u4e88\u5bf9\u6307\u5b9a\u5206\u652f\u7684\u521b\u5efa\u3001\u66f4\u65b0\u6216\u5220\u9664\u6743\u9650\u3002",
  "Grant read access to workflow runs and allow dispatching workflows on specific files and refs.": "\u6388\u4e88\u5de5\u4f5c\u6d41\u8fd0\u884c\u8bb0\u5f55\u8bfb\u53d6\u6743\u9650\uff0c\u5e76\u5141\u8bb8\u5728\u6307\u5b9a\u6587\u4ef6\u548c\u5206\u652f\u5f15\u7528\u4e0a\u89e6\u53d1\u5de5\u4f5c\u6d41\u3002",
  "Grant repository access": "\u6388\u4e88\u4ed3\u5e93\u8bbf\u95ee\u6743\u9650",
  "Grant the selected actions on the listed branch names \u2014 a comma-separated list like main, dev, prod (glob patterns like fix-* allowed), or * for all.": "\u9488\u5bf9\u6240\u5217\u5206\u652f\u540d\u79f0\u6388\u4e88\u6240\u9009\u64cd\u4f5c\u6743\u9650\u2014\u2014\u4ee5\u9017\u53f7\u5206\u9694\uff08\u5982 main, dev, prod\uff0c\u652f\u6301 fix-* \u7b49\u901a\u914d\u7b26\uff09\uff0c\u6216\u586b * \u4ee3\u8868\u5168\u90e8\u5206\u652f\u3002",
  "Grant the selected actions on the listed issue numbers \u2014 a comma-separated list like 1, 2, 3, or * for all.": "\u9488\u5bf9\u6240\u5217\u8bae\u9898 (Issue) \u7f16\u53f7\u6388\u4e88\u6240\u9009\u64cd\u4f5c\u6743\u9650\u2014\u2014\u4ee5\u9017\u53f7\u5206\u9694\uff08\u5982 1, 2, 3\uff09\uff0c\u6216\u586b * \u4ee3\u8868\u5168\u90e8\u3002",
  "Grant the selected actions on the listed pull request numbers \u2014 a comma-separated list like 1, 2, 3, or * for all.": "\u9488\u5bf9\u6240\u5217\u62c9\u53d6\u8bf7\u6c42 (PR) \u7f16\u53f7\u6388\u4e88\u6240\u9009\u64cd\u4f5c\u6743\u9650\u2014\u2014\u4ee5\u9017\u53f7\u5206\u9694\uff08\u5982 1, 2, 3\uff09\uff0c\u6216\u586b * \u4ee3\u8868\u5168\u90e8\u3002",
  "Green": "\u7eff\u8272",
  "Group Actions": "\u5206\u7ec4\u64cd\u4f5c",
  "Group By": "\u5206\u7ec4\u65b9\u5f0f",
  "Group Chat": "\u7fa4\u804a",
  "Group name": "\u5206\u7ec4\u540d\u79f0",
  "HTML viewer": "HTML \u67e5\u770b\u5668",
  "HUMAN": "\u4eba\u7c7b",
  "Hand off a feature and come back to working code.": "\u4ea4\u529e\u4e00\u4e2a\u529f\u80fd\u9700\u6c42\uff0c\u56de\u6765\u65f6\u5373\u53ef\u6536\u83b7\u53ef\u8fd0\u884c\u7684\u5b8c\u6574\u4ee3\u7801\u3002",
  "Handler #": "\u5904\u7406\u5668 #",
  "Having trouble signing in?": "\u767b\u5f55\u9047\u5230\u95ee\u9898\uff1f",
  "Header name": "\u8bf7\u6c42\u5934\u540d\u79f0",
  "Header prefix (optional)": "\u8bf7\u6c42\u5934\u524d\u7f00\uff08\u53ef\u9009\uff09",
  "Help": "\u5e2e\u52a9",
  "Help us improve": "\u5e2e\u52a9\u6211\u4eec\u6539\u8fdb",
  "Help:": "\u5e2e\u52a9\uff1a",
  "Helpers": "\u8f85\u52a9\u52a9\u624b",
  "Here's how you and your agents work together": "\u4e86\u89e3\u60a8\u4e0e\u667a\u80fd\u4f53\u5982\u4f55\u9ad8\u6548\u534f\u4f5c",
  "Hey there, what should we build today?": "\u4f60\u597d\uff0c\u4eca\u5929\u60f3\u6784\u5efa\u4e9b\u4ec0\u4e48\uff1f",
  "Hidden by policy": "\u5df2\u88ab\u7b56\u7565\u9690\u85cf",
  "Hidden by the preview policy.": "\u5df2\u88ab\u9884\u89c8\u7b56\u7565\u9690\u85cf\u3002",
  "Hidden hosts": "\u5df2\u9690\u85cf\u7684\u4e3b\u673a",
  "Hide": "\u9690\u85cf",
  "Hide Antigravity": "\u9690\u85cf Antigravity",
  "Hide Details": "\u9690\u85cf\u8be6\u60c5",
  "Hide Error": "\u9690\u85cf\u9519\u8bef",
  "Hide Others": "\u9690\u85cf\u5176\u4ed6\u5e94\u7528",
  "Hide Thumbnail Sidebar": "\u9690\u85cf\u7f29\u7565\u56fe\u4fa7\u680f",
  "Hide Whitespace Changes": "\u9690\u85cf\u7a7a\u767d\u5b57\u7b26\u5dee\u5f02",
  "Hide advanced": "\u9690\u85cf\u9ad8\u7ea7\u9009\u9879",
  "Hide breakdown": "\u9690\u85cf\u660e\u7ec6",
  "Hide earlier steps": "\u9690\u85cf\u8f83\u65e9\u6b65\u9aa4",
  "Hide from Sidebar": "\u4ece\u4fa7\u8fb9\u680f\u9690\u85cf",
  "Hide from this list": "\u4ece\u6b64\u5217\u8868\u4e2d\u9690\u85cf",
  "Hide link previews": "\u9690\u85cf\u94fe\u63a5\u9884\u89c8",
  "Hide matching messages list": "\u9690\u85cf\u5339\u914d\u6d88\u606f\u5217\u8868",
  "Hide token": "\u9690\u85cf\u4ee4\u724c",
  "Hide tools": "\u9690\u85cf\u5de5\u5177",
  "High": "\u9ad8",
  "High Contrast Theme": "\u9ad8\u5bf9\u6bd4\u5ea6\u4e3b\u9898",
  "High demand: rate limits currently lowered": "\u5f53\u524d\u8bf7\u6c42\u91cf\u8f83\u5927\uff1a\u901f\u7387\u9650\u5236\u5df2\u4e34\u65f6\u4e0b\u8c03",
  "History": "\u5386\u53f2",
  "Hold": "\u957f\u6309",
  "Hook": "Hook \u94a9\u5b50",
  "Hook will only trigger if the tool name matches run_command or view_file.": "\u4ec5\u5f53\u5de5\u5177\u540d\u79f0\u5339\u914d run_command \u6216 view_file \u65f6\u89e6\u53d1\u94a9\u5b50\u3002",
  "Hook will only trigger if the tool name matches run_command.": "\u4ec5\u5f53\u5de5\u5177\u540d\u79f0\u5339\u914d run_command \u65f6\u89e6\u53d1\u94a9\u5b50\u3002",
  "Hook will only trigger if the tool name starts with browser_.": "\u4ec5\u5f53\u5de5\u5177\u540d\u79f0\u4ee5 browser_ \u5f00\u5934\u65f6\u89e6\u53d1\u94a9\u5b50\u3002",
  "Hook will trigger if any tool is executed.": "\u5f53\u6267\u884c\u4efb\u610f\u5de5\u5177\u65f6\u89e6\u53d1\u94a9\u5b50\u3002",
  "Hook with this name already exists": "\u5df2\u5b58\u5728\u540c\u540d\u7684 Hook",
  "Hooks": "Hooks \u94a9\u5b50",
  "Host": "\u4e3b\u673a",
  "Host Endpoint": "\u4e3b\u673a\u7aef\u70b9",
  "Host environment": "\u5bbf\u4e3b\u673a\u73af\u5883",
  "Hourly": "\u6bcf\u5c0f\u65f6",
  "Hovering": "\u60ac\u505c\u4e2d",
  "How loud Antigravity's voice is.": "\u8bbe\u7f6e Antigravity \u7684\u8bed\u97f3\u64ad\u62a5\u97f3\u91cf\u3002",
  "How loud Jetski's voice is.": "\u8bbe\u7f6e Jetski \u7684\u8bed\u97f3\u64ad\u62a5\u97f3\u91cf\u3002",
  "How often": "\u6267\u884c\u9891\u7387",
  "How this feature would help you and other users": "\u6b64\u529f\u80fd\u5c06\u5982\u4f55\u4e3a\u60a8\u548c\u5176\u4ed6\u7528\u6237\u63d0\u4f9b\u5e2e\u52a9",
  "How to manage and create plugins \u2014 namespaced bundles of skills, agents, rules, MCP servers and hooks that install, enable and disable as a single unit": "\u7ba1\u7406\u4e0e\u521b\u5efa\u63d2\u4ef6\u2014\u2014\u5305\u542b\u6280\u80fd\u3001\u667a\u80fd\u4f53\u3001\u89c4\u5219\u3001MCP \u670d\u52a1\u4e0e\u94a9\u5b50\u7684\u96c6\u6210\u5305",
  "How to manage and create plugins \u2014 namespaced bundles of skills, agents, rules, MCP servers and hooks that install, enable and disable as a single unit.": "\u7ba1\u7406\u4e0e\u521b\u5efa\u63d2\u4ef6\u2014\u2014\u5305\u542b\u6280\u80fd\u3001\u667a\u80fd\u4f53\u3001\u89c4\u5219\u3001MCP \u670d\u52a1\u4e0e\u94a9\u5b50\u7684\u96c6\u6210\u5305\u3002",
  "Hub": "\u4e2d\u5fc3\u9762\u677f",
  "I prefer an immediate single response to prioritize productivity right now.": "\u6211\u76ee\u524d\u66f4\u5e0c\u671b\u76f4\u63a5\u83b7\u53d6\u5355\u6b21\u56de\u7b54\u4ee5\u4f18\u5148\u4fdd\u969c\u6548\u7387\u3002",
  "ID:": "ID\uff1a",
  "IDE Installation Complete": "IDE \u5b89\u88c5\u5b8c\u6210",
  "IDE Installation Failed": "IDE \u5b89\u88c5\u5931\u8d25",
  "INTERRUPTED: the script ended": "\u5df2\u4e2d\u65ad\uff1a\u811a\u672c\u8fd0\u884c\u7ec8\u6b62",
  "Icon": "\u56fe\u6807",
  "Idea": "\u521b\u610f\u60f3\u6cd5",
  "Idle": "\u7a7a\u95f2",
  "If that machine is a cloudtop, reach it via": "\u82e5\u8be5\u4e3b\u673a\u4e3a Cloudtop\uff0c\u53ef\u901a\u8fc7\u4ee5\u4e0b\u65b9\u5f0f\u8fde\u63a5\uff1a",
  "Ignore events emitted by automated review or robot accounts (groupagent-*).": "\u5ffd\u7565\u81ea\u52a8\u5316\u5ba1\u6838\u6216\u673a\u5668\u4eba\u8d26\u53f7 (groupagent-*) \u89e6\u53d1\u7684\u4e8b\u4ef6\u3002",
  "Ignore events triggered by the automation owner to avoid self-trigger loops.": "\u5ffd\u7565\u81ea\u52a8\u5316\u6240\u6709\u8005\u672c\u4eba\u89e6\u53d1\u7684\u4e8b\u4ef6\uff0c\u907f\u514d\u6b7b\u5faa\u73af\u3002",
  "Image": "\u56fe\u7247",
  "Image Answers": "\u56fe\u6587\u56de\u7b54",
  "Image URL:": "\u56fe\u7247 URL\uff1a",
  "Image attachment": "\u56fe\u7247\u9644\u4ef6",
  "Image exceeds the 20 MB maximum size": "\u56fe\u7247\u5927\u5c0f\u8d85\u8fc7 20 MB \u4e0a\u9650",
  "Image preview not available": "\u6682\u4e0d\u652f\u6301\u56fe\u7247\u9884\u89c8",
  "Image rendering blocked (strict mode enabled)": "\u5df2\u62e6\u622a\u56fe\u7247\u6e32\u67d3\uff08\u4e25\u683c\u6a21\u5f0f\u5df2\u5f00\u542f\uff09",
  "Image viewer": "\u56fe\u7247\u67e5\u770b\u5668",
  "Import AI Studio Project": "\u5bfc\u5165 AI Studio \u9879\u76ee",
  "Import Conversation": "\u5bfc\u5165\u5bf9\u8bdd",
  "Importing shared conversation...": "\u6b63\u5728\u5bfc\u5165\u5206\u4eab\u7684\u5bf9\u8bdd...",
  "Importing shared conversation\u2026": "\u6b63\u5728\u5bfc\u5165\u5206\u4eab\u7684\u5bf9\u8bdd\u2026",
  "In Progress": "\u8fdb\u884c\u4e2d",
  "In Project": "\u5f53\u524d\u9879\u76ee",
  "In System Settings, click": "\u5728\u7cfb\u7edf\u8bbe\u7f6e\u4e2d\uff0c\u70b9\u51fb",
  "In System Settings, turn on": "\u5728\u7cfb\u7edf\u8bbe\u7f6e\u4e2d\uff0c\u5f00\u542f",
  "In a rush": "\u8ffd\u6c42\u5feb\u901f\u54cd\u5e94",
  "In progress": "\u8fdb\u884c\u4e2d",
  "In review": "\u5ba1\u6838\u4e2d",
  "In review \u00b7 waiting on reviewers": "\u5ba1\u6838\u4e2d \u00b7 \u7b49\u5f85\u5ba1\u9605\u8005",
  "In this case,": "\u5728\u6b64\u60c5\u51b5\u4e0b\uff0c",
  "In thread": "\u5728\u4e3b\u9898\u4e32\u4e2d",
  "Inbox": "\u6536\u4ef6\u7bb1",
  "Inbox Mode": "\u6536\u4ef6\u7bb1\u6a21\u5f0f",
  "Include Jetski default customizations": "\u5305\u542b Jetski \u9ed8\u8ba4\u81ea\u5b9a\u4e49\u914d\u7f6e",
  "Include at least one positive": "\u8bf7\u81f3\u5c11\u5305\u542b\u4e00\u4e2a\u6b63\u5411\u6761\u4ef6",
  "Include default customizations, such as default skills.": "\u5305\u542b\u9ed8\u8ba4\u81ea\u5b9a\u4e49\u914d\u7f6e\uff08\u4f8b\u5982\u5185\u7f6e\u9ed8\u8ba4\u6280\u80fd\uff09\u3002",
  "Include unstaged changes": "\u5305\u542b\u672a\u6682\u5b58\u66f4\u6539",
  "Included by": "\u5305\u542b\u4e8e",
  "Included with plugin": "\u63d2\u4ef6\u5185\u7f6e",
  "Incompatible event type": "\u4e0d\u517c\u5bb9\u7684\u4e8b\u4ef6\u7c7b\u578b",
  "Indexed CEL helper functions": "\u652f\u6301\u7d22\u5f15\u4f18\u5316\u7684 CEL \u8f85\u52a9\u51fd\u6570",
  "Indexing codebase...": "\u4ee3\u7801\u5e93\u7d22\u5f15\u4e2d...",
  "Indexing codebase\u2026": "\u4ee3\u7801\u5e93\u7d22\u5f15\u4e2d\u2026",
  "Info": "\u63d0\u793a",
  "Inherit Global": "\u7ee7\u627f\u5168\u5c40\u8bbe\u7f6e",
  "Initialized with": "\u5df2\u521d\u59cb\u5316\u914d\u7f6e\uff1a",
  "Inline Diff": "\u884c\u5185\u5dee\u5f02",
  "Inline PDF preview is not available in this environment.": "\u5f53\u524d\u73af\u5883\u4e0d\u652f\u6301\u5185\u8054 PDF \u9884\u89c8\u3002",
  "Inline Widget": "\u5185\u8054\u5c0f\u7ec4\u4ef6",
  "Input Box": "\u8f93\u5165\u6846",
  "Input device for voice mode and dictation.": "\u7528\u4e8e\u8bed\u97f3\u6a21\u5f0f\u548c\u8bed\u97f3\u542c\u5199\u7684\u8f93\u5165\u8bbe\u5907\u3002",
  "Input required": "\u9700\u8981\u60a8\u7684\u8f93\u5165",
  "Input:": "\u8f93\u5165\uff1a",
  "Insert in Terminal": "\u63d2\u5165\u5230\u7ec8\u7aef",
  "Insert in terminal": "\u63d2\u5165\u5230\u7ec8\u7aef",
  "Insert into main conversation": "\u63d2\u5165\u5230\u4e3b\u5bf9\u8bdd\u4e2d",
  "Inserts:": "\u63d2\u5165\uff1a",
  "Inspect": "\u68c0\u67e5\u5143\u7d20",
  "Inspect element to comment": "\u70b9\u9009\u9875\u9762\u5143\u7d20\u8fdb\u884c\u6279\u6ce8",
  "Inspect live bindings or record custom key chords filtered to": "\u67e5\u770b\u5f53\u524d\u5b9e\u65f6\u952e\u4f4d\u7ed1\u5b9a\uff0c\u6216\u5f55\u5236\u7b5b\u9009\u540e\u7684\u81ea\u5b9a\u4e49\u7ec4\u5408\u5feb\u6377\u952e\uff1a",
  "Inspected commit": "\u67e5\u770b\u7684\u63d0\u4ea4",
  "Install": "\u5b89\u88c5",
  "Install IDE": "\u5b89\u88c5 IDE \u63d2\u4ef6",
  "Install Update": "\u5b89\u88c5\u66f4\u65b0",
  "Install or enable the Google Drive plugin in Customizations to search files with @drive: or paste Drive links": "\u8bf7\u5728\u201c\u4e2a\u6027\u5316\u914d\u7f6e\u201d\u4e2d\u5b89\u88c5\u6216\u542f\u7528 Google Drive \u63d2\u4ef6\uff0c\u4ee5\u4fbf\u4f7f\u7528 @drive: \u641c\u7d22\u6587\u4ef6\u6216\u76f4\u63a5\u7c98\u8d34 Drive \u94fe\u63a5",
  "Install this plugin to see the commands it adds, along with its skills, agents and MCP servers.": "\u5b89\u88c5\u6b64\u63d2\u4ef6\u5373\u53ef\u67e5\u770b\u5176\u63d0\u4f9b\u7684\u547d\u4ee4\u3001\u6280\u80fd\u3001\u5b50\u667a\u80fd\u4f53\u53ca MCP \u670d\u52a1\u3002",
  "Installed": "\u5df2\u5b89\u88c5",
  "Installed MCP Servers": "\u5df2\u90e8\u7f72\u7684 MCP \u670d\u52a1",
  "Installed in": "\u5b89\u88c5\u4f4d\u7f6e\uff1a",
  "Installed separately": "\u5355\u72ec\u5b89\u88c5",
  "Installing": "\u6b63\u5728\u5b89\u88c5",
  "Installing IDE...": "\u6b63\u5728\u5b89\u88c5 IDE...",
  "Installing IDE\u2026": "\u6b63\u5728\u5b89\u88c5 IDE\u2026",
  "Installing Update": "\u6b63\u5728\u5b89\u88c5\u66f4\u65b0",
  "Installing...": "\u6b63\u5728\u5b89\u88c5...",
  "Installing\u2026": "\u6b63\u5728\u5b89\u88c5\u2026",
  "Instead of queueing, try asking the agent to do something after the current task.": "\u9664\u4e86\u6392\u961f\u53d1\u9001\uff0c\u60a8\u4e5f\u53ef\u4ee5\u76f4\u63a5\u8ba9\u667a\u80fd\u4f53\u5728\u5f53\u524d\u4efb\u52a1\u5b8c\u6210\u540e\u63a5\u7740\u6267\u884c\u4e0b\u4e00\u6b65\u64cd\u4f5c\u3002",
  "Instructions": "\u6307\u4ee4",
  "Insufficient AI Credits": "AI \u70b9\u6570\u4e0d\u8db3",
  "Intended primarily for previewing local development servers (e.g.,": "\u4e3b\u8981\u7528\u4e8e\u9884\u89c8\u672c\u5730\u5f00\u53d1\u670d\u52a1\u5668\uff08\u4f8b\u5982",
  "Interactive guide to design and create a scheduled background automation": "\u4ea4\u4e92\u5f0f\u5f15\u5bfc\u8bbe\u8ba1\u5e76\u521b\u5efa\u8ba1\u5212\u540e\u53f0\u81ea\u52a8\u5316\u4efb\u52a1",
  "Interactive guide to design and create a scheduled background automation.": "\u4ea4\u4e92\u5f0f\u5f15\u5bfc\u8bbe\u8ba1\u5e76\u521b\u5efa\u8ba1\u5212\u540e\u53f0\u81ea\u52a8\u5316\u4efb\u52a1\u3002",
  "Interface Layout": "\u754c\u9762\u5e03\u5c40",
  "Internal error": "\u5185\u90e8\u9519\u8bef",
  "Internal search": "\u5185\u90e8\u641c\u7d22",
  "Interrupt Agent": "\u4e2d\u65ad\u667a\u80fd\u4f53",
  "Interrupt the agent and send immediately.": "\u7acb\u5373\u4e2d\u65ad\u667a\u80fd\u4f53\u5e76\u53d1\u9001\u3002",
  "Interrupted": "\u5df2\u4e2d\u65ad",
  "Interview me to align on a plan": "\u5bf9\u6211\u8fdb\u884c\u4ea4\u4e92\u5f0f\u63d0\u95ee\u8bbf\u8c08\uff0c\u5bf9\u9f50\u5e76\u5b8c\u5584\u8bbe\u8ba1\u65b9\u6848",
  "Interview me to align on a plan.": "\u5bf9\u6211\u8fdb\u884c\u4ea4\u4e92\u5f0f\u63d0\u95ee\u8bbf\u8c08\uff0c\u5bf9\u9f50\u5e76\u5b8c\u5584\u8bbe\u8ba1\u65b9\u6848\u3002",
  "Invalid CEL": "CEL \u8868\u8fbe\u5f0f\u65e0\u6548",
  "Invalid GitHub token. Please check the token and try again.": "GitHub \u4ee4\u724c\u65e0\u6548\uff0c\u8bf7\u68c0\u67e5\u540e\u91cd\u8bd5\u3002",
  "Invalid Media": "\u5a92\u4f53\u65e0\u6548",
  "Invalid embed:": "\u5d4c\u5165\u683c\u5f0f\u65e0\u6548\uff1a",
  "Invalid notebook JSON.": "\u65e0\u6548\u7684 Notebook JSON \u683c\u5f0f\u3002",
  "Invite a Friend": "\u9080\u8bf7\u597d\u53cb",
  "Invite now": "\u7acb\u5373\u9080\u8bf7",
  "Invoke a browser agent for web tasks": "\u5524\u8d77\u7f51\u9875\u6d4f\u89c8\u5668\u667a\u80fd\u4f53\uff0c\u81ea\u4e3b\u6267\u884c\u7f51\u7edc\u4ea4\u4e92\u4e0e\u722c\u53d6\u4efb\u52a1",
  "Invoke a browser agent for web tasks.": "\u5524\u8d77\u7f51\u9875\u6d4f\u89c8\u5668\u667a\u80fd\u4f53\uff0c\u81ea\u4e3b\u6267\u884c\u7f51\u7edc\u4ea4\u4e92\u4e0e\u722c\u53d6\u4efb\u52a1\u3002",
  "Invoke a team of agents to autonomously tackle large projects": "\u8c03\u7528\u591a\u667a\u80fd\u4f53\u534f\u540c\u519b\u56e2\uff0c\u81ea\u4e3b\u5206\u5de5\u653b\u514b\u5927\u578b\u590d\u6742\u9879\u76ee",
  "Invoke a team of agents to autonomously tackle large projects.": "\u8c03\u7528\u591a\u667a\u80fd\u4f53\u534f\u540c\u519b\u56e2\uff0c\u81ea\u4e3b\u5206\u5de5\u653b\u514b\u5927\u578b\u590d\u6742\u9879\u76ee\u3002",
  "Invoke the Boost multi-agent orchestrator for complex tasks": "\u8c03\u7528 Boost \u591a\u667a\u80fd\u4f53\u7f16\u6392\u5668\uff0c\u4ee5\u9ad8\u7b97\u529b\u6df1\u5ea6\u601d\u8003\u653b\u514b\u590d\u6742\u4efb\u52a1",
  "Invoke the Boost multi-agent orchestrator for complex tasks.": "\u8c03\u7528 Boost \u591a\u667a\u80fd\u4f53\u7f16\u6392\u5668\uff0c\u4ee5\u9ad8\u7b97\u529b\u6df1\u5ea6\u601d\u8003\u653b\u514b\u590d\u6742\u4efb\u52a1\u3002",
  "Invoked subagent": "\u5df2\u8c03\u7528\u5b50\u667a\u80fd\u4f53",
  "Issue actions": "\u8bae\u9898\u64cd\u4f5c",
  "Issue creation": "\u521b\u5efa Issue",
  "Issue numbers": "\u8bae\u9898\u7f16\u53f7",
  "Issued by": "\u7b7e\u53d1\u8005",
  "Issued to": "\u7b7e\u53d1\u7ed9",
  "Issues": "Issues \u8bae\u9898",
  "It was already sent or couldn't be removed from the queue.": "\u8be5\u6d88\u606f\u5df2\u53d1\u9001\u6216\u65e0\u6cd5\u4ece\u961f\u5217\u4e2d\u79fb\u9664\u3002",
  "Its customizations are now available": "\u5176\u81ea\u5b9a\u4e49\u529f\u80fd\u73b0\u5df2\u5c31\u7eea\u53ef\u7528",
  "JJ worktree": "JJ \u5de5\u4f5c\u6811",
  "JSON attachment": "JSON \u9644\u4ef6",
  "Join the Google Chat space": "\u52a0\u5165 Google Chat \u8ba8\u8bba\u7fa4",
  "Jump to Next Prompt": "\u8df3\u8f6c\u81f3\u4e0b\u4e00\u6761\u63d0\u793a\u8bcd",
  "Jump to Previous Prompt": "\u8df3\u8f6c\u81f3\u4e0a\u4e00\u6761\u63d0\u793a\u8bcd",
  "Keep Changes": "\u4fdd\u7559\u66f4\u6539",
  "Keep Computer Awake": "\u9632\u6b62\u8ba1\u7b97\u673a\u4f11\u7720",
  "Keep In Menu Bar": "\u4fdd\u6301\u5728\u83dc\u5355\u680f/\u6258\u76d8",
  "Keep Open": "\u4fdd\u6301\u5f00\u542f",
  "Keep in menu bar": "\u4fdd\u7559\u5728\u83dc\u5355\u680f",
  "Keep running conversations in a separate Working section instead of in the Inbox.": "\u5c06\u8fd0\u884c\u4e2d\u7684\u5bf9\u8bdd\u4fdd\u7559\u5728\u72ec\u7acb\u7684\u201c\u5904\u7406\u4e2d\u201d\u5206\u533a\uff0c\u800c\u4e0d\u76f4\u63a5\u6df7\u5165\u6536\u4ef6\u7bb1\u3002",
  "Keep the app accessible from the menu bar and running in the background when all windows are closed.": "\u5f53\u6240\u6709\u7a97\u53e3\u5173\u95ed\u65f6\uff0c\u4fdd\u7559\u83dc\u5355\u680f\u56fe\u6807\u5e76\u5728\u540e\u53f0\u4fdd\u6301\u8fd0\u884c\u3002",
  "Keeps working in this folder. Nothing is copied.": "\u76f4\u63a5\u5728\u5f53\u524d\u6587\u4ef6\u5939\u4e2d\u7ee7\u7eed\u5de5\u4f5c\uff0c\u4e0d\u521b\u5efa\u526f\u672c\u3002",
  "Keeps working in this workspace. Nothing is copied.": "\u76f4\u63a5\u5728\u5f53\u524d\u5de5\u4f5c\u533a\u4e2d\u7ee7\u7eed\u5de5\u4f5c\uff0c\u4e0d\u521b\u5efa\u526f\u672c\u3002",
  "Keeps your checkout untouched": "\u4fdd\u6301\u60a8\u5f53\u524d\u7684\u68c0\u51fa\u76ee\u5f55\u5b8c\u597d\u65e0\u635f",
  "Kept outside your environment and sent only on requests to allowed hosts.": "\u5bc6\u94a5\u4fdd\u5b58\u5728\u8fd0\u884c\u73af\u5883\u4e4b\u5916\uff0c\u4ec5\u5728\u5411\u5141\u8bb8\u7684\u4e3b\u673a\u53d1\u8d77\u8bf7\u6c42\u65f6\u624d\u643a\u5e26\u53d1\u9001\u3002",
  "Key": "\u952e\u540d",
  "Keybinding Scheme": "\u5feb\u6377\u952e\u65b9\u6848",
  "Keybindings": "\u6309\u952e\u7ed1\u5b9a",
  "Keyboard Shortcuts": "\u952e\u76d8\u5feb\u6377\u952e",
  "Keyboard input": "\u952e\u76d8\u8f93\u5165",
  "Keyboard shortcuts": "\u952e\u76d8\u5feb\u6377\u952e",
  "Keyboard shortcuts for quick navigation and control.": "\u7528\u4e8e\u5feb\u901f\u5bfc\u822a\u4e0e\u63a7\u5236\u7684\u952e\u76d8\u5feb\u6377\u952e\u3002",
  "Kill Task": "\u7ec8\u6b62\u4efb\u52a1",
  "Kill Terminal": "\u7ec8\u6b62\u7ec8\u7aef",
  "Killed": "\u5df2\u7ec8\u6b62",
  "Knowledge Generation": "\u77e5\u8bc6\u6c89\u6dc0\u751f\u6210",
  "Knowledge Work": "\u77e5\u8bc6\u5de5\u4f5c",
  "Label": "\u6807\u7b7e",
  "Labs": "\u5b9e\u9a8c\u5ba4",
  "Last": "\u6700\u540e",
  "Last 7 days": "\u6700\u8fd1 7 \u5929",
  "Last Activity": "\u6700\u8fd1\u6d3b\u52a8",
  "Last Prompt": "\u6700\u8fd1\u4e00\u6761\u63d0\u793a\u8bcd",
  "Last Updated": "\u6700\u540e\u66f4\u65b0",
  "Last Used": "\u4e0a\u6b21\u4f7f\u7528",
  "Last Workspace": "\u4e0a\u6b21\u7684\u5de5\u4f5c\u533a",
  "Last run": "\u4e0a\u6b21\u8fd0\u884c",
  "Latest screenshot": "\u6700\u65b0\u622a\u56fe",
  "Launch IDE": "\u542f\u52a8 IDE",
  "Launching the browser...": "\u6b63\u5728\u542f\u52a8\u6d4f\u89c8\u5668...",
  "Launching the browser\u2026": "\u6b63\u5728\u542f\u52a8\u6d4f\u89c8\u5668\u2026",
  "Layout": "\u5e03\u5c40",
  "Learn More": "\u4e86\u89e3\u66f4\u591a",
  "Learn more": "\u4e86\u89e3\u66f4\u591a",
  "Learn more about": "\u4e86\u89e3\u66f4\u591a\u5173\u4e8e",
  "Learn more by visiting our": "\u8bbf\u95ee\u4ee5\u4e0b\u9875\u9762\u4e86\u89e3\u66f4\u591a\u8be6\u60c5\uff1a",
  "Leave a comment": "\u53d1\u8868\u8bc4\u8bba",
  "Leaving Soon": "\u5373\u5c06\u4e0b\u7ebf",
  "Legacy Dark": "\u7ecf\u5178\u6df1\u8272",
  "Legacy Light": "\u7ecf\u5178\u6d45\u8272",
  "Legal Help": "\u6cd5\u5f8b\u652f\u6301\u4e0e\u5e2e\u52a9",
  "Let the agent open URLs, read web pages, and interact with browser content. This gives the agent access to important (and often critical) knowledge and methods of validation, but any browser integration does increase exposure to external malicious parties for security exploits.": "\u5141\u8bb8\u667a\u80fd\u4f53\u6253\u5f00\u7f51\u5740\u3001\u8bfb\u53d6\u7f51\u9875\u5e76\u4e0e\u6d4f\u89c8\u5668\u5185\u5bb9\u4ea4\u4e92\u3002\u8fd9\u80fd\u8d4b\u4e88\u667a\u80fd\u4f53\u83b7\u53d6\u91cd\u8981\u4fe1\u606f\u4e0e\u9a8c\u8bc1\u80fd\u529b\uff0c\u4f46\u4efb\u4f55\u6d4f\u89c8\u5668\u96c6\u6210\u90fd\u4f1a\u589e\u52a0\u66b4\u9732\u4e8e\u5916\u90e8\u6076\u610f\u5b89\u5168\u653b\u51fb\u7684\u98ce\u9669\u3002",
  "Let's tailor the experience for you. What best describes your work?": "\u8ba9\u6211\u4eec\u4e3a\u60a8\u5b9a\u5236\u4e13\u5c5e\u4f53\u9a8c\u3002\u4ee5\u4e0b\u54ea\u9879\u6700\u7b26\u5408\u60a8\u7684\u5de5\u4f5c\u5185\u5bb9\uff1f",
  "License required": "\u9700\u8981\u8bb8\u53ef\u8bc1",
  "License:": "\u8bb8\u53ef\u8bc1\uff1a",
  "Light": "\u6d45\u8272",
  "Light Mode": "\u6d45\u8272\u6a21\u5f0f",
  "Light Theme": "\u6d45\u8272\u4e3b\u9898",
  "Light and precise": "\u8f7b\u5feb\u7cbe\u51c6",
  "Light preview": "\u6d45\u8272\u9884\u89c8",
  "Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.": "\u9650\u5236\u5b8f\u5c55\u5f00\u7684\u6700\u5927\u6b21\u6570\uff08\u5982\u9632\u6b62\u65e0\u9650\u9012\u5f52\u5b8f\u5faa\u73af\uff09\u3002\u8bbe\u4e3a Infinity \u65f6\u5c06\u5c3d\u91cf\u6309\u5b8c\u6574 LaTeX \u884c\u4e3a\u5168\u90e8\u5c55\u5f00\u3002",
  "Line Height": "\u884c\u9ad8",
  "Link": "\u94fe\u63a5",
  "Link Settings": "\u94fe\u63a5\u6253\u5f00\u8bbe\u7f6e",
  "Link copied to clipboard": "\u94fe\u63a5\u5df2\u590d\u5236\u5230\u526a\u8d34\u677f",
  "Link copied to clipboard.": "\u94fe\u63a5\u5df2\u590d\u5236\u5230\u526a\u8d34\u677f\u3002",
  "Links": "\u94fe\u63a5",
  "List resources:": "\u5217\u51fa\u8d44\u6e90\uff1a",
  "Listed in Your Config": "\u5217\u4e8e\u60a8\u7684\u914d\u7f6e\u4e2d",
  "Listening. Ask anything.": "\u6b63\u5728\u8046\u542c\uff0c\u8bf7\u968f\u65f6\u63d0\u95ee\u3002",
  "Live": "\u5b9e\u65f6",
  "Live chat": "\u5b9e\u65f6\u8bed\u97f3\u5bf9\u8bdd",
  "Live chat in progress": "\u5b9e\u65f6\u8bed\u97f3\u5bf9\u8bdd\u8fdb\u884c\u4e2d",
  "Live preview unavailable": "\u5b9e\u65f6\u9884\u89c8\u4e0d\u53ef\u7528",
  "Live transcript": "\u5b9e\u65f6\u5b57\u5e55\u8f6c\u5f55",
  "Load more results": "\u52a0\u8f7d\u66f4\u591a\u7ed3\u679c",
  "Load older": "\u52a0\u8f7d\u66f4\u65e9\u5185\u5bb9",
  "Load older messages": "\u52a0\u8f7d\u66f4\u65e9\u7684\u6d88\u606f",
  "Loaded older messages": "\u5df2\u52a0\u8f7d\u66f4\u65e9\u7684\u6d88\u606f",
  "Loading": "\u52a0\u8f7d\u4e2d",
  "Loading Antigravity": "\u6b63\u5728\u52a0\u8f7d Antigravity",
  "Loading Browser recording...": "\u6b63\u5728\u52a0\u8f7d\u6d4f\u89c8\u5668\u5f55\u5236...",
  "Loading Browser recording\u2026": "\u6b63\u5728\u52a0\u8f7d\u6d4f\u89c8\u5668\u5f55\u5236\u2026",
  "Loading Hosts...": "\u6b63\u5728\u52a0\u8f7d\u4e3b\u673a\u5217\u8868...",
  "Loading Hosts\u2026": "\u6b63\u5728\u52a0\u8f7d\u4e3b\u673a\u2026",
  "Loading MCP servers...": "\u6b63\u5728\u52a0\u8f7d MCP \u670d\u52a1...",
  "Loading MCP servers\u2026": "\u6b63\u5728\u52a0\u8f7d MCP \u670d\u52a1\u2026",
  "Loading Notebook View...": "\u6b63\u5728\u52a0\u8f7d Notebook \u89c6\u56fe...",
  "Loading Notebook View\u2026": "\u6b63\u5728\u52a0\u8f7d Notebook \u89c6\u56fe\u2026",
  "Loading Remote Control QR code...": "\u6b63\u5728\u52a0\u8f7d\u8fdc\u7a0b\u63a7\u5236\u4e8c\u7ef4\u7801...",
  "Loading Remote Control QR code\u2026": "\u6b63\u5728\u52a0\u8f7d\u8fdc\u7a0b\u63a7\u5236\u4e8c\u7ef4\u7801\u2026",
  "Loading Repositories...": "\u6b63\u5728\u52a0\u8f7d\u4ed3\u5e93\u5217\u8868...",
  "Loading Repositories\u2026": "\u6b63\u5728\u52a0\u8f7d\u4ed3\u5e93\u2026",
  "Loading apps...": "\u6b63\u5728\u52a0\u8f7d\u5e94\u7528...",
  "Loading apps\u2026": "\u6b63\u5728\u52a0\u8f7d\u5e94\u7528\u2026",
  "Loading available plugins...": "\u6b63\u5728\u52a0\u8f7d\u53ef\u7528\u63d2\u4ef6...",
  "Loading available plugins\u2026": "\u6b63\u5728\u52a0\u8f7d\u53ef\u7528\u63d2\u4ef6\u2026",
  "Loading branches\u2026": "\u6b63\u5728\u52a0\u8f7d\u5206\u652f\u2026",
  "Loading browser steps\u2026": "\u6b63\u5728\u52a0\u8f7d\u6d4f\u89c8\u5668\u6b65\u9aa4\u2026",
  "Loading bundles...": "\u6b63\u5728\u52a0\u8f7d\u5408\u96c6\u5305...",
  "Loading bundles\u2026": "\u6b63\u5728\u52a0\u8f7d\u5408\u96c6\u5305\u2026",
  "Loading connectors...": "\u6b63\u5728\u52a0\u8f7d\u8fde\u63a5\u5668...",
  "Loading connectors\u2026": "\u6b63\u5728\u52a0\u8f7d\u8fde\u63a5\u5668\u2026",
  "Loading conversations...": "\u6b63\u5728\u52a0\u8f7d\u5bf9\u8bdd...",
  "Loading conversations\u2026": "\u6b63\u5728\u52a0\u8f7d\u5bf9\u8bdd\u2026",
  "Loading cookies...": "\u6b63\u5728\u52a0\u8f7d Cookie...",
  "Loading cookies\u2026": "\u6b63\u5728\u52a0\u8f7d Cookie\u2026",
  "Loading customizations...": "\u6b63\u5728\u52a0\u8f7d\u4e2a\u6027\u5316\u914d\u7f6e...",
  "Loading customizations\u2026": "\u6b63\u5728\u52a0\u8f7d\u4e2a\u6027\u5316\u914d\u7f6e\u2026",
  "Loading events...": "\u6b63\u5728\u52a0\u8f7d\u4e8b\u4ef6...",
  "Loading events\u2026": "\u6b63\u5728\u52a0\u8f7d\u4e8b\u4ef6\u2026",
  "Loading hooks...": "\u6b63\u5728\u52a0\u8f7d\u94a9\u5b50...",
  "Loading hooks\u2026": "\u6b63\u5728\u52a0\u8f7d\u94a9\u5b50\u2026",
  "Loading hosts...": "\u6b63\u5728\u52a0\u8f7d\u4e3b\u673a...",
  "Loading hosts\u2026": "\u6b63\u5728\u52a0\u8f7d\u4e3b\u673a\u2026",
  "Loading installed plugins...": "\u6b63\u5728\u52a0\u8f7d\u5df2\u5b89\u88c5\u63d2\u4ef6...",
  "Loading installed plugins\u2026": "\u6b63\u5728\u52a0\u8f7d\u5df2\u5b89\u88c5\u63d2\u4ef6\u2026",
  "Loading instances...": "\u6b63\u5728\u52a0\u8f7d\u5b9e\u4f8b...",
  "Loading instances\u2026": "\u6b63\u5728\u52a0\u8f7d\u5b9e\u4f8b\u2026",
  "Loading licenses...": "\u6b63\u5728\u52a0\u8f7d\u8bb8\u53ef\u8bc1\u2026",
  "Loading licenses\u2026": "\u6b63\u5728\u52a0\u8f7d\u8bb8\u53ef\u8bc1\u2026",
  "Loading logs...": "\u6b63\u5728\u52a0\u8f7d\u65e5\u5fd7...",
  "Loading logs\u2026": "\u6b63\u5728\u52a0\u8f7d\u65e5\u5fd7\u2026",
  "Loading media...": "\u6b63\u5728\u52a0\u8f7d\u5a92\u4f53...",
  "Loading media\u2026": "\u6b63\u5728\u52a0\u8f7d\u5a92\u4f53\u2026",
  "Loading messages": "\u6b63\u5728\u52a0\u8f7d\u6d88\u606f",
  "Loading messages...": "\u6b63\u5728\u52a0\u8f7d\u6d88\u606f...",
  "Loading messages\u2026": "\u6b63\u5728\u52a0\u8f7d\u6d88\u606f\u2026",
  "Loading models...": "\u6b63\u5728\u52a0\u8f7d\u6a21\u578b...",
  "Loading models\u2026": "\u6b63\u5728\u52a0\u8f7d\u6a21\u578b\u2026",
  "Loading more results...": "\u6b63\u5728\u52a0\u8f7d\u66f4\u591a\u7ed3\u679c...",
  "Loading more results\u2026": "\u6b63\u5728\u52a0\u8f7d\u66f4\u591a\u7ed3\u679c\u2026",
  "Loading newer messages": "\u6b63\u5728\u52a0\u8f7d\u8f83\u65b0\u6d88\u606f",
  "Loading newer messages...": "\u6b63\u5728\u52a0\u8f7d\u66f4\u65b0\u6d88\u606f...",
  "Loading newer messages\u2026": "\u6b63\u5728\u52a0\u8f7d\u8f83\u65b0\u6d88\u606f\u2026",
  "Loading older messages\u2026": "\u6b63\u5728\u52a0\u8f7d\u66f4\u65e9\u6d88\u606f\u2026",
  "Loading page": "\u6b63\u5728\u52a0\u8f7d\u9875\u9762",
  "Loading plugins...": "\u6b63\u5728\u52a0\u8f7d\u63d2\u4ef6...",
  "Loading plugins\u2026": "\u6b63\u5728\u52a0\u8f7d\u63d2\u4ef6\u2026",
  "Loading preview...": "\u6b63\u5728\u52a0\u8f7d\u9884\u89c8...",
  "Loading preview\u2026": "\u6b63\u5728\u52a0\u8f7d\u9884\u89c8\u2026",
  "Loading resources...": "\u6b63\u5728\u52a0\u8f7d\u8d44\u6e90...",
  "Loading resources\u2026": "\u6b63\u5728\u52a0\u8f7d\u8d44\u6e90\u2026",
  "Loading runs...": "\u6b63\u5728\u52a0\u8f7d\u8fd0\u884c\u8bb0\u5f55...",
  "Loading runs\u2026": "\u6b63\u5728\u52a0\u8f7d\u8fd0\u884c\u8bb0\u5f55\u2026",
  "Loading skills...": "\u6b63\u5728\u52a0\u8f7d\u6280\u80fd...",
  "Loading skills\u2026": "\u6b63\u5728\u52a0\u8f7d\u6280\u80fd\u2026",
  "Loading subagent...": "\u6b63\u5728\u52a0\u8f7d\u5b50\u667a\u80fd\u4f53...",
  "Loading subagent\u2026": "\u6b63\u5728\u52a0\u8f7d\u5b50\u667a\u80fd\u4f53\u2026",
  "Loading token usage...": "\u6b63\u5728\u52a0\u8f7d Token \u7528\u91cf...",
  "Loading token usage\u2026": "\u6b63\u5728\u52a0\u8f7d Token \u7528\u91cf\u2026",
  "Loading trajectory...": "\u6b63\u5728\u52a0\u8f7d\u6267\u884c\u8f68\u8ff9...",
  "Loading trajectory\u2026": "\u6b63\u5728\u52a0\u8f7d\u6267\u884c\u8f68\u8ff9\u2026",
  "Loading workspace customizations...": "\u6b63\u5728\u52a0\u8f7d\u5de5\u4f5c\u533a\u914d\u7f6e...",
  "Loading workspace customizations\u2026": "\u6b63\u5728\u52a0\u8f7d\u5de5\u4f5c\u533a\u914d\u7f6e\u2026",
  "Loading worktrees...": "\u6b63\u5728\u52a0\u8f7d\u5de5\u4f5c\u6811...",
  "Loading worktrees\u2026": "\u6b63\u5728\u52a0\u8f7d\u5de5\u4f5c\u6811\u2026",
  "Loading...": "\u6b63\u5728\u52a0\u8f7d...",
  "Loading\u2026": "\u6b63\u5728\u52a0\u8f7d\u2026",
  "Local": "\u672c\u5730",
  "Local Checkout": "\u672c\u5730\u68c0\u51fa",
  "Local Permissions": "\u672c\u5730\u6743\u9650",
  "Local Windows environment": "\u672c\u5730 Windows \u73af\u5883",
  "Local only": "\u4ec5\u9650\u672c\u5730",
  "Location": "\u4f4d\u7f6e",
  "Location:": "\u4f4d\u7f6e\uff1a",
  "Locked while grouped by Status": "\u6309\u72b6\u6001\u5206\u7ec4\u65f6\u5df2\u9501\u5b9a\u6392\u5e8f",
  "Log back in": "\u91cd\u65b0\u767b\u5f55",
  "Log in": "\u767b\u5f55",
  "Log in to use the agent": "\u767b\u5f55\u540e\u5373\u53ef\u4f7f\u7528\u667a\u80fd\u4f53",
  "Logs": "\u65e5\u5fd7",
  "Logs each telemetry event to the browser's DevTools console as it fires, with the click or key that caused it. Stays on across reloads until you turn it off.": "\u5728\u6bcf\u6b21\u89e6\u53d1\u9065\u6d4b\u4e8b\u4ef6\u65f6\uff0c\u5c06\u5176\u8fde\u540c\u89e6\u53d1\u7684\u70b9\u51fb\u6216\u6309\u952e\u64cd\u4f5c\u6253\u5370\u5230\u6d4f\u89c8\u5668\u5f00\u53d1\u8005\u63a7\u5236\u53f0\u3002\u5173\u95ed\u524d\u5728\u5237\u65b0\u9875\u9762\u540e\u4f9d\u7136\u4fdd\u6301\u751f\u6548\u3002",
  "Long pages like this one will be broken down into outlines and read as needed. Read more at our": "\u8f83\u957f\u7684\u9875\u9762\u5c06\u88ab\u62c6\u5206\u4e3a\u7ed3\u6784\u5927\u7eb2\u6309\u9700\u8bfb\u53d6\u3002\u4e86\u89e3\u66f4\u591a\u8bf7\u53c2\u9605\u6211\u4eec\u7684",
  "Looks good": "\u770b\u8d77\u6765\u4e0d\u9519",
  "Lost connection to the language server. Agent features may not work.": "\u4e0e\u8bed\u8a00\u670d\u52a1\u5668\u7684\u8fde\u63a5\u5df2\u65ad\u5f00\uff0c\u667a\u80fd\u4f53\u529f\u80fd\u53ef\u80fd\u65e0\u6cd5\u6b63\u5e38\u5de5\u4f5c\u3002",
  "Lost connection to the remote instance. Please wait a minute or refresh the page.": "\u4e0e\u8fdc\u7a0b\u5b9e\u4f8b\u7684\u8fde\u63a5\u5df2\u65ad\u5f00\uff0c\u8bf7\u7a0d\u5019\u6216\u5237\u65b0\u9875\u9762\u3002",
  "Low": "\u4f4e",
  "MCP App": "MCP \u5e94\u7528",
  "MCP Authentication Error:": "MCP \u8ba4\u8bc1\u9519\u8bef\uff1a",
  "MCP Configuration Error:": "MCP \u914d\u7f6e\u9519\u8bef\uff1a",
  "MCP Connected": "MCP \u5df2\u8fde\u63a5",
  "MCP Disconnected": "MCP \u5df2\u65ad\u5f00",
  "MCP Error": "MCP \u5f02\u5e38",
  "MCP Install Error:": "MCP \u5b89\u88c5\u9519\u8bef\uff1a",
  "MCP Prompts": "MCP \u63d0\u793a\u8bcd\u6a21\u677f",
  "MCP Resources": "MCP \u8d44\u6e90",
  "MCP Restart Error:": "MCP \u91cd\u542f\u9519\u8bef\uff1a",
  "MCP Server Connected": "MCP \u670d\u52a1\u5df2\u8fde\u63a5",
  "MCP Server Connecting...": "MCP \u670d\u52a1\u8fde\u63a5\u4e2d...",
  "MCP Server Connecting\u2026": "MCP \u670d\u52a1\u8fde\u63a5\u4e2d\u2026",
  "MCP Server Disconnected": "MCP \u670d\u52a1\u5df2\u65ad\u5f00",
  "MCP Server Failed": "MCP \u670d\u52a1\u542f\u52a8\u5931\u8d25",
  "MCP Server Settings": "MCP \u670d\u52a1\u8bbe\u7f6e",
  "MCP Server Status": "MCP \u670d\u52a1\u72b6\u6001",
  "MCP Servers": "MCP \u670d\u52a1\u5668",
  "MCP Servers Disabled": "MCP \u670d\u52a1\u5df2\u7981\u7528",
  "MCP Tools": "MCP \u5de5\u5177",
  "MCP error": "MCP \u9519\u8bef",
  "MCP server": "MCP \u670d\u52a1\u5668",
  "MCP server error": "MCP \u670d\u52a1\u9519\u8bef",
  "MCP servers": "MCP \u670d\u52a1",
  "MCP tools": "MCP \u5de5\u5177",
  "Machine": "\u4e3b\u673a\u8bbe\u5907",
  "Main Agent": "\u4e3b\u667a\u80fd\u4f53",
  "Make default": "\u8bbe\u4e3a\u9ed8\u8ba4",
  "Makes \\color behave like LaTeX's 2-argument \\\textcolor, instead of LaTeX's one-argument \\color mode change.": "\u4f7f \\color \u7684\u884c\u4e3a\u4e0e LaTeX \u53cc\u53c2\u6570 \\textcolor \u4e00\u81f4\uff0c\u800c\u975e\u5355\u53c2\u6570\u6a21\u5f0f\u5207\u6362\u3002",
  "Manage": "\u7ba1\u7406",
  "Manage Antigravity app settings.": "\u7ba1\u7406 Antigravity \u5e94\u7528\u7a0b\u5e8f\u8bbe\u7f6e\u3002",
  "Manage Hooks": "\u7ba1\u7406\u94a9\u5b50 (Hooks)",
  "Manage License": "\u7ba1\u7406\u8bb8\u53ef\u8bc1",
  "Manage Permissions": "\u7ba1\u7406\u6743\u9650",
  "Manage Subscription": "\u7ba1\u7406\u8ba2\u9605",
  "Manage and delete your data anytime": "\u968f\u65f6\u7ba1\u7406\u5e76\u5220\u9664\u60a8\u7684\u4e2a\u4eba\u6570\u636e",
  "Manage fine-grained permissions for GitHub.": "\u7ba1\u7406\u7cbe\u7ec6\u5316\u7684 GitHub \u8bbf\u95ee\u6743\u9650\u3002",
  "Manage hooks": "\u7ba1\u7406\u94a9\u5b50",
  "Manage permissions": "\u7ba1\u7406\u6743\u9650",
  "Manage your conversations from the companion website.": "\u901a\u8fc7\u914d\u5957\u7f51\u9875\u7aef\u8fdc\u7a0b\u7ba1\u7406\u60a8\u7684\u5bf9\u8bdd\u3002",
  "Manage your keybinding scheme and customize shortcuts in VS Code.": "\u7ba1\u7406\u5feb\u6377\u952e\u65b9\u6848\u5e76\u5728 VS Code \u4e2d\u81ea\u5b9a\u4e49\u952e\u4f4d\u7ed1\u5b9a\u3002",
  "Manage your model quota and credits.": "\u7ba1\u7406\u60a8\u7684\u6a21\u578b\u989d\u5ea6\u548c\u70b9\u6570\u3002",
  "Manage your notification preferences.": "\u7ba1\u7406\u60a8\u7684\u901a\u77e5\u504f\u597d\u8bbe\u7f6e\u3002",
  "Manage your plan, credentials, and general preferences.": "\u7ba1\u7406\u60a8\u7684\u8ba2\u9605\u65b9\u6848\u3001\u51ed\u636e\u548c\u5e38\u89c4\u504f\u597d\u8bbe\u7f6e\u3002",
  "Managed by Enterprise Gateway": "\u7531\u4f01\u4e1a\u7f51\u5173\u7edf\u4e00\u6258\u7ba1",
  "Managed by application menu": "\u7531\u5e94\u7528\u83dc\u5355\u7ba1\u7406",
  "Managed by plugin": "\u7531\u63d2\u4ef6\u6258\u7ba1",
  "Manager Error": "\u7ba1\u7406\u5668\u9519\u8bef",
  "Manifest Changes": "\u6e05\u5355\u53d8\u66f4",
  "Manual Order": "\u624b\u52a8\u6392\u5e8f",
  "Manually Captured": "\u5df2\u624b\u52a8\u6355\u83b7",
  "Manually Rejected": "\u5df2\u624b\u52a8\u62d2\u7edd",
  "Manually customize individual settings.": "\u624b\u52a8\u9010\u9879\u81ea\u5b9a\u4e49\u8bbe\u7f6e\u3002",
  "Many external websites (such as Google Search, GitHub, or Wikipedia) restrict iframe embedding via": "\u8bb8\u591a\u5916\u90e8\u7f51\u7ad9\uff08\u5982 Google \u641c\u7d22\u3001GitHub \u6216 Wikipedia\uff09\u4f1a\u9650\u5236\u901a\u8fc7 iframe \u5d4c\u5165\u663e\u793a\uff08\u4f7f\u7528",
  "Mark All as Read": "\u5168\u90e8\u6807\u4e3a\u5df2\u8bfb",
  "Mark Read": "\u6807\u4e3a\u5df2\u8bfb",
  "Mark This Conversation as Read": "\u5c06\u6b64\u5bf9\u8bdd\u6807\u4e3a\u5df2\u8bfb",
  "Mark This Conversation as Unread": "\u5c06\u6b64\u5bf9\u8bdd\u6807\u4e3a\u672a\u8bfb",
  "Mark Unread": "\u6807\u4e3a\u672a\u8bfb",
  "Mark done": "\u6807\u4e3a\u5b8c\u6210",
  "Markdown artifact width": "Markdown \u6587\u6863\u5bbd\u5ea6",
  "Markdown attachment": "Markdown \u9644\u4ef6",
  "Markdown view mode": "Markdown \u67e5\u770b\u6a21\u5f0f",
  "Marked 1 conversation as read": "\u5df2\u5c06 1 \u4e2a\u5bf9\u8bdd\u6807\u8bb0\u4e3a\u5df2\u8bfb",
  "Marked done": "\u5df2\u6807\u4e3a\u5b8c\u6210",
  "Marketing Emails": "\u4ea7\u54c1\u8425\u9500\u90ae\u4ef6",
  "Marketing emails": "\u63a5\u6536\u8425\u9500\u90ae\u4ef6",
  "Marketplace": "\u63d2\u4ef6\u5e02\u573a",
  "Marketplace notice": "\u63d2\u4ef6\u5e02\u573a\u63d0\u793a",
  "Match Case (Aa)": "\u533a\u5206\u5927\u5c0f\u5199 (Aa)",
  "Match Condition (CEL)": "\u5339\u914d\u6761\u4ef6 (CEL)",
  "Match Whole Word (ab)": "\u5168\u8bcd\u5339\u914d (ab)",
  "Match case": "\u533a\u5206\u5927\u5c0f\u5199",
  "Match when any modified file path starts with the given depot prefix.": "\u5f53\u4efb\u4e00\u4fee\u6539\u6587\u4ef6\u8def\u5f84\u4ee5\u6307\u5b9a\u4ed3\u5e93\u524d\u7f00\u5f00\u5934\u65f6\u5339\u914d\u3002",
  "Match when push_def equals or is a child of the given PushDef prefix.": "\u5f53 push_def \u7b49\u4e8e\u6216\u5c5e\u4e8e\u6307\u5b9a PushDef \u524d\u7f00\u5b50\u8282\u70b9\u65f6\u5339\u914d\u3002",
  "Match when the issue component equals or is under the given Buganizer component ID.": "\u5f53 Issue \u7ec4\u4ef6\u7b49\u4e8e\u6216\u96b6\u5c5e\u4e8e\u6307\u5b9a Buganizer \u7ec4\u4ef6 ID \u65f6\u5339\u914d\u3002",
  "Match when the principal belongs to the specified MDB group.": "\u5f53\u4e3b\u4f53\u5c5e\u4e8e\u6307\u5b9a MDB \u7528\u6237\u7ec4\u65f6\u5339\u914d\u3002",
  "Match when the principal equals any listed username or belongs to any listed mdb/ group.": "\u5f53\u4e3b\u4f53\u7b49\u4e8e\u5217\u8868\u4e2d\u4efb\u4e00\u7528\u6237\u540d\u6216\u5c5e\u4e8e\u4efb\u4e00 mdb/ \u5206\u7ec4\u65f6\u5339\u914d\u3002",
  "Match whole word": "\u5168\u8bcd\u5339\u914d",
  "Matcher:": "\u5339\u914d\u5668\uff1a",
  "Matches this automation's active identity.": "\u5339\u914d\u5f53\u524d\u81ea\u52a8\u5316\u4efb\u52a1\u7684\u6fc0\u6d3b\u8eab\u4efd\u3002",
  "Max": "\u6700\u9ad8",
  "Max Output Tokens": "\u6700\u5927\u8f93\u51fa Token \u6570",
  "Max Tokens": "\u6700\u5927 Token \u6570",
  "Maximize": "\u6700\u5927\u5316",
  "Maximize Pane": "\u6700\u5927\u5316\u7a97\u683c",
  "Maximize Width": "\u6700\u5927\u5316\u5bbd\u5ea6",
  "Maximum number of attachments reached": "\u5df2\u8fbe\u5230\u6700\u5927\u9644\u4ef6\u6570\u91cf\u9650\u5236",
  "Media actions": "\u5a92\u4f53\u64cd\u4f5c",
  "Media upload failed after 3 attempts.": "\u5a92\u4f53\u6587\u4ef6\u5728\u5c1d\u8bd5 3 \u6b21\u540e\u4ecd\u4e0a\u4f20\u5931\u8d25\u3002",
  "Medium": "\u4e2d",
  "Members": "\u6210\u5458",
  "Mention Page": "\u63d0\u53ca\u9875\u9762",
  "Mention file or folder": "\u63d0\u53ca\u6587\u4ef6\u6216\u6587\u4ef6\u5939",
  "Mention suggestions": "\u63d0\u53ca\u5efa\u8bae",
  "Mentions": "\u63d0\u53ca",
  "Merge Conflict": "\u5408\u5e76\u51b2\u7a81",
  "Merged": "\u5df2\u5408\u5e76",
  "Mermaid diagram": "Mermaid \u56fe\u8868",
  "Meshy API Key": "Meshy API \u5bc6\u94a5",
  "Message input": "\u6d88\u606f\u8f93\u5165",
  "Message queued.": "\u6d88\u606f\u5df2\u52a0\u5165\u53d1\u9001\u961f\u5217\u3002",
  "Message this chat": "\u5728\u6b64\u5bf9\u8bdd\u4e2d\u53d1\u9001\u6d88\u606f",
  "Messaged": "\u5df2\u53d1\u9001\u6d88\u606f",
  "Messages now send immediately. Configure in": "\u6d88\u606f\u73b0\u5df2\u8c03\u6574\u4e3a\u7acb\u5373\u53d1\u9001\u3002\u4fee\u6539\u8bbe\u7f6e\uff1a",
  "Messaging": "\u6d88\u606f\u4e0e\u901a\u77e5",
  "Messaging subagents isn't supported in remote conversations yet.": "\u8fdc\u7a0b\u5bf9\u8bdd\u6682\u4e0d\u652f\u6301\u5411\u5b50\u667a\u80fd\u4f53\u53d1\u9001\u6d88\u606f\u3002",
  "Method not found": "\u672a\u627e\u5230\u65b9\u6cd5",
  "Microphone": "\u9ea6\u514b\u98ce",
  "Microphone access": "\u9ea6\u514b\u98ce\u6743\u9650",
  "Microphone access is blocked by your operating system. Grant microphone permission in System Settings and try again.": "\u7cfb\u7edf\u5df2\u963b\u6b62\u8bbf\u95ee\u9ea6\u514b\u98ce\uff0c\u8bf7\u5728\u7cfb\u7edf\u8bbe\u7f6e\u4e2d\u6388\u4e88\u9ea6\u514b\u98ce\u6743\u9650\u540e\u91cd\u8bd5\u3002",
  "Microphone access was denied": "\u9ea6\u514b\u98ce\u8bbf\u95ee\u5df2\u88ab\u62d2\u7edd",
  "Microphone blocked": "\u9ea6\u514b\u98ce\u5df2\u88ab\u963b\u6b62",
  "Microphone blocked in browser site settings.": "\u9ea6\u514b\u98ce\u5df2\u5728\u6d4f\u89c8\u5668\u7ad9\u70b9\u8bbe\u7f6e\u4e2d\u88ab\u963b\u6b62\u3002",
  "Microphone blocked in system settings.": "\u9ea6\u514b\u98ce\u5df2\u5728\u7cfb\u7edf\u8bbe\u7f6e\u4e2d\u88ab\u963b\u6b62\u3002",
  "Microphone blocked. Allow in": "\u9ea6\u514b\u98ce\u5df2\u88ab\u963b\u6b62\uff0c\u8bf7\u5728\u4ee5\u4e0b\u4f4d\u7f6e\u5141\u8bb8\uff1a",
  "Microphone is already in use by another recording session.": "\u9ea6\u514b\u98ce\u6b63\u88ab\u53e6\u4e00\u4e2a\u5f55\u97f3\u4f1a\u8bdd\u5360\u7528\u3002",
  "Microphone is in use or unavailable.": "\u9ea6\u514b\u98ce\u6b63\u88ab\u5360\u7528\u6216\u4e0d\u53ef\u7528\u3002",
  "Microphone off in Settings > Privacy & security > Microphone.": "\u7cfb\u7edf\u8bbe\u7f6e > \u9690\u79c1\u4e0e\u5b89\u5168\u6027 > \u9ea6\u514b\u98ce\u4e2d\u7684\u6743\u9650\u5df2\u5173\u95ed\u3002",
  "Microphone problem": "\u9ea6\u514b\u98ce\u5f02\u5e38",
  "Microphone silent": "\u9ea6\u514b\u98ce\u672a\u68c0\u6d4b\u5230\u58f0\u97f3",
  "Migrate with Agent": "\u4f7f\u7528\u667a\u80fd\u4f53\u4e00\u952e\u8fc1\u79fb",
  "Minimal": "\u6781\u4f4e",
  "Minimize": "\u6700\u5c0f\u5316",
  "Minimize Width": "\u6700\u5c0f\u5316\u5bbd\u5ea6",
  "Minimize side question": "\u6700\u5c0f\u5316\u652f\u7ebf\u63d0\u95ee",
  "Minimize to Tray": "\u6700\u5c0f\u5316\u5230\u7cfb\u7edf\u6258\u76d8",
  "Missing a repository? Configure on GitHub": "\u7f3a\u5c11\u6240\u9700\u4ed3\u5e93\uff1f\u524d\u5f80 GitHub \u914d\u7f6e\u6388\u6743",
  "Missing required field": "\u7f3a\u5c11\u5fc5\u586b\u5b57\u6bb5",
  "Mode": "\u6a21\u5f0f",
  "Model": "\u6a21\u578b",
  "Model Configuration": "\u6a21\u578b\u914d\u7f6e",
  "Model Credits": "\u6a21\u578b\u70b9\u6570",
  "Model List": "\u6a21\u578b\u5217\u8868",
  "Model Parameters": "\u6a21\u578b\u53c2\u6570\u914d\u7f6e",
  "Model Quota": "\u6a21\u578b\u989d\u5ea6",
  "Model Selection": "\u6a21\u578b\u9009\u62e9",
  "Model Summarization Failed": "\u6a21\u578b\u6458\u8981\u751f\u6210\u5931\u8d25",
  "Model quota": "\u6a21\u578b\u914d\u989d",
  "Model quota reached": "\u6a21\u578b\u914d\u989d\u5df2\u7528\u5c3d",
  "Model selection": "\u6a21\u578b\u9009\u62e9",
  "Models": "\u6a21\u578b\u5217\u8868",
  "Models & Usage": "\u6a21\u578b\u4e0e\u7528\u91cf",
  "Models Tab": "\u6a21\u578b\u6807\u7b7e\u9875",
  "Modified": "\u5df2\u4fee\u6539",
  "Modified Files": "\u5df2\u4fee\u6539\u6587\u4ef6",
  "Modified in": "\u4fee\u6539\u4f4d\u7f6e\uff1a",
  "Modify permissions for file and terminal tools.": "\u4fee\u6539\u6587\u4ef6\u4e0e\u7ec8\u7aef\u5de5\u5177\u7684\u64cd\u4f5c\u6743\u9650\u3002",
  "Modify permissions for file, terminal, and MCP tools.": "\u4fee\u6539\u6587\u4ef6\u3001\u7ec8\u7aef\u4e0e MCP \u5de5\u5177\u7684\u8bbf\u95ee\u6743\u9650\u3002",
  "Monthly Quota": "\u6bcf\u6708\u914d\u989d",
  "Monthly Quota Exceeded": "\u6bcf\u6708\u914d\u989d\u5df2\u7528\u5c3d",
  "More": "\u66f4\u591a",
  "More Plugins": "\u66f4\u591a\u63d2\u4ef6",
  "More actions": "\u66f4\u591a\u64cd\u4f5c",
  "More options": "\u66f4\u591a\u9009\u9879",
  "More toolbar actions": "\u66f4\u591a\u5de5\u5177\u680f\u64cd\u4f5c",
  "Most popular first": "\u6700\u53d7\u6b22\u8fce\u4f18\u5148",
  "Most popular matches first": "\u6700\u70ed\u95e8\u5339\u914d\u4f18\u5148",
  "Mouse button pressed": "\u5df2\u6309\u4e0b\u9f20\u6807\u6309\u952e",
  "Mouse button released": "\u5df2\u91ca\u653e\u9f20\u6807\u6309\u952e",
  "Move": "\u79fb\u52a8",
  "Move Conversation": "\u79fb\u52a8\u5bf9\u8bdd",
  "Move Conversation Down": "\u4e0b\u79fb\u5bf9\u8bdd",
  "Move Conversation Up": "\u4e0a\u79fb\u5bf9\u8bdd",
  "Move Down": "\u4e0b\u79fb",
  "Move Up": "\u4e0a\u79fb",
  "Move idle Inbox conversations to Resolved automatically after the selected time.": "\u5728\u6240\u9009\u65f6\u95f4\u540e\u81ea\u52a8\u5c06\u7a7a\u95f2\u7684\u6536\u4ef6\u7bb1\u5bf9\u8bdd\u79fb\u81f3\u201c\u5df2\u89e3\u51b3\u201d\u3002",
  "Move to Group": "\u79fb\u52a8\u5230\u5206\u7ec4",
  "Move to New Group": "\u79fb\u52a8\u5230\u65b0\u5efa\u5206\u7ec4",
  "Moved Mouse in Browser": "\u5df2\u5728\u6d4f\u89c8\u5668\u4e2d\u79fb\u52a8\u9f20\u6807",
  "Moved to Resolved.": "\u5df2\u79fb\u81f3\u201c\u5df2\u89e3\u51b3\u201d\u3002",
  "Moving Mouse in Browser": "\u6b63\u5728\u6d4f\u89c8\u5668\u4e2d\u79fb\u52a8\u9f20\u6807",
  "Multi-Folder Workspace": "\u591a\u6587\u4ef6\u5939\u5de5\u4f5c\u533a",
  "Mute (m)": "\u9759\u97f3 (m)",
  "Mute Voice Mic": "\u9759\u97f3\u8bed\u97f3\u9ea6\u514b\u98ce",
  "Mute Voice Speaker": "\u9759\u97f3\u8bed\u97f3\u626c\u58f0\u5668",
  "Mute mic": "\u5173\u95ed\u9ea6\u514b\u98ce",
  "NAVIGATION": "\u754c\u9762\u5bfc\u822a",
  "NEW": "\u65b0",
  "Name": "\u540d\u79f0",
  "Name is required.": "\u540d\u79f0\u4e3a\u5fc5\u586b\u9879\u3002",
  "Name unavailable": "\u540d\u79f0\u4e0d\u53ef\u7528",
  "Narrow": "\u7a84",
  "Navigate to": "\u8df3\u8f6c\u5230",
  "Navigation": "\u5bfc\u822a",
  "Needs Attention": "\u9700\u8981\u5173\u6ce8",
  "Needs Input": "\u9700\u8981\u8f93\u5165",
  "Needs Target": "\u9700\u8981\u76ee\u6807",
  "Needs attention": "\u9700\u8981\u5904\u7406",
  "Needs permission to continue.": "\u9700\u8981\u60a8\u7684\u6743\u9650\u624d\u80fd\u7ee7\u7eed\u3002",
  "Needs re-auth": "\u9700\u8981\u91cd\u65b0\u6388\u6743",
  "Needs reconnect": "\u9700\u8981\u91cd\u65b0\u8fde\u63a5",
  "Needs relaunch": "\u9700\u8981\u91cd\u542f\u751f\u6548",
  "Needs sign-in": "\u9700\u8981\u767b\u5f55",
  "Needs you": "\u7b49\u5f85\u60a8\u5904\u7406",
  "Needs your approval": "\u9700\u8981\u60a8\u7684\u6279\u51c6",
  "Network Access Policy": "\u7f51\u7edc\u8bbf\u95ee\u7b56\u7565",
  "Network Access Rules": "\u7f51\u7edc\u8bbf\u95ee\u89c4\u5219",
  "Network Permissions": "\u7f51\u7edc\u6743\u9650",
  "Network Secret": "\u7f51\u7edc\u5bc6\u94a5",
  "Network access rules": "\u7f51\u7edc\u8bbf\u95ee\u89c4\u5219",
  "Network error. Check your connection and try again.": "\u7f51\u7edc\u9519\u8bef\uff0c\u8bf7\u68c0\u67e5\u7f51\u7edc\u8fde\u63a5\u540e\u91cd\u8bd5\u3002",
  "Network secrets": "\u7f51\u7edc\u5bc6\u94a5",
  "Never": "\u4ece\u4e0d",
  "Never ask": "\u4ece\u4e0d\u8be2\u95ee",
  "New": "\u65b0\u5efa",
  "New Agent": "\u65b0\u5efa\u667a\u80fd\u4f53",
  "New Agent Script": "\u65b0\u5efa\u667a\u80fd\u4f53\u811a\u672c",
  "New Browser": "\u65b0\u5efa\u6d4f\u89c8\u5668",
  "New Conversation": "\u65b0\u5efa\u5bf9\u8bdd",
  "New Conversation Button": "\u65b0\u5efa\u5bf9\u8bdd\u6309\u94ae",
  "New Conversation in Project": "\u5728\u9879\u76ee\u4e2d\u65b0\u5efa\u5bf9\u8bdd",
  "New Conversation in Workspace": "\u5728\u5de5\u4f5c\u533a\u4e2d\u65b0\u5efa\u5bf9\u8bdd",
  "New Coordinator": "\u65b0\u5efa\u534f\u8c03\u8005",
  "New Fig Workspace": "\u65b0\u5efa Fig \u5de5\u4f5c\u533a",
  "New File": "\u65b0\u5efa\u6587\u4ef6",
  "New Folder": "\u65b0\u5efa\u6587\u4ef6\u5939",
  "New Group": "\u65b0\u5efa\u5206\u7ec4",
  "New Personal Agent": "\u65b0\u5efa\u4e2a\u4eba\u667a\u80fd\u4f53",
  "New Preview": "\u65b0\u5efa\u9884\u89c8",
  "New Project": "\u65b0\u5efa\u9879\u76ee",
  "New Remote Project": "\u65b0\u5efa\u8fdc\u7a0b\u9879\u76ee",
  "New Side Question": "\u65b0\u5efa\u652f\u7ebf\u63d0\u95ee",
  "New Tab": "\u65b0\u5efa\u9009\u9879\u5361",
  "New Task": "\u65b0\u5efa\u4efb\u52a1",
  "New Team Agent": "\u65b0\u5efa\u56e2\u961f\u667a\u80fd\u4f53",
  "New Terminal": "\u65b0\u5efa\u7ec8\u7aef",
  "New Terminal Tab": "\u65b0\u5efa\u7ec8\u7aef\u9009\u9879\u5361",
  "New Window": "\u65b0\u5efa\u7a97\u53e3",
  "New Workspace": "\u65b0\u5efa\u5de5\u4f5c\u533a",
  "New Worktree": "\u65b0\u5efa Worktree \u5de5\u4f5c\u6811",
  "New agent": "\u65b0\u5efa\u667a\u80fd\u4f53",
  "New automation": "\u65b0\u5efa\u81ea\u52a8\u5316\u4efb\u52a1",
  "New chats will be grouped by workspace.": "\u65b0\u5bf9\u8bdd\u5c06\u6309\u6240\u5c5e\u5de5\u4f5c\u533a\u81ea\u52a8\u5206\u7ec4\u3002",
  "New conversation": "\u65b0\u5efa\u5bf9\u8bdd",
  "New conversation button": "\u65b0\u5efa\u5bf9\u8bdd\u6309\u94ae\u884c\u4e3a",
  "New hook name": "\u65b0\u94a9\u5b50\u540d\u79f0",
  "New models have been enabled for you!": "\u5df2\u4e3a\u60a8\u5f00\u542f\u65b0\u6a21\u578b\u4f7f\u7528\u6743\u9650\uff01",
  "New secret value": "\u65b0\u5bc6\u94a5\u503c",
  "New tab": "\u65b0\u5efa\u9009\u9879\u5361",
  "New value": "\u65b0\u503c",
  "Next": "\u4e0b\u4e00\u6b65",
  "Next (newer) match (Enter)": "\u4e0b\u4e00\u4e2a\u5339\u914d\u9879 (Enter)",
  "Next (\u2192)": "\u4e0b\u4e00\u4e2a (\u2192)",
  "Next Change": "\u4e0b\u4e00\u4e2a\u53d8\u66f4",
  "Next Match (Enter)": "\u4e0b\u4e00\u4e2a\u5339\u914d\u9879 (Enter)",
  "Next Page": "\u4e0b\u4e00\u9875",
  "Next Side Panel Tab": "\u4e0b\u4e00\u4e2a\u4fa7\u8fb9\u680f\u9009\u9879\u5361",
  "Next card": "\u4e0b\u4e00\u5f20\u5361\u7247",
  "Next match": "\u4e0b\u4e00\u4e2a\u5339\u914d\u9879",
  "Next question": "\u4e0b\u4e00\u4e2a\u95ee\u9898",
  "Next run": "\u4e0b\u6b21\u8fd0\u884c",
  "Next side question": "\u4e0b\u4e00\u6761\u652f\u7ebf\u63d0\u95ee",
  "Next voice": "\u4e0b\u4e00\u4e2a\u97f3\u8272",
  "Next: Review Permissions": "\u4e0b\u4e00\u6b65\uff1a\u5ba1\u6838\u6743\u9650",
  "Nickname": "\u8bbe\u5907\u6635\u79f0",
  "No": "\u5426",
  "No MCP Servers": "\u6682\u65e0 MCP \u670d\u52a1",
  "No MCP servers available.": "\u6682\u65e0\u53ef\u7528 MCP \u670d\u52a1\u3002",
  "No MCP servers configured": "\u672a\u914d\u7f6e\u4efb\u4f55 MCP \u670d\u52a1",
  "No MCP servers installed": "\u672a\u5b89\u88c5\u4efb\u4f55 MCP \u670d\u52a1",
  "No MCP servers yet. Use Add to browse the store.": "\u6682\u65e0 MCP \u670d\u52a1\uff0c\u70b9\u51fb\u201c\u6dfb\u52a0\u201d\u6d4f\u89c8\u5e94\u7528\u5546\u5e97\u3002",
  "No Model Selected": "\u672a\u9009\u62e9\u6a21\u578b",
  "No Models Available": "\u6682\u65e0\u53ef\u7528\u6a21\u578b",
  "No Plugins Available": "\u6682\u65e0\u53ef\u7528\u63d2\u4ef6",
  "No Project": "\u65e0\u9879\u76ee",
  "No Results": "\u65e0\u7ed3\u679c",
  "No active terminals": "\u6682\u65e0\u6d3b\u52a8\u7ec8\u7aef",
  "No active terminals. Click + to create one.": "\u6682\u65e0\u6d3b\u52a8\u7ec8\u7aef\uff0c\u70b9\u51fb + \u65b0\u5efa\u4e00\u4e2a\u3002",
  "No agent is working right now.": "\u5f53\u524d\u6ca1\u6709\u6b63\u5728\u8fd0\u884c\u7684\u667a\u80fd\u4f53\u3002",
  "No agent running": "\u6682\u65e0\u8fd0\u884c\u4e2d\u7684\u667a\u80fd\u4f53",
  "No agents": "\u6682\u65e0\u667a\u80fd\u4f53",
  "No agents running": "\u6682\u65e0\u8fd0\u884c\u4e2d\u7684\u667a\u80fd\u4f53",
  "No answer provided": "\u672a\u63d0\u4f9b\u56de\u7b54",
  "No apps available.": "\u6682\u65e0\u53ef\u7528\u5e94\u7528\u3002",
  "No apps connected yet. Connect one from Marketplace.": "\u5c1a\u672a\u8fde\u63a5\u4efb\u4f55\u5e94\u7528\uff0c\u8bf7\u524d\u5f80\u63d2\u4ef6\u5e02\u573a\u8fde\u63a5\u3002",
  "No archived conversations": "\u6ca1\u6709\u5df2\u5f52\u6863\u7684\u5bf9\u8bdd",
  "No artifacts generated": "\u6682\u65e0\u751f\u6210\u7684\u4ea7\u7269",
  "No background tasks": "\u6682\u65e0\u540e\u53f0\u4efb\u52a1",
  "No branches": "\u6682\u65e0\u5206\u652f",
  "No branches found": "\u672a\u627e\u5230\u5206\u652f",
  "No browser pages open": "\u5c1a\u672a\u6253\u5f00\u4efb\u4f55\u6d4f\u89c8\u5668\u9875\u9762",
  "No bundles available.": "\u6682\u65e0\u53ef\u7528\u5408\u96c6\u5305\u3002",
  "No changes to amend": "\u6ca1\u6709\u53ef\u4fee\u8865\u63d0\u4ea4\u7684\u66f4\u6539",
  "No changes to review": "\u6682\u65e0\u9700\u8981\u5ba1\u9605\u7684\u66f4\u6539",
  "No comments yet": "\u6682\u65e0\u6279\u6ce8",
  "No commit message was generated": "\u672a\u751f\u6210\u63d0\u4ea4\u4fe1\u606f",
  "No commit to amend": "\u6ca1\u6709\u53ef\u4fee\u8865\u7684\u63d0\u4ea4",
  "No commits to push": "\u6ca1\u6709\u53ef\u63a8\u9001\u7684\u63d0\u4ea4",
  "No commits yet": "\u6682\u65e0\u63d0\u4ea4",
  "No compatible devices found.": "\u672a\u627e\u5230\u517c\u5bb9\u8bbe\u5907\u3002",
  "No connectors available in this project": "\u5f53\u524d\u9879\u76ee\u4e2d\u6682\u65e0\u53ef\u7528\u8fde\u63a5\u5668",
  "No content available for this resource": "\u6b64\u8d44\u6e90\u6682\u65e0\u53ef\u663e\u793a\u5185\u5bb9",
  "No conversation": "\u6682\u65e0\u5bf9\u8bdd",
  "No conversations found": "\u672a\u627e\u5230\u76f8\u5173\u5bf9\u8bdd",
  "No conversations yet": "\u6682\u65e0\u5bf9\u8bdd",
  "No custom agents yet.": "\u5c1a\u672a\u521b\u5efa\u81ea\u5b9a\u4e49\u667a\u80fd\u4f53\u3002",
  "No custom flag matches your search.": "\u6ca1\u6709\u5339\u914d\u641c\u7d22\u6761\u4ef6\u7684\u81ea\u5b9a\u4e49\u6807\u5fd7\u3002",
  "No customizations match your search.": "\u6ca1\u6709\u5339\u914d\u641c\u7d22\u6761\u4ef6\u7684\u81ea\u5b9a\u4e49\u914d\u7f6e\u3002",
  "No description available.": "\u6682\u65e0\u63cf\u8ff0\u4fe1\u606f\u3002",
  "No documents": "\u6682\u65e0\u6587\u6863",
  "No environment variables saved for this project yet.": "\u6b64\u9879\u76ee\u5c1a\u672a\u4fdd\u5b58\u4efb\u4f55\u73af\u5883\u53d8\u91cf\u3002",
  "No environments found": "\u672a\u627e\u5230\u73af\u5883",
  "No events recorded": "\u6682\u65e0\u4e8b\u4ef6\u8bb0\u5f55",
  "No events recorded.": "\u6682\u65e0\u4e8b\u4ef6\u8bb0\u5f55\u3002",
  "No file changes": "\u65e0\u6587\u4ef6\u53d8\u66f4",
  "No files changed yet": "\u6682\u65e0\u4fee\u6539\u7684\u6587\u4ef6",
  "No files or folders found": "\u672a\u627e\u5230\u6587\u4ef6\u6216\u6587\u4ef6\u5939",
  "No folder selected": "\u672a\u9009\u62e9\u6587\u4ef6\u5939",
  "No folders added yet.": "\u5c1a\u672a\u6dfb\u52a0\u6587\u4ef6\u5939\u3002",
  "No global environment variables saved yet.": "\u5c1a\u672a\u4fdd\u5b58\u5168\u5c40\u73af\u5883\u53d8\u91cf\u3002",
  "No global network secrets saved yet.": "\u5c1a\u672a\u4fdd\u5b58\u5168\u5c40\u7f51\u7edc\u5bc6\u94a5\u3002",
  "No handlers configured for": "\u5c1a\u672a\u4e3a\u4ee5\u4e0b\u4e8b\u4ef6\u914d\u7f6e\u5904\u7406\u7a0b\u5e8f\uff1a",
  "No hosts in": "\u5176\u4e2d\u6682\u65e0\u4e3b\u673a\uff1a",
  "No instances yet.": "\u6682\u65e0\u5b9e\u4f8b\u3002",
  "No instructions.": "\u6682\u65e0\u6307\u4ee4\u3002",
  "No internet. Agent features may not work.": "\u7f51\u7edc\u672a\u8fde\u63a5\uff0c\u667a\u80fd\u4f53\u529f\u80fd\u53ef\u80fd\u65e0\u6cd5\u6b63\u5e38\u5de5\u4f5c\u3002",
  "No keyboard shortcuts found matching your filter.": "\u6ca1\u6709\u5339\u914d\u7b5b\u9009\u6761\u4ef6\u7684\u5feb\u6377\u952e\u3002",
  "No license available for this project and location": "\u5f53\u524d\u9879\u76ee\u4e0e\u533a\u57df\u4e0b\u65e0\u53ef\u7528\u8bb8\u53ef\u8bc1",
  "No links": "\u6682\u65e0\u94fe\u63a5",
  "No longer active": "\u5df2\u4e0d\u518d\u6d3b\u8dc3",
  "No longer available": "\u5df2\u4e0d\u53ef\u7528",
  "No matches on this page.": "\u5f53\u524d\u9875\u9762\u65e0\u5339\u914d\u7ed3\u679c\u3002",
  "No matching": "\u65e0\u5339\u914d\u9879",
  "No matching conversations": "\u6ca1\u6709\u5339\u914d\u7684\u5bf9\u8bdd",
  "No matching files": "\u65e0\u5339\u914d\u6587\u4ef6",
  "No matching flags": "\u65e0\u5339\u914d\u6807\u5fd7",
  "No matching hosts": "\u6ca1\u6709\u5339\u914d\u7684\u4e3b\u673a",
  "No matching identities": "\u65e0\u5339\u914d\u8eab\u4efd",
  "No matching items": "\u6ca1\u6709\u5339\u914d\u9879",
  "No matching plugins found.": "\u672a\u627e\u5230\u5339\u914d\u7684\u63d2\u4ef6\u3002",
  "No matching project folders. Apply to use the custom URI.": "\u65e0\u5339\u914d\u7684\u9879\u76ee\u6587\u4ef6\u5939\u3002\u5e94\u7528\u540e\u5c06\u76f4\u63a5\u4f7f\u7528\u81ea\u5b9a\u4e49 URI\u3002",
  "No matching repositories": "\u65e0\u5339\u914d\u4ed3\u5e93",
  "No matching resources found.": "\u672a\u627e\u5230\u5339\u914d\u8d44\u6e90\u3002",
  "No matching results": "\u65e0\u5339\u914d\u7ed3\u679c",
  "No message text": "\u65e0\u6d88\u606f\u6587\u672c",
  "No messages matching \u201c": "\u6ca1\u6709\u5339\u914d\u201c",
  "No method available to open MCP config file": "\u6682\u65e0\u53ef\u7528\u7684\u65b9\u6cd5\u6253\u5f00 MCP \u914d\u7f6e\u6587\u4ef6",
  "No mic audio detected": "\u672a\u68c0\u6d4b\u5230\u9ea6\u514b\u98ce\u97f3\u9891",
  "No microphone was found on this machine. Connect or enable an input device and try again.": "\u6b64\u8bbe\u5907\u672a\u68c0\u6d4b\u5230\u9ea6\u514b\u98ce\u3002\u8bf7\u8fde\u63a5\u6216\u542f\u7528\u97f3\u9891\u8f93\u5165\u8bbe\u5907\u540e\u91cd\u8bd5\u3002",
  "No model specified for Battle Mode, falling back to use current selected model": "\u672a\u6307\u5b9a\u5bf9\u6bd4\u6a21\u5f0f\u6a21\u578b\uff0c\u5df2\u56de\u9000\u4f7f\u7528\u5f53\u524d\u6240\u9009\u6a21\u578b",
  "No models are available for your current project or account. Please check your project settings and IAM permissions.": "\u5f53\u524d\u9879\u76ee\u6216\u8d26\u6237\u4e0b\u6682\u65e0\u53ef\u7528\u6a21\u578b\uff0c\u8bf7\u68c0\u67e5\u60a8\u7684\u9879\u76ee\u8bbe\u7f6e\u4e0e IAM \u6743\u9650\u3002",
  "No models available": "\u6682\u65e0\u53ef\u7528\u6a21\u578b",
  "No more older messages": "\u6ca1\u6709\u66f4\u591a\u66f4\u65e9\u7684\u6d88\u606f\u4e86",
  "No network secrets saved for this project yet.": "\u6b64\u9879\u76ee\u5c1a\u672a\u4fdd\u5b58\u4efb\u4f55\u7f51\u7edc\u5bc6\u94a5\u3002",
  "No notebook cells were found.": "\u672a\u627e\u5230 Notebook \u5355\u5143\u683c\u3002",
  "No pinned conversations": "\u6ca1\u6709\u5df2\u7f6e\u9876\u7684\u5bf9\u8bdd",
  "No plugin loads from this folder.": "\u672a\u4ece\u6b64\u6587\u4ef6\u5939\u52a0\u8f7d\u4efb\u4f55\u63d2\u4ef6\u3002",
  "No plugins available": "\u6682\u65e0\u53ef\u7528\u63d2\u4ef6",
  "No plugins available in the marketplace.": "\u63d2\u4ef6\u5e02\u573a\u4e2d\u6682\u65e0\u53ef\u7528\u63d2\u4ef6\u3002",
  "No plugins available.": "\u6682\u65e0\u53ef\u7528\u63d2\u4ef6\u3002",
  "No plugins match your search.": "\u6ca1\u6709\u5339\u914d\u641c\u7d22\u6761\u4ef6\u7684\u63d2\u4ef6\u3002",
  "No previous worktrees": "\u6682\u65e0\u5386\u53f2\u5de5\u4f5c\u6811",
  "No project selected": "\u672a\u9009\u62e9\u9879\u76ee",
  "No project selected or project management not available.": "\u672a\u9009\u62e9\u9879\u76ee\u6216\u9879\u76ee\u7ba1\u7406\u670d\u52a1\u4e0d\u53ef\u7528\u3002",
  "No projects created": "\u5c1a\u672a\u521b\u5efa\u9879\u76ee",
  "No quota information available.": "\u6682\u65e0\u53ef\u7528\u7684\u989d\u5ea6\u4fe1\u606f\u3002",
  "No rate card for this model; showing comparable rates.": "\u6682\u65e0\u8be5\u6a21\u578b\u8d39\u7387\u8868\uff0c\u5f53\u524d\u5c55\u793a\u540c\u7c7b\u6a21\u578b\u53c2\u8003\u8d39\u7387\u3002",
  "No recent downloads": "\u6682\u65e0\u6700\u8fd1\u4e0b\u8f7d\u8bb0\u5f55",
  "No recordings": "\u6682\u65e0\u5f55\u97f3",
  "No repositories found": "\u672a\u627e\u5230\u4ed3\u5e93",
  "No resources added yet.": "\u5c1a\u672a\u6dfb\u52a0\u8d44\u6e90\u3002",
  "No resources available": "\u6682\u65e0\u53ef\u7528\u8d44\u6e90",
  "No results": "\u65e0\u7ed3\u679c",
  "No results found": "\u672a\u627e\u5230\u7ed3\u679c",
  "No runs yet": "\u6682\u65e0\u8fd0\u884c\u8bb0\u5f55",
  "No settings match \u201c": "\u6ca1\u6709\u5339\u914d\u201c",
  "No sign-in needed": "\u65e0\u9700\u767b\u5f55",
  "No sign-in required. This app is ready to use.": "\u65e0\u9700\u767b\u5f55\uff0c\u6b64\u5e94\u7528\u5df2\u53ef\u76f4\u63a5\u9009\u7528\u3002",
  "No sites have cookies in the built-in browser.": "\u5185\u7f6e\u6d4f\u89c8\u5668\u4e2d\u6682\u65e0\u4efb\u4f55\u7ad9\u70b9\u5b58\u50a8\u4e86 Cookie\u3002",
  "No sites match \u201c": "\u6ca1\u6709\u5339\u914d\u201c",
  "No skills available": "\u6682\u65e0\u53ef\u7528\u6280\u80fd",
  "No skills or rules match this filter.": "\u6ca1\u6709\u5339\u914d\u6b64\u7b5b\u9009\u6761\u4ef6\u7684\u6280\u80fd\u6216\u89c4\u5219\u3002",
  "No skills or rules yet.": "\u6682\u65e0\u6280\u80fd\u6216\u89c4\u5219\u3002",
  "No subagents": "\u6682\u65e0\u5b50\u667a\u80fd\u4f53",
  "No subagents running": "\u6682\u65e0\u8fd0\u884c\u4e2d\u7684\u5b50\u667a\u80fd\u4f53",
  "No token data available.": "\u6682\u65e0 Token \u7528\u91cf\u6570\u636e\u3002",
  "No upcoming run.": "\u6682\u65e0\u540e\u7eed\u8ba1\u5212\u8fd0\u884c\u3002",
  "No updates available": "\u5f53\u524d\u5df2\u662f\u6700\u65b0\u7248\u672c\uff0c\u6682\u65e0\u53ef\u7528\u66f4\u65b0",
  "No uploads": "\u6682\u65e0\u4e0a\u4f20\u5185\u5bb9",
  "No uploads found": "\u6682\u65e0\u4e0a\u4f20\u6587\u4ef6",
  "No workspaces open.": "\u672a\u6253\u5f00\u4efb\u4f55\u5de5\u4f5c\u533a\u3002",
  "Non-admin": "\u975e\u7ba1\u7406\u5458",
  "None": "\u65e0",
  "Not Found": "\u672a\u627e\u5230",
  "Not PII/NTK": "\u975e PII/NTK",
  "Not available": "\u4e0d\u53ef\u7528",
  "Not available on your plan": "\u5f53\u524d\u5957\u9910\u4e0d\u53ef\u7528",
  "Not configured": "\u672a\u914d\u7f6e",
  "Not connected": "\u672a\u8fde\u63a5",
  "Not in Project": "\u975e\u9879\u76ee\u5bf9\u8bdd",
  "Not in the list?": "\u4e0d\u5728\u5217\u8868\u4e2d\uff1f",
  "Not on a branch": "\u5f53\u524d\u4e0d\u5728\u4efb\u4f55\u5206\u652f\u4e0a",
  "Not referenced by any feature (": "\u672a\u88ab\u4efb\u4f55\u7279\u6027\u5f00\u5173\u5f15\u7528 (",
  "Not running": "\u672a\u8fd0\u884c",
  "Not scheduled": "\u672a\u8bbe\u7f6e\u5b9a\u65f6",
  "Not secure": "\u4e0d\u5b89\u5168",
  "Not set": "\u672a\u8bbe\u7f6e",
  "Not signed in": "\u672a\u767b\u5f55",
  "Not started": "\u672a\u5f00\u59cb",
  "Not suitable for Best-of-N": "\u4e0d\u9002\u7528\u4e8e\u591a\u8def\u62e9\u4f18",
  "Notebook": "\u7b14\u8bb0\u672c (Notebook)",
  "Notebook cell output": "Notebook \u5355\u5143\u683c\u8f93\u51fa",
  "Notebook viewer": "Notebook \u67e5\u770b\u5668",
  "Nothing in this view": "\u5f53\u524d\u89c6\u56fe\u4e3a\u7a7a",
  "Nothing is always allowed. You'll be asked before this plugin makes changes.": "\u672a\u8bbe\u7f6e\u59cb\u7ec8\u5141\u8bb8\u9879\u3002\u6b64\u63d2\u4ef6\u6267\u884c\u4fee\u6539\u524d\u5c06\u5148\u5411\u60a8\u8be2\u95ee\u3002",
  "Nothing is running right now": "\u5f53\u524d\u6ca1\u6709\u6b63\u5728\u8fd0\u884c\u7684\u4efb\u52a1",
  "Nothing needs your attention right now. New deliverables, docs, and agent updates will appear here.": "\u76ee\u524d\u6ca1\u6709\u9700\u8981\u60a8\u5904\u7406\u7684\u4e8b\u9879\u3002\u65b0\u7684\u4ea4\u4ed8\u7269\u3001\u6587\u6863\u4e0e\u667a\u80fd\u4f53\u52a8\u6001\u5c06\u663e\u793a\u5728\u6b64\u5904\u3002",
  "Nothing said yet": "\u5c1a\u672a\u6709\u8bed\u97f3\u8f93\u5165",
  "Notice": "\u63d0\u793a",
  "Notification Preferences": "\u901a\u77e5\u504f\u597d\u8bbe\u7f6e",
  "Notification Settings": "\u901a\u77e5\u8bbe\u7f6e",
  "Notification settings": "\u901a\u77e5\u8bbe\u7f6e",
  "Notifications": "\u901a\u77e5\u8bbe\u7f6e",
  "Number of hours": "\u95f4\u9694\u5c0f\u65f6\u6570",
  "OK": "\u786e\u5b9a",
  "Offline": "\u79bb\u7ebf",
  "Offloads routine steps to a faster executor. Same quality, fewer tokens used.": "\u5c06\u5e38\u89c4\u6b65\u9aa4\u5206\u6d41\u7ed9\u66f4\u5feb\u7684\u6267\u884c\u5668\u5904\u7406\uff0c\u8d28\u91cf\u4e0d\u53d8\uff0cToken \u6d88\u8017\u66f4\u5c11\u3002",
  "On a schedule": "\u6309\u5b9a\u65f6\u8ba1\u5212",
  "One last thing before getting started...": "\u5f00\u59cb\u524d\u53ea\u9700\u786e\u8ba4\u6700\u540e\u4e00\u6b65...",
  "One last thing before getting started\u2026": "\u5f00\u59cb\u524d\u8fd8\u6709\u6700\u540e\u4e00\u6b65\u2026",
  "One or more, comma-separated": "\u53ef\u586b\u4e00\u9879\u6216\u591a\u9879\uff0c\u4f7f\u7528\u82f1\u6587\u9017\u53f7\u5206\u9694",
  "Online": "\u5728\u7ebf",
  "Only Archived": "\u4ec5\u5df2\u5f52\u6863",
  "Only Automations": "\u4ec5\u81ea\u52a8\u5316\u4efb\u52a1",
  "Only Unread": "\u4ec5\u672a\u8bfb",
  "Only for": "\u4ec5\u9002\u7528\u4e8e",
  "Only staged changes are being committed.": "\u4ec5\u63d0\u4ea4\u5df2\u6682\u5b58\u7684\u66f4\u6539\u3002",
  "Only stored on your machine.": "\u4ec5\u5b58\u50a8\u5728\u60a8\u7684\u672c\u5730\u8bbe\u5907\u4e0a\u3002",
  "Only the conversation will be rewound; your files will be left as-is.": "\u4ec5\u56de\u9000\u5bf9\u8bdd\u8fdb\u5ea6\uff0c\u60a8\u7684\u672c\u5730\u6587\u4ef6\u5c06\u4fdd\u6301\u539f\u6837\u4e0d\u53d8\u3002",
  "Only this conversation uses this preset.": "\u4ec5\u5f53\u524d\u5bf9\u8bdd\u4f7f\u7528\u6b64\u9884\u8bbe\u3002",
  "Open": "\u6253\u5f00",
  "Open Antigravity IDE": "\u6253\u5f00 Antigravity IDE",
  "Open Appearance": "\u6253\u5f00\u5916\u89c2\u8bbe\u7f6e",
  "Open Artifact": "\u6253\u5f00\u4ea7\u7269",
  "Open Blame in Code Search": "\u5728 Code Search \u4e2d\u67e5\u770b\u4ee3\u7801\u8ffd\u6eaf",
  "Open Browser Setup": "\u6253\u5f00\u6d4f\u89c8\u5668\u8bbe\u7f6e",
  "Open Command Palette": "\u6253\u5f00\u547d\u4ee4\u9762\u677f",
  "Open Conversation Picker": "\u6253\u5f00\u5bf9\u8bdd\u9009\u62e9\u5668",
  "Open Conversation in New Tab": "\u5728\u65b0\u9009\u9879\u5361\u4e2d\u6253\u5f00\u5bf9\u8bdd",
  "Open Diff": "\u6253\u5f00\u5dee\u5f02\u5bf9\u6bd4",
  "Open Documentation": "\u6253\u5f00\u5b98\u65b9\u6587\u6863",
  "Open File": "\u6253\u5f00\u6587\u4ef6",
  "Open File Search": "\u6253\u5f00\u6587\u4ef6\u641c\u7d22",
  "Open Folder": "\u6253\u5f00\u6587\u4ef6\u5939",
  "Open Folder (Interactive)": "\u6253\u5f00\u6587\u4ef6\u5939\uff08\u4ea4\u4e92\u5f0f\uff09",
  "Open Google Chrome on the machine running Antigravity.": "\u8bf7\u5728\u8fd0\u884c Antigravity \u7684\u8ba1\u7b97\u673a\u4e0a\u6253\u5f00 Google Chrome\u3002",
  "Open IDE": "\u6253\u5f00 IDE",
  "Open Image in New Tab": "\u5728\u65b0\u9009\u9879\u5361\u4e2d\u6253\u5f00\u56fe\u7247",
  "Open In": "\u6253\u5f00\u65b9\u5f0f",
  "Open Keyboard Shortcuts": "\u6253\u5f00\u5feb\u6377\u952e\u8bbe\u7f6e",
  "Open Link in External Browser": "\u5728\u5916\u90e8\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00\u94fe\u63a5",
  "Open Link in New Tab": "\u5728\u65b0\u9009\u9879\u5361\u4e2d\u6253\u5f00\u94fe\u63a5",
  "Open Logs Folder": "\u6253\u5f00\u65e5\u5fd7\u76ee\u5f55",
  "Open MCP Config": "\u6253\u5f00 MCP \u914d\u7f6e",
  "Open Mermaid diagram preview": "\u6253\u5f00 Mermaid \u56fe\u8868\u9884\u89c8",
  "Open Preferences": "\u6253\u5f00\u504f\u597d\u8bbe\u7f6e",
  "Open Project": "\u6253\u5f00\u9879\u76ee",
  "Open Project Picker": "\u6253\u5f00\u9879\u76ee\u9009\u62e9\u5668",
  "Open Remote Control": "\u6253\u5f00\u8fdc\u7a0b\u63a7\u5236",
  "Open SSH Host": "\u6253\u5f00 SSH \u4e3b\u673a",
  "Open Search": "\u6253\u5f00\u641c\u7d22",
  "Open Settings": "\u6253\u5f00\u8bbe\u7f6e",
  "Open System Browser": "\u6253\u5f00\u7cfb\u7edf\u6d4f\u89c8\u5668",
  "Open System Preferences": "\u6253\u5f00\u7cfb\u7edf\u504f\u597d\u8bbe\u7f6e",
  "Open System Settings \u2197": "\u6253\u5f00\u7cfb\u7edf\u8bbe\u7f6e \u2197",
  "Open Tabs": "\u5df2\u6253\u5f00\u9009\u9879\u5361",
  "Open Terminal": "\u6253\u5f00\u7ec8\u7aef",
  "Open Trajectory Debug View": "\u6253\u5f00\u8f68\u8ff9\u8c03\u8bd5\u89c6\u56fe",
  "Open URL": "\u6253\u5f00 URL",
  "Open Workspace": "\u6253\u5f00\u5de5\u4f5c\u533a",
  "Open Workspace Selector": "\u6253\u5f00\u5de5\u4f5c\u533a\u9009\u62e9\u5668",
  "Open a merge request": "\u521b\u5efa Merge Request",
  "Open a pull request": "\u521b\u5efa Pull Request",
  "Open browser screenshot": "\u67e5\u770b\u6d4f\u89c8\u5668\u622a\u56fe",
  "Open conversation": "\u6253\u5f00\u5bf9\u8bdd",
  "Open doc": "\u6253\u5f00\u6587\u6863",
  "Open extracted DOM in editor": "\u5728\u7f16\u8f91\u5668\u4e2d\u6253\u5f00\u63d0\u53d6\u7684 DOM",
  "Open image preview": "\u6253\u5f00\u56fe\u7247\u9884\u89c8",
  "Open in Antigravity IDE": "\u5728 Antigravity IDE \u4e2d\u6253\u5f00",
  "Open in Built-in Browser": "\u5728\u5185\u7f6e\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00",
  "Open in Cider": "\u5728 Cider \u4e2d\u6253\u5f00",
  "Open in Code Search": "\u5728 Code Search \u4e2d\u6253\u5f00",
  "Open in External Browser": "\u5728\u5916\u90e8\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00",
  "Open in External Editor": "\u5728\u5916\u90e8\u7f16\u8f91\u5668\u4e2d\u6253\u5f00",
  "Open in Hub": "\u5728\u4e2d\u5fc3\u9762\u677f\u4e2d\u6253\u5f00",
  "Open in New Tab": "\u5728\u65b0\u9009\u9879\u5361\u4e2d\u6253\u5f00",
  "Open in New Window": "\u5728\u65b0\u7a97\u53e3\u4e2d\u6253\u5f00",
  "Open in Notebook View": "\u5728 Notebook \u89c6\u56fe\u4e2d\u6253\u5f00",
  "Open in Remote": "\u5728\u8fdc\u7a0b\u4e2d\u6253\u5f00",
  "Open in Remote Control": "\u5728\u8fdc\u7a0b\u63a7\u5236\u4e2d\u6253\u5f00",
  "Open in Side Pane": "\u5728\u4fa7\u8fb9\u680f\u4e2d\u6253\u5f00",
  "Open in Side Panel": "\u5728\u4fa7\u8fb9\u680f\u4e2d\u6253\u5f00",
  "Open in Tab": "\u5728\u9009\u9879\u5361\u4e2d\u6253\u5f00",
  "Open in Terminal": "\u5728\u7ec8\u7aef\u4e2d\u6253\u5f00",
  "Open in VS Code": "\u5728 VS Code \u4e2d\u6253\u5f00",
  "Open in external browser": "\u5728\u5916\u90e8\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00",
  "Open in full conversation": "\u5728\u5b8c\u6574\u5bf9\u8bdd\u4e2d\u6253\u5f00",
  "Open in new tab": "\u5728\u65b0\u9009\u9879\u5361\u4e2d\u6253\u5f00",
  "Open in side pane": "\u5728\u4fa7\u680f\u7a97\u683c\u4e2d\u6253\u5f00",
  "Open in tab": "\u5728\u9009\u9879\u5361\u4e2d\u6253\u5f00",
  "Open link": "\u6253\u5f00\u94fe\u63a5",
  "Open linked conversation": "\u6253\u5f00\u5173\u8054\u5bf9\u8bdd",
  "Open links in": "\u94fe\u63a5\u6253\u5f00\u65b9\u5f0f",
  "Open on another device": "\u5728\u5176\u4ed6\u8bbe\u5907\u4e0a\u6253\u5f00",
  "Open on phone": "\u5728\u624b\u673a\u4e0a\u6253\u5f00",
  "Open parent": "\u6253\u5f00\u7236\u5bf9\u8bdd",
  "Open parent conversation": "\u6253\u5f00\u7236\u5bf9\u8bdd",
  "Open plugin page": "\u6253\u5f00\u63d2\u4ef6\u8be6\u60c5\u9875",
  "Open project settings": "\u6253\u5f00\u9879\u76ee\u8bbe\u7f6e",
  "Open search in external browser": "\u5728\u5916\u90e8\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00\u641c\u7d22",
  "Open settings menu": "\u6253\u5f00\u8bbe\u7f6e\u83dc\u5355",
  "Open side-by-side view": "\u6253\u5f00\u5e76\u6392\u5bf9\u6bd4\u89c6\u56fe",
  "Open skill page": "\u6253\u5f00\u6280\u80fd\u8be6\u60c5\u9875",
  "Open the change": "\u6253\u5f00\u8be5\u66f4\u6539",
  "Open the page in system browser": "\u5728\u7cfb\u7edf\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00\u6b64\u9875\u9762",
  "Open thread": "\u6253\u5f00\u4e3b\u9898\u4e32",
  "Open video preview": "\u6253\u5f00\u89c6\u9891\u9884\u89c8",
  "Open with": "\u6253\u5f00\u65b9\u5f0f",
  "Open workspace": "\u6253\u5f00\u5de5\u4f5c\u533a",
  "Open workspaces": "\u6253\u5f00\u5de5\u4f5c\u533a",
  "Open \u2197": "\u6253\u5f00 \u2197",
  "Opened URL in Browser": "\u5df2\u5728\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00 URL",
  "Opened browser": "\u5df2\u6253\u5f00\u6d4f\u89c8\u5668",
  "Opening URL in Browser": "\u6b63\u5728\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00 URL",
  "Opening page": "\u6b63\u5728\u6253\u5f00\u9875\u9762",
  "Operating system": "\u64cd\u4f5c\u7cfb\u7edf",
  "Optimize the interface and terminal output for screen readers.": "\u9488\u5bf9\u5c4f\u5e55\u9605\u8bfb\u5668\u4f18\u5316\u754c\u9762\u53ca\u7ec8\u7aef\u8f93\u51fa\u3002",
  "Optimized for you": "\u4e3a\u60a8\u4f18\u5316\u63a8\u8350",
  "Optional": "\u53ef\u9009",
  "Optional boolean filter": "\u53ef\u9009\u5e03\u5c14\u7b5b\u9009\u8868\u8fbe\u5f0f",
  "Optional branch or ref used when creating a new Cog workspace (defaults to main if unset).": "\u521b\u5efa\u65b0 Cog \u5de5\u4f5c\u533a\u65f6\u4f7f\u7528\u7684\u53ef\u9009\u5206\u652f\u6216\u5f15\u7528\uff08\u82e5\u672a\u8bbe\u7f6e\u5219\u9ed8\u8ba4\u4f7f\u7528 main\uff09\u3002",
  "Options": "\u9009\u9879",
  "Orchestrator": "\u7f16\u6392\u5668",
  "Orchestrator Model": "\u7f16\u6392\u6a21\u578b",
  "Orchestrator Settings": "\u7f16\u6392\u5668\u8bbe\u7f6e",
  "Orchestrator model selection": "\u7f16\u6392\u5668\u6a21\u578b\u9009\u62e9",
  "Org recommended": "\u7ec4\u7ec7\u63a8\u8350",
  "Org required": "\u7ec4\u7ec7\u5f3a\u5236\u8981\u6c42",
  "Organization Allowed Domains (Read-Only)": "\u7ec4\u7ec7\u5141\u8bb8\u7684\u57df\u540d\uff08\u53ea\u8bfb\uff09",
  "Organization MCP Allowlist (Read-Only)": "\u7ec4\u7ec7 MCP \u5141\u8bb8\u5217\u8868\uff08\u53ea\u8bfb\uff09",
  "Organization prepaid wallet is empty": "\u7ec4\u7ec7\u9884\u4ed8\u94b1\u5305\u4f59\u989d\u5df2\u7a7a",
  "Organizations": "\u7ec4\u7ec7",
  "Other": "\u5176\u4ed6",
  "Other (write your answer)": "\u5176\u4ed6\uff08\u81ea\u884c\u586b\u5199\u56de\u7b54\uff09",
  "Other Customizations": "\u5176\u4ed6\u81ea\u5b9a\u4e49\u914d\u7f6e",
  "Other License": "\u5176\u4ed6\u8bb8\u53ef\u8bc1",
  "Other conversation": "\u5176\u4ed6\u5bf9\u8bdd",
  "Other credentials stay on this machine.": "\u5176\u4ed6\u51ed\u636e\u4ec5\u4fdd\u7559\u5728\u672c\u5730\u8bbe\u5907\u4e0a\u3002",
  "Other sign-in options": "\u5176\u4ed6\u767b\u5f55\u65b9\u5f0f",
  "Our servers are experiencing high traffic right now, please try again in a minute.": "\u670d\u52a1\u5668\u5f53\u524d\u6d41\u91cf\u8f83\u9ad8\uff0c\u8bf7\u7a0d\u7b49\u4e00\u5206\u949f\u540e\u518d\u8bd5\u3002",
  "Output": "\u8f93\u51fa",
  "Output:": "\u8f93\u51fa\uff1a",
  "Outside of Project": "\u9879\u76ee\u8303\u56f4\u4e4b\u5916",
  "Outside of folders file access policy": "\u5de5\u4f5c\u76ee\u5f55\u5916\u7684\u6587\u4ef6\u8bbf\u95ee\u7b56\u7565",
  "Override feature environment": "\u8986\u5199\u7279\u6027\u95e8\u63a7\u73af\u5883",
  "Overview": "\u6982\u89c8",
  "Owner": "\u6240\u6709\u8005",
  "PDF attachment": "PDF \u9644\u4ef6",
  "PDF file size exceeds 10MB limit": "PDF \u6587\u4ef6\u5927\u5c0f\u8d85\u8fc7 10 MB \u4e0a\u9650",
  "PDF viewer": "PDF \u67e5\u770b\u5668",
  "PR details unavailable": "PR \u8be6\u60c5\u4e0d\u53ef\u7528",
  "Page contents": "\u9875\u9762\u5185\u5bb9",
  "Page title:": "\u9875\u9762\u6807\u9898\uff1a",
  "Paid Pro": "\u4ed8\u8d39 Pro \u7248",
  "Pan": "\u5e73\u79fb",
  "Parent Conversation": "\u7236\u5bf9\u8bdd",
  "Parent conversation": "\u7236\u5bf9\u8bdd",
  "Parent thread": "\u7236\u5bf9\u8bdd\u4e3b\u9898",
  "Parent workspace not found for this battle.": "\u672a\u627e\u5230\u6b64\u5bf9\u6bd4\u6d4b\u8bd5\u7684\u7236\u5de5\u4f5c\u533a\u3002",
  "Parse .env": "\u89e3\u6790 .env",
  "Passkeys": "\u901a\u884c\u5bc6\u94a5",
  "Password Prompt Blocked": "\u5df2\u62e6\u622a\u5bc6\u7801\u8f93\u5165\u63d0\u793a",
  "Paste": "\u7c98\u8d34",
  "Paste .env": "\u7c98\u8d34 .env",
  "Paste .env entries": "\u7c98\u8d34 .env \u914d\u7f6e\u9879",
  "Paste a code instead": "\u6539\u7528\u7c98\u8d34\u6388\u6743\u7801",
  "Paste a single KEY=VALUE line or fill fields below": "\u7c98\u8d34\u5355\u884c KEY=VALUE\uff0c\u6216\u5728\u4e0b\u65b9\u586b\u5199\u5b57\u6bb5",
  "Paste and Match Style": "\u7c98\u8d34\u5e76\u5339\u914d\u6837\u5f0f",
  "Paste auth code": "\u7c98\u8d34\u6388\u6743\u7801",
  "Paste authorization code": "\u7c98\u8d34\u6388\u6743\u7801",
  "Paste code": "\u7c98\u8d34\u4ee3\u7801/\u6388\u6743\u7801",
  "Paste new key": "\u7c98\u8d34\u65b0\u5bc6\u94a5",
  "Paste secret key (hidden after saving)": "\u7c98\u8d34\u5bc6\u94a5\uff08\u4fdd\u5b58\u540e\u81ea\u52a8\u9690\u85cf\uff09",
  "Paste the code shown after you sign in.": "\u8bf7\u7c98\u8d34\u767b\u5f55\u540e\u9875\u9762\u663e\u793a\u7684\u6388\u6743\u7801\u3002",
  "Path copied!": "\u8def\u5f84\u5df2\u590d\u5236\uff01",
  "Pause": "\u6682\u505c",
  "Pause (k)": "\u6682\u505c (k)",
  "Pause this agent; it keeps its place and streams. Resume to continue.": "\u6682\u505c\u6b64\u667a\u80fd\u4f53\uff1b\u5b83\u5c06\u4fdd\u7559\u5f53\u524d\u8fdb\u5ea6\u4e0e\u8f93\u51fa\u6d41\uff0c\u6062\u590d\u540e\u53ef\u7ee7\u7eed\u6267\u884c\u3002",
  "Paused": "\u5df2\u6682\u505c",
  "Paused.": "\u5df2\u6682\u505c\u3002",
  "Paused. Resume it to schedule the next run.": "\u5df2\u6682\u505c\u3002\u6062\u590d\u540e\u5c06\u91cd\u65b0\u6392\u671f\u4e0b\u6b21\u8fd0\u884c\u3002",
  "Pay As You Go": "\u6309\u91cf\u4ed8\u8d39",
  "Pay only for the tokens you use, billed through Gemini platform.": "\u4ec5\u6309\u5b9e\u9645\u4f7f\u7528\u7684 Token \u8ba1\u8d39\uff0c\u901a\u8fc7 Gemini \u5e73\u53f0\u7ed3\u7b97\u3002",
  "Payload:": "\u8f7d\u8377\uff1a",
  "Payments, CRM, accounting, data, identity, customer support, marketing, and workflow automation.": "\u6db5\u76d6\u652f\u4ed8\u3001CRM\u3001\u8d22\u52a1\u3001\u6570\u636e\u3001\u8eab\u4efd\u8ba4\u8bc1\u3001\u5ba2\u6237\u652f\u6301\u3001\u8425\u9500\u53ca\u5de5\u4f5c\u6d41\u81ea\u52a8\u5316\u3002",
  "Pending": "\u5f85\u5904\u7406",
  "Pending Review": "\u7b49\u5f85\u5ba1\u6838\u4e2d",
  "Pending \u00b7 WIP or no reviewers assigned": "\u5f85\u5904\u7406 \u00b7 \u5f00\u53d1\u4e2d\u6216\u5c1a\u672a\u6307\u6d3e\u5ba1\u9605\u8005",
  "Permanently delete": "\u6c38\u4e45\u5220\u9664",
  "Permanently delete your remote conversations, projects, scheduled tasks, connected plugins and settings. Data in the desktop app and your Google account are not affected.": "\u6c38\u4e45\u5220\u9664\u60a8\u7684\u8fdc\u7a0b\u5bf9\u8bdd\u3001\u9879\u76ee\u3001\u5b9a\u65f6\u4efb\u52a1\u3001\u5df2\u8fde\u63a5\u63d2\u4ef6\u548c\u8bbe\u7f6e\u3002\u684c\u9762\u5ba2\u6237\u7aef\u53ca\u60a8 Google \u8d26\u6237\u4e2d\u7684\u6570\u636e\u4e0d\u53d7\u5f71\u54cd\u3002",
  "Permission": "\u6743\u9650",
  "Permission Details": "\u6743\u9650\u8be6\u60c5",
  "Permission Settings": "\u6743\u9650\u8bbe\u7f6e",
  "Permission decision": "\u6743\u9650\u51b3\u7b56",
  "Permission denied": "\u6743\u9650\u4e0d\u8db3",
  "Permission preset": "\u6743\u9650\u9884\u8bbe",
  "Permissions": "\u6743\u9650\u63a7\u5236",
  "Permissions cannot be changed while the agent is running": "\u667a\u80fd\u4f53\u8fd0\u884c\u671f\u95f4\u65e0\u6cd5\u66f4\u6539\u6743\u9650",
  "Permissive Mode": "\u5bbd\u677e\u4fe1\u4efb\u6a21\u5f0f",
  "Pick a model to change it.": "\u9009\u62e9\u4e00\u4e2a\u6a21\u578b\u4ee5\u8fdb\u884c\u5207\u6362\u3002",
  "Pick at most 2 reasons": "\u6700\u591a\u9009\u62e9 2 \u4e2a\u539f\u56e0",
  "Pick one of these themes under Preset in Settings > Appearance.": "\u53ef\u5728\u201c\u8bbe\u7f6e > \u5916\u89c2\u201d\u7684\u9884\u8bbe\u4e2d\u9009\u62e9\u4ee5\u4e0b\u4e3b\u9898\u4e4b\u4e00\u3002",
  "Pick this back up...": "\u7ee7\u7eed\u4e0a\u6b21\u672a\u5b8c\u6210\u7684\u5de5\u4f5c...",
  "Pick this back up\u2026": "\u7ee7\u7eed\u6062\u590d\u6b64\u4efb\u52a1\u2026",
  "Pick up this remote conversation on your phone or in any browser. Scan the QR code or open the link below.": "\u5728\u624b\u673a\u6216\u4efb\u610f\u6d4f\u89c8\u5668\u4e2d\u7ee7\u7eed\u6b64\u8fdc\u7a0b\u5bf9\u8bdd\u3002\u8bf7\u626b\u63cf\u4e8c\u7ef4\u7801\u6216\u6253\u5f00\u4e0b\u65b9\u94fe\u63a5\u3002",
  "Pick \u2192": "\u9009\u62e9 \u2192",
  "Pin": "\u7f6e\u9876",
  "Pin / Unpin Conversation": "\u7f6e\u9876/\u53d6\u6d88\u7f6e\u9876\u5bf9\u8bdd",
  "Pin Conversation": "\u7f6e\u9876\u5bf9\u8bdd",
  "Pin Tab": "\u56fa\u5b9a\u9009\u9879\u5361",
  "Pin This Conversation": "\u7f6e\u9876\u6b64\u5bf9\u8bdd",
  "Pin conversation": "\u7f6e\u9876\u5bf9\u8bdd",
  "Pin to top": "\u7f6e\u9876\u5230\u9876\u90e8",
  "Pinned": "\u5df2\u7f6e\u9876",
  "Pinned Actions": "\u5e38\u7528\u64cd\u4f5c",
  "Pinned Conversations": "\u7f6e\u9876\u5bf9\u8bdd",
  "Plan": "\u8ba2\u9605\u65b9\u6848",
  "Plan carefully before executing a task": "\u5728\u6267\u884c\u590d\u6742\u4efb\u52a1\u524d\uff0c\u8fdb\u884c\u4e25\u5bc6\u7ec6\u81f4\u7684\u5206\u6b65\u89c4\u5212",
  "Plan carefully before executing a task.": "\u5728\u6267\u884c\u590d\u6742\u4efb\u52a1\u524d\uff0c\u8fdb\u884c\u4e25\u5bc6\u7ec6\u81f4\u7684\u5206\u6b65\u89c4\u5212\u3002",
  "Plan upgrade required": "\u9700\u8981\u5347\u7ea7\u8ba2\u9605\u65b9\u6848",
  "Plan work, track issues, sign documents, and manage your notes and files.": "\u89c4\u5212\u5de5\u4f5c\u3001\u8ffd\u8e2a\u95ee\u9898\u3001\u7b7e\u7f72\u6587\u6863\u5e76\u7ba1\u7406\u60a8\u7684\u7b14\u8bb0\u4e0e\u6587\u4ef6\u3002",
  "Planning...": "\u89c4\u5212\u4e2d...",
  "Planning\u2026": "\u89c4\u5212\u4e2d\u2026",
  "Plans the work, makes design decisions, and reviews the result. Pick a top-tier model. You can also pick one per conversation from the Orchestrator row in the model menu.": "\u8d1f\u8d23\u89c4\u5212\u4efb\u52a1\u3001\u505a\u51fa\u8bbe\u8ba1\u51b3\u7b56\u5e76\u5ba1\u67e5\u7ed3\u679c\uff0c\u5efa\u8bae\u9009\u62e9\u9876\u5c16\u6a21\u578b\u3002\u60a8\u4e5f\u53ef\u4ee5\u5728\u6a21\u578b\u83dc\u5355\u7684\u7f16\u6392\u5668\u884c\u4e2d\u4e3a\u5355\u6b21\u5bf9\u8bdd\u5355\u72ec\u6307\u5b9a\u3002",
  "Platform Token": "\u5e73\u53f0\u4ee4\u724c",
  "Play": "\u64ad\u653e",
  "Play (k)": "\u64ad\u653e (k)",
  "Play a sound when your action is needed or the agent finishes.": "\u5728\u9700\u8981\u60a8\u64cd\u4f5c\u6216\u667a\u80fd\u4f53\u5b8c\u6210\u4efb\u52a1\u65f6\u64ad\u653e\u63d0\u793a\u97f3\u3002",
  "Playback available": "\u652f\u6301\u56de\u653e",
  "Playback speed (< / >)": "\u64ad\u653e\u500d\u901f (< / >)",
  "Please describe the feature you'd like to see. The more detailed the requirements, the easier it will be for our team to incorporate your ideas. Some helpful information includes:": "\u8bf7\u8be6\u7ec6\u63cf\u8ff0\u60a8\u5e0c\u671b\u589e\u52a0\u7684\u65b0\u529f\u80fd\u3002\u9700\u6c42\u8d8a\u5177\u4f53\uff0c\u6211\u4eec\u7684\u56e2\u961f\u5c31\u8d8a\u5bb9\u6613\u91c7\u7eb3\u548c\u5b9e\u73b0\u3002\u5efa\u8bae\u5305\u542b\u4ee5\u4e0b\u4fe1\u606f\uff1a",
  "Please describe the issue in detail. The more actionable your feedback, the quicker our team can address your request. Some helpful information includes:": "\u8bf7\u8be6\u7ec6\u63cf\u8ff0\u9047\u5230\u7684\u95ee\u9898\u3002\u4fe1\u606f\u8d8a\u5177\u4f53\u660e\u786e\uff0c\u56e2\u961f\u5c31\u80fd\u8d8a\u5feb\u5b9a\u4f4d\u5e76\u89e3\u51b3\u3002\u5efa\u8bae\u5305\u542b\u4ee5\u4e0b\u5185\u5bb9\uff1a",
  "Please describe your auth or billing issue. More details will help our support team resolve your issue quicker. Some helpful information includes:": "\u8bf7\u63cf\u8ff0\u60a8\u9047\u5230\u7684\u8ba4\u8bc1\u6216\u8d26\u5355\u95ee\u9898\u3002\u63d0\u4f9b\u8be6\u7ec6\u4fe1\u606f\u6709\u52a9\u4e8e\u652f\u6301\u56e2\u961f\u66f4\u5feb\u4e3a\u60a8\u89e3\u51b3\u3002\u5efa\u8bae\u5305\u542b\uff1a",
  "Please fill out all required values to continue.": "\u8bf7\u586b\u5199\u6240\u6709\u5fc5\u586b\u9879\u4ee5\u7ee7\u7eed\u3002",
  "Please list the steps to reproduce the issue": "\u8bf7\u5217\u51fa\u590d\u73b0\u8be5\u95ee\u9898\u7684\u64cd\u4f5c\u6b65\u9aa4",
  "Please provide a more detailed description (at least 10 characters).": "\u8bf7\u63d0\u4f9b\u66f4\u8be6\u7ec6\u7684\u63cf\u8ff0\uff08\u81f3\u5c11 10 \u4e2a\u5b57\u7b26\uff09\u3002",
  "Please provide more detailed steps to reproduce (at least 5 characters).": "\u8bf7\u63d0\u4f9b\u66f4\u8be6\u7ec6\u7684\u590d\u73b0\u6b65\u9aa4\uff08\u81f3\u5c11 5 \u4e2a\u5b57\u7b26\uff09\u3002",
  "Please sign in using the Antigravity sidebar panel to view this page.": "\u8bf7\u901a\u8fc7 Antigravity \u4fa7\u8fb9\u680f\u9762\u677f\u767b\u5f55\u540e\u518d\u67e5\u770b\u6b64\u9875\u9762\u3002",
  "Please try again later": "\u8bf7\u7a0d\u540e\u518d\u8bd5",
  "Please verify your account to continue using": "\u8bf7\u5148\u9a8c\u8bc1\u60a8\u7684\u8d26\u6237\u4ee5\u7ee7\u7eed\u4f7f\u7528\uff1a",
  "Please verify your account, then sign in again to continue. Learn more by visiting our": "\u8bf7\u5b8c\u6210\u8d26\u6237\u9a8c\u8bc1\u540e\u91cd\u65b0\u767b\u5f55\u4ee5\u7ee7\u7eed\u3002\u4e86\u89e3\u66f4\u591a\u8bf7\u53c2\u9605\u6211\u4eec\u7684",
  "Plugin": "\u63d2\u4ef6",
  "Plugin Operation Error:": "\u63d2\u4ef6\u64cd\u4f5c\u9519\u8bef\uff1a",
  "Plugin details": "\u63d2\u4ef6\u8be6\u60c5",
  "Plugin disabled": "\u63d2\u4ef6\u5df2\u7981\u7528",
  "Plugin installation is not available.": "\u6682\u4e0d\u652f\u6301\u5b89\u88c5\u63d2\u4ef6\u3002",
  "Plugin metadata": "\u63d2\u4ef6\u5143\u6570\u636e",
  "Plugin permissions": "\u63d2\u4ef6\u6743\u9650",
  "Plugin removal is not available.": "\u6682\u4e0d\u652f\u6301\u5378\u8f7d\u63d2\u4ef6\u3002",
  "Plugin update required": "\u9700\u8981\u66f4\u65b0\u63d2\u4ef6",
  "Plugin:": "\u63d2\u4ef6\uff1a",
  "Plugins": "\u63d2\u4ef6",
  "Plugins Options": "\u63d2\u4ef6\u9009\u9879",
  "Plugins are disabled by your organization.": "\u60a8\u7684\u7ec4\u7ec7\u5df2\u7981\u7528\u63d2\u4ef6\u529f\u80fd\u3002",
  "Plugins are packaged collections of skills and MCPs to help the Agent": "\u63d2\u4ef6\u662f\u6253\u5305\u96c6\u6210\u7684\u6280\u80fd\u4e0e MCP \u670d\u52a1\u5408\u96c6\uff0c\u7528\u4e8e\u5e2e\u52a9\u667a\u80fd\u4f53",
  "Plugins are packaged collections of skills and MCPs to help the Agent in": "\u63d2\u4ef6\u662f\u5c06\u6280\u80fd (Skills) \u4e0e MCP \u5de5\u5177\u6253\u5305\u7684\u6269\u5c55\u5408\u96c6\uff0c\u7528\u4e8e\u5e2e\u52a9\u667a\u80fd\u4f53\u5904\u7406",
  "Plugins are unavailable until your organization's policy loads.": "\u7ec4\u7ec7\u7b56\u7565\u52a0\u8f7d\u5b8c\u6210\u524d\u6682\u65e0\u6cd5\u4f7f\u7528\u63d2\u4ef6\u3002",
  "Post": "\u53d1\u5e03",
  "Post Invocation": "\u8c03\u7528\u540e",
  "Post Tool Use": "\u5de5\u5177\u8c03\u7528\u540e",
  "Posting...": "\u6b63\u5728\u53d1\u5e03...",
  "Posting\u2026": "\u6b63\u5728\u53d1\u5e03\u2026",
  "Powered by Gemini Live \u00b7": "\u7531 Gemini Live \u63d0\u4f9b\u6280\u672f\u652f\u6301 \u00b7",
  "Pre Invocation": "\u8c03\u7528\u524d",
  "Pre Tool Use": "\u5de5\u5177\u8c03\u7528\u524d",
  "Predict the functional impact of a genomic variant": "\u9884\u6d4b\u57fa\u56e0\u7ec4\u53d8\u5f02\u7684\u529f\u80fd\u5f71\u54cd",
  "Preferences": "\u9996\u9009\u9879",
  "Preparing download...": "\u6b63\u5728\u51c6\u5907\u4e0b\u8f7d\u2026",
  "Presence Penalty": "\u5b58\u5728\u60e9\u7f5a",
  "Preset": "\u9884\u8bbe",
  "Press Cmd+Enter to send, Enter for a new line.": "\u6309 Cmd+Enter \u53d1\u9001\uff0c\u6309 Enter \u6362\u884c\u3002",
  "Press Ctrl+Enter to send, Enter for a new line.": "\u6309 Ctrl+Enter \u53d1\u9001\uff0c\u6309 Enter \u6362\u884c\u3002",
  "Press Enter to send, Shift+Enter for a new line.": "\u6309 Enter \u53d1\u9001\uff0cShift+Enter \u6362\u884c\u3002",
  "Press keys...": "\u8bf7\u6309\u4e0b\u5feb\u6377\u952e...",
  "Press keys\u2026": "\u8bf7\u6309\u4e0b\u5feb\u6377\u952e\u2026",
  "Pressed": "\u5df2\u6309\u4e0b",
  "Pressing": "\u6b63\u5728\u6309\u952e",
  "Pressing key": "\u6b63\u5728\u6309\u952e",
  "Prevent Sleep": "\u9632\u6b62\u7cfb\u7edf\u4f11\u7720",
  "Prevent sleep": "\u9632\u6b62\u7cfb\u7edf\u4f11\u7720",
  "Prevent the computer from sleeping while the app is running.": "\u5e94\u7528\u8fd0\u884c\u671f\u95f4\u963b\u6b62\u7535\u8111\u8fdb\u5165\u4f11\u7720\u72b6\u6001\u3002",
  "Preview": "\u9884\u89c8",
  "Preview disabled (experiment off)": "\u9884\u89c8\u5df2\u7981\u7528\uff08\u5b9e\u9a8c\u7279\u6027\u672a\u5f00\u542f\uff09",
  "Preview is not available for this file type.": "\u6682\u4e0d\u652f\u6301\u9884\u89c8\u6b64\u6587\u4ef6\u7c7b\u578b\u3002",
  "Preview unavailable": "\u9884\u89c8\u4e0d\u53ef\u7528",
  "Previous": "\u4e0a\u4e00\u4e2a",
  "Previous (older) match (Shift+Enter)": "\u4e0a\u4e00\u4e2a\u5339\u914d\u9879 (Shift+Enter)",
  "Previous (\u2190)": "\u4e0a\u4e00\u4e2a (\u2190)",
  "Previous Change": "\u4e0a\u4e00\u4e2a\u53d8\u66f4",
  "Previous Match (Shift+Enter)": "\u4e0a\u4e00\u4e2a\u5339\u914d\u9879 (Shift+Enter)",
  "Previous Page": "\u4e0a\u4e00\u9875",
  "Previous Side Panel Tab": "\u4e0a\u4e00\u4e2a\u4fa7\u8fb9\u680f\u9009\u9879\u5361",
  "Previous Worktrees": "\u5386\u53f2\u5de5\u4f5c\u6811",
  "Previous card": "\u4e0a\u4e00\u5f20\u5361\u7247",
  "Previous chats live under a deprecated Google3 Project": "\u5386\u53f2\u5bf9\u8bdd\u76ee\u524d\u4f4d\u4e8e\u5df2\u5f03\u7528\u7684 Google3 \u9879\u76ee\u4e0b",
  "Previous match": "\u4e0a\u4e00\u4e2a\u5339\u914d\u9879",
  "Previous question": "\u4e0a\u4e00\u9898",
  "Previous side question": "\u4e0a\u4e00\u6761\u652f\u7ebf\u63d0\u95ee",
  "Previous voice": "\u4e0a\u4e00\u4e2a\u97f3\u8272",
  "Pricing is based on public API pricing": "\u8ba1\u8d39\u57fa\u4e8e\u516c\u5f00 API \u5b9a\u4ef7",
  "Print telemetry to the console": "\u5c06\u9065\u6d4b\u6570\u636e\u8f93\u51fa\u5230\u63a7\u5236\u53f0",
  "Privacy Notice": "\u9690\u79c1\u58f0\u660e",
  "Privacy Policy": "\u9690\u79c1\u653f\u7b56",
  "Privacy Settings": "\u9690\u79c1\u8bbe\u7f6e",
  "Proceed": "\u7ee7\u7eed",
  "Proceed Anyway": "\u5f3a\u5236\u7ee7\u7eed",
  "Proceed in Sandbox": "\u5728\u6c99\u76d2\u4e2d\u81ea\u52a8\u6267\u884c",
  "Proceed to": "\u524d\u5f80",
  "Proceed with Plan": "\u6309\u6b64\u8ba1\u5212\u7ee7\u7eed",
  "Proceed with implementation plan": "\u7ee7\u7eed\u6267\u884c\u5b9e\u73b0\u8ba1\u5212",
  "Proceeded with": "\u5df2\u7ee7\u7eed\u6267\u884c",
  "Process Error": "\u8fdb\u7a0b\u9519\u8bef",
  "Process exited with an error": "\u8fdb\u7a0b\u5f02\u5e38\u9000\u51fa",
  "Processing": "\u6b63\u5728\u5904\u7406",
  "Productivity & Project Management": "\u6548\u7387\u4e0e\u9879\u76ee\u7ba1\u7406",
  "Prohibited Use Policy": "\u7981\u6b62\u4f7f\u7528\u653f\u7b56",
  "Project": "\u9879\u76ee",
  "Project + Worktree": "\u9879\u76ee + \u5de5\u4f5c\u6811",
  "Project 4K": "\u7cbe\u7b80\u6a21\u5f0f",
  "Project 4K interface without developer tooling.": "\u4e0d\u542b\u5f00\u53d1\u8005\u5de5\u5177\u7684\u7cbe\u7b80\u754c\u9762\u3002",
  "Project Agent": "\u9879\u76ee\u667a\u80fd\u4f53",
  "Project Folders": "\u9879\u76ee\u6587\u4ef6\u5939",
  "Project General": "\u9879\u76ee\u5e38\u89c4\u8bbe\u7f6e",
  "Project ID:": "\u9879\u76ee ID\uff1a",
  "Project Name": "\u9879\u76ee\u540d\u79f0",
  "Project Settings": "\u9879\u76ee\u8bbe\u7f6e",
  "Project already exists": "\u9879\u76ee\u5df2\u5b58\u5728",
  "Project location": "\u9879\u76ee\u4f4d\u7f6e",
  "Project options": "\u9879\u76ee\u9009\u9879",
  "Project required": "\u5fc5\u987b\u6307\u5b9a\u9879\u76ee",
  "Project-Specific Settings": "\u9879\u76ee\u4e13\u5c5e\u8bbe\u7f6e",
  "Projects": "\u9879\u76ee\u5217\u8868",
  "Prompt": "\u63d0\u793a\u8bcd",
  "Prompt Tokens": "\u63d0\u793a\u8bcd Token \u6570",
  "Prompt for approval before running browser scripts.": "\u8fd0\u884c\u6d4f\u89c8\u5668\u811a\u672c\u524d\u5148\u8bf7\u6c42\u60a8\u7684\u6279\u51c6\u3002",
  "Prompt to run when triggered...": "\u89e6\u53d1\u65f6\u8981\u6267\u884c\u7684\u63d0\u793a\u8bcd...",
  "Prompt to run when triggered\u2026": "\u89e6\u53d1\u65f6\u8981\u6267\u884c\u7684\u63d0\u793a\u8bcd\u2026",
  "Prompt too simple": "\u4efb\u52a1\u8fc7\u4e8e\u7b80\u5355",
  "Protocol": "\u534f\u8bae",
  "Prototype": "\u539f\u578b\u7248",
  "Provide Feedback": "\u63d0\u4ea4\u53cd\u9988",
  "Provide Google Cloud Project": "\u63d0\u4f9b Google Cloud \u9879\u76ee",
  "Provisioning": "\u6b63\u5728\u51c6\u5907\u73af\u5883",
  "Published site ready to view.": "\u7f51\u7ad9\u5df2\u53d1\u5e03\uff0c\u53ef\u7acb\u5373\u67e5\u770b\u3002",
  "Pull Requests": "Pull Requests",
  "Pull request actions": "PR \u64cd\u4f5c",
  "Pull request creation": "\u521b\u5efa Pull Request",
  "Pull request numbers": "PR \u7f16\u53f7",
  "Pull requests": "Pull Requests",
  "Purchase Credits": "\u8d2d\u4e70\u70b9\u6570",
  "Push": "\u63a8\u9001",
  "Push succeeded": "\u63a8\u9001\u6210\u529f",
  "QR code": "\u4e8c\u7ef4\u7801",
  "Query param": "\u67e5\u8be2\u53c2\u6570",
  "Query research databases for recent papers on a topic": "\u5728\u7814\u7a76\u6570\u636e\u5e93\u4e2d\u68c0\u7d22\u67d0\u4e3b\u9898\u7684\u8fd1\u671f\u8bba\u6587",
  "Question waiting": "\u95ee\u9898\u7b49\u5f85\u56de\u590d",
  "Queue": "\u52a0\u5165\u961f\u5217",
  "Queue Message": "\u52a0\u5165\u53d1\u9001\u961f\u5217",
  "Queue until after the current turn.": "\u52a0\u5165\u961f\u5217\uff0c\u5f85\u672c\u8f6e\u5b8c\u6210\u540e\u53d1\u9001\u3002",
  "Queued Messages": "\u6392\u961f\u6d88\u606f",
  "Queued message deleted": "\u5df2\u5220\u9664\u6392\u961f\u6d88\u606f",
  "Queued message loaded into editor": "\u961f\u5217\u6d88\u606f\u5df2\u8f7d\u5165\u8f93\u5165\u6846",
  "Queued message sent": "\u961f\u5217\u6d88\u606f\u5df2\u53d1\u9001",
  "Queued messages": "\u6392\u961f\u6d88\u606f",
  "Quick Start": "\u5feb\u901f\u5165\u95e8",
  "Quit": "\u9000\u51fa",
  "Quit Antigravity": "\u9000\u51fa Antigravity",
  "Quota Exceeded": "\u914d\u989d\u5df2\u7528\u5c3d",
  "Quote": "\u5f15\u7528",
  "Quote Selection": "\u5f15\u7528\u9009\u4e2d\u5185\u5bb9",
  "RECOMMENDED": "\u63a8\u8350\u5feb\u6377\u952e",
  "RPC call failed": "RPC \u8c03\u7528\u5931\u8d25",
  "Ran": "\u5df2\u8fd0\u884c",
  "Ran command": "\u5df2\u8fd0\u884c\u547d\u4ee4",
  "Rate Limit Reached": "\u5df2\u8fbe\u5230\u901f\u7387\u9650\u5236",
  "Rate limited": "\u8bf7\u6c42\u8fc7\u4e8e\u9891\u7e41",
  "Raw": "\u539f\u59cb\u5185\u5bb9",
  "Read": "\u5df2\u8bfb\u53d6",
  "Read Browser Page in Browser": "\u5df2\u5728\u6d4f\u89c8\u5668\u4e2d\u8bfb\u53d6\u9875\u9762",
  "Read URL": "\u5df2\u8bfb\u53d6\u94fe\u63a5",
  "Read URL rejected": "\u5df2\u62d2\u7edd\u8bfb\u53d6\u8be5 URL",
  "Read URLs": "\u8bfb\u53d6 URL \u6743\u9650",
  "Read access": "\u8bfb\u53d6\u6743\u9650",
  "Read access to code, refs, commits, and other repository contents.": "\u8bfb\u53d6\u4ee3\u7801\u3001\u5206\u652f\u5f15\u7528\u3001\u63d0\u4ea4\u8bb0\u5f55\u53ca\u4ed3\u5e93\u5185\u5176\u4ed6\u5185\u5bb9\u7684\u6743\u9650\u3002",
  "Read and Write": "\u8bfb\u5199\u6a21\u5f0f",
  "Read files": "\u8bfb\u53d6\u6587\u4ef6",
  "Read page": "\u8bfb\u53d6\u9875\u9762",
  "Read resource:": "\u5df2\u8bfb\u53d6\u8d44\u6e90\uff1a",
  "Read-only mode": "\u53ea\u8bfb\u6a21\u5f0f",
  "Reading": "\u6b63\u5728\u8bfb\u53d6",
  "Reading Browser Page in Browser": "\u6b63\u5728\u6d4f\u89c8\u5668\u4e2d\u8bfb\u53d6\u9875\u9762",
  "Reading files...": "\u8bfb\u53d6\u6587\u4ef6\u4e2d...",
  "Reading files\u2026": "\u8bfb\u53d6\u6587\u4ef6\u4e2d\u2026",
  "Reading page": "\u6b63\u5728\u8bfb\u53d6\u9875\u9762",
  "Readme": "\u8bf4\u660e\u6587\u6863",
  "Reads": "\u8bfb\u53d6\u6b21\u6570",
  "Ready": "\u5c31\u7eea",
  "Ready for your review and sign-off.": "\u5df2\u5c31\u7eea\uff0c\u8bf7\u60a8\u5ba1\u9605\u5e76\u786e\u8ba4\u3002",
  "Ready for your review.": "\u5df2\u5c31\u7eea\uff0c\u8bf7\u60a8\u5ba1\u9605\u3002",
  "Ready to review": "\u53ef\u5f00\u59cb\u5ba1\u6838",
  "Reason for opting out": "\u9009\u62e9\u505c\u7528\u7684\u539f\u56e0",
  "Receive product updates, tips, and promotions from Google Antigravity via email": "\u901a\u8fc7\u7535\u5b50\u90ae\u4ef6\u63a5\u6536\u6765\u81ea Google Antigravity \u7684\u4ea7\u54c1\u66f4\u65b0\u3001\u4f7f\u7528\u6280\u5de7\u4e0e\u4f18\u60e0\u4fe1\u606f",
  "Receive product updates, tips, and promotions from Google Antigravity via email.": "\u901a\u8fc7\u7535\u5b50\u90ae\u4ef6\u63a5\u6536\u6765\u81ea Google Antigravity \u7684\u6700\u65b0\u4ea7\u54c1\u52a8\u6001\u3001\u4f7f\u7528\u6280\u5de7\u53ca\u4f18\u60e0\u4fe1\u606f\u3002",
  "Recent": "\u6700\u8fd1\u4f7f\u7528",
  "Recent Conversations": "\u8fd1\u671f\u5bf9\u8bdd",
  "Recent Events": "\u8fd1\u671f\u4e8b\u4ef6",
  "Recent Files": "\u6700\u8fd1\u6253\u5f00\u7684\u6587\u4ef6",
  "Recent files": "\u6700\u8fd1\u6587\u4ef6",
  "Recently opened": "\u6700\u8fd1\u6253\u5f00",
  "Recommended": "\u63a8\u8350",
  "Reconnect": "\u91cd\u65b0\u8fde\u63a5",
  "Reconnect MCP Server": "\u91cd\u65b0\u8fde\u63a5 MCP \u670d\u52a1",
  "Reconnect account": "\u91cd\u65b0\u8fde\u63a5\u8d26\u53f7",
  "Reconnect first, then stop its server.": "\u8bf7\u5148\u91cd\u65b0\u8fde\u63a5\uff0c\u7136\u540e\u518d\u505c\u6b62\u5176\u670d\u52a1\u5668\u3002",
  "Record Audio": "\u5f55\u5236\u8bed\u97f3",
  "Record voice memo": "\u5f55\u5236\u8bed\u97f3\u5907\u5fd8",
  "Recording": "\u6b63\u5728\u5f55\u5236",
  "Recordings": "\u5f55\u97f3\u8bb0\u5f55",
  "Red": "\u7ea2\u8272",
  "Redo": "\u91cd\u505a",
  "References": "\u5f15\u7528\u6765\u6e90",
  "Reflect on recent successes or corrections to capture reusable skills or rules": "\u53cd\u601d\u8fd1\u671f\u6210\u529f\u7ecf\u9a8c\u6216\u7ea0\u6b63\u8bb0\u5f55\uff0c\u6c89\u6dc0\u4e3a\u53ef\u590d\u7528\u7684\u6280\u80fd\u6216\u89c4\u5219",
  "Reflect on recent successes or corrections to capture reusable skills or rules.": "\u53cd\u601d\u8fd1\u671f\u6210\u529f\u7ecf\u9a8c\u6216\u7ea0\u6b63\u8bb0\u5f55\uff0c\u6c89\u6dc0\u4e3a\u53ef\u590d\u7528\u7684\u6280\u80fd\u6216\u89c4\u5219\u3002",
  "Refresh": "\u5237\u65b0",
  "Refresh File Tree": "\u5237\u65b0\u6587\u4ef6\u6811",
  "Refresh MCP servers": "\u5237\u65b0 MCP \u670d\u52a1",
  "Refresh all credentials": "\u5237\u65b0\u5168\u90e8\u51ed\u636e",
  "Refresh gcert Credentials": "\u5237\u65b0 gcert \u51ed\u636e",
  "Refresh quota and credits data": "\u5237\u65b0\u989d\u5ea6\u548c\u70b9\u6570\u6570\u636e",
  "Refreshed Browser page": "\u5df2\u5237\u65b0\u6d4f\u89c8\u5668\u9875\u9762",
  "Refreshed credentials for all automations.": "\u5df2\u5237\u65b0\u6240\u6709\u81ea\u52a8\u5316\u4efb\u52a1\u7684\u51ed\u636e\u3002",
  "Refreshes daily": "\u6bcf\u65e5\u91cd\u7f6e",
  "Refreshes in": "\u91cd\u7f6e\u5012\u8ba1\u65f6",
  "Refreshes monthly": "\u6bcf\u6708\u91cd\u7f6e",
  "Refreshing Browser page": "\u6b63\u5728\u5237\u65b0\u6d4f\u89c8\u5668\u9875\u9762",
  "Refreshing credentials...": "\u6b63\u5728\u5237\u65b0\u51ed\u636e...",
  "Refreshing credentials\u2026": "\u6b63\u5728\u5237\u65b0\u51ed\u636e\u2026",
  "Refreshing...": "\u6b63\u5728\u5237\u65b0...",
  "Refreshing\u2026": "\u6b63\u5728\u5237\u65b0\u2026",
  "Regenerate": "\u91cd\u65b0\u751f\u6210",
  "Regenerate Response": "\u91cd\u65b0\u751f\u6210\u56de\u590d",
  "Regular": "\u5e38\u89c4",
  "Reject": "\u62d2\u7edd",
  "Reject All": "\u62d2\u7edd\u5168\u90e8",
  "Reject All Changes": "\u62d2\u7edd\u5168\u90e8\u66f4\u6539",
  "Reject Step": "\u62d2\u7edd\u6b65\u9aa4",
  "Reject all": "\u5168\u90e8\u62d2\u7edd",
  "Rejected": "\u5df2\u62d2\u7edd",
  "Relaunch to finish": "\u91cd\u542f\u4ee5\u5b8c\u6210",
  "Relaunch \u21bb": "\u91cd\u65b0\u542f\u52a8 \u21bb",
  "Reload": "\u91cd\u65b0\u52a0\u8f7d",
  "Reload Window": "\u91cd\u65b0\u52a0\u8f7d\u7a97\u53e3",
  "Reload app": "\u91cd\u65b0\u52a0\u8f7d\u5e94\u7528",
  "Reload this window.": "\u91cd\u65b0\u52a0\u8f7d\u5f53\u524d\u7a97\u53e3\u3002",
  "Reloading page": "\u6b63\u5728\u91cd\u65b0\u52a0\u8f7d\u9875\u9762",
  "Remote": "\u8fdc\u7a0b",
  "Remote Agents Data": "\u8fdc\u7a0b\u667a\u80fd\u4f53\u6570\u636e",
  "Remote Control": "\u8fdc\u7a0b\u63a7\u5236",
  "Remote Control Instances": "\u8fdc\u7a0b\u63a7\u5236\u5b9e\u4f8b",
  "Remote Control Issue": "\u8fdc\u7a0b\u63a7\u5236\u95ee\u9898",
  "Remote Control isn't active on this instance. Enable it in": "\u5f53\u524d\u5b9e\u4f8b\u672a\u5f00\u542f\u8fdc\u7a0b\u63a7\u5236\u3002\u8bf7\u524d\u5f80\u6b64\u5904\u5f00\u542f\uff1a",
  "Remote Control link": "\u8fdc\u7a0b\u63a7\u5236\u94fe\u63a5",
  "Remote Debugging Required": "\u9700\u8981\u542f\u7528\u8fdc\u7a0b\u8c03\u8bd5",
  "Remote Permissions": "\u8fdc\u7a0b\u6743\u9650",
  "Remote agents are busy": "\u8fdc\u7a0b\u667a\u80fd\u4f53\u6b63\u5fd9",
  "Remote branch": "\u8fdc\u7a0b\u5206\u652f",
  "Remote branches": "\u8fdc\u7a0b\u5206\u652f",
  "Remote instance is unreachable": "\u65e0\u6cd5\u8fde\u63a5\u5230\u8fdc\u7a0b\u5b9e\u4f8b",
  "Remote only": "\u4ec5\u8fdc\u7a0b",
  "Remove": "\u79fb\u9664",
  "Remove Folder from Workspace": "\u4ece\u5de5\u4f5c\u533a\u79fb\u9664\u6587\u4ef6\u5939",
  "Remove From Split": "\u79fb\u51fa\u5206\u680f",
  "Remove MCP Server": "\u79fb\u9664 MCP \u670d\u52a1",
  "Remove Shortcut": "\u79fb\u9664\u5feb\u6377\u952e",
  "Remove attachments before sending": "\u53d1\u9001\u524d\u8bf7\u5148\u79fb\u9664\u9644\u4ef6",
  "Remove audio": "\u79fb\u9664\u97f3\u9891",
  "Remove bundle": "\u79fb\u9664\u5408\u96c6\u5305",
  "Remove from Group": "\u4ece\u5206\u7ec4\u4e2d\u79fb\u9664",
  "Remove from Recent": "\u4ece\u6700\u8fd1\u5217\u8868\u4e2d\u79fb\u9664",
  "Remove from Split": "\u4ece\u5206\u680f\u79fb\u9664",
  "Remove from history": "\u4ece\u5386\u53f2\u8bb0\u5f55\u79fb\u9664",
  "Remove from history (Shift+Delete)": "\u4ece\u5386\u53f2\u8bb0\u5f55\u79fb\u9664 (Shift+Delete)",
  "Remove from list": "\u4ece\u5217\u8868\u79fb\u9664",
  "Remove individual uploaded files or connected resources in Project Settings, or delete a project or conversation to remove its stored files.": "\u60a8\u53ef\u5728\u201c\u9879\u76ee\u8bbe\u7f6e\u201d\u4e2d\u79fb\u9664\u5355\u4e2a\u5df2\u4e0a\u4f20\u6587\u4ef6\u6216\u5173\u8054\u8d44\u6e90\uff0c\u6216\u76f4\u63a5\u5220\u9664\u9879\u76ee/\u5bf9\u8bdd\u4ee5\u6e05\u7406\u5176\u5b58\u50a8\u7684\u6240\u6709\u6587\u4ef6\u3002",
  "Remove or retry failed attachments before sending": "\u53d1\u9001\u524d\u8bf7\u79fb\u9664\u6216\u91cd\u8bd5\u5931\u8d25\u7684\u9644\u4ef6",
  "Remove policy": "\u79fb\u9664\u7b56\u7565",
  "Remove resource": "\u79fb\u9664\u8d44\u6e90",
  "Remove trigger": "\u79fb\u9664\u89e6\u53d1\u5668",
  "Removed bookmark": "\u5df2\u79fb\u9664\u4e66\u7b7e",
  "Removed from the marketplace. Stays installed until you uninstall it.": "\u5df2\u4ece\u5e94\u7528\u5e02\u573a\u4e0b\u67b6\u3002\u5df2\u5b89\u88c5\u7684\u672c\u5730\u526f\u672c\u4ecd\u4fdd\u7559\uff0c\u76f4\u81f3\u60a8\u624b\u52a8\u5378\u8f7d\u3002",
  "Removing the message from the queue\u2026": "\u6b63\u5728\u4ece\u961f\u5217\u4e2d\u79fb\u9664\u8be5\u6d88\u606f\u2026",
  "Removing...": "\u6b63\u5728\u79fb\u9664...",
  "Rename": "\u91cd\u547d\u540d",
  "Rename Conversation": "\u91cd\u547d\u540d\u5bf9\u8bdd",
  "Rename File": "\u91cd\u547d\u540d\u6587\u4ef6",
  "Rename Group": "\u91cd\u547d\u540d\u5206\u7ec4",
  "Rename This Conversation": "\u91cd\u547d\u540d\u6b64\u5bf9\u8bdd",
  "Renamed": "\u5df2\u91cd\u547d\u540d",
  "Render display math flush left.": "\u5c06\u5757\u7ea7\u6570\u5b66\u516c\u5f0f\u5de6\u5bf9\u9f50\u6e32\u67d3\u3002",
  "Render display math in leqno style (left-justified tags).": "\u4ee5 leqno \u6837\u5f0f\u6e32\u67d3\u5757\u7ea7\u6570\u5b66\u516c\u5f0f\uff08\u7f16\u53f7\u6807\u7b7e\u5c45\u5de6\u5bf9\u9f50\uff09\u3002",
  "Render failed": "\u6e32\u67d3\u5931\u8d25",
  "Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.": "\u4ee5\u5c55\u793a\u6a21\u5f0f\u6e32\u67d3\u516c\u5f0f\uff08\u4f7f \\int \u548c \\sum \u7b49\u7b26\u53f7\u663e\u793a\u4e3a\u5927\u5c3a\u5bf8\uff09\uff0c\u5e76\u5728\u9875\u9762\u5355\u72ec\u4e00\u884c\u5c45\u4e2d\u5bf9\u9f50\u3002",
  "Rendering playback": "\u6b63\u5728\u6e32\u67d3\u56de\u653e",
  "Reopen Closed Tab": "\u91cd\u65b0\u6253\u5f00\u5173\u95ed\u7684\u9009\u9879\u5361",
  "Reopen Locally": "\u5728\u672c\u5730\u91cd\u65b0\u6253\u5f00",
  "Reopen \u2197": "\u91cd\u65b0\u6253\u5f00 \u2197",
  "Repeat every": "\u91cd\u590d\u5468\u671f",
  "Repeat unit": "\u5468\u671f\u5355\u4f4d",
  "Replace": "\u66ff\u6362",
  "Replace Secret": "\u66ff\u6362\u5bc6\u94a5",
  "Replace Variable": "\u66ff\u6362\u53d8\u91cf",
  "Replace the default browser right-click menu with quick actions.": "\u4f7f\u7528\u5feb\u6377\u64cd\u4f5c\u83dc\u5355\u66ff\u6362\u6d4f\u89c8\u5668\u9ed8\u8ba4\u53f3\u952e\u83dc\u5355\u3002",
  "Replace with": "\u66ff\u6362\u4e3a",
  "Replace with New": "\u66ff\u6362\u4e3a\u65b0\u63d2\u4ef6",
  "Replacing removes the currently installed plugin and installs the new one in its place.": "\u66ff\u6362\u5c06\u5378\u8f7d\u5f53\u524d\u5df2\u5b89\u88c5\u7248\u672c\u5e76\u5b89\u88c5\u65b0\u63d2\u4ef6\u66ff\u4ee3\u3002",
  "Replacing...": "\u6b63\u5728\u66ff\u6362...",
  "Replacing\u2026": "\u6b63\u5728\u66ff\u6362\u2026",
  "Reply": "\u56de\u590d",
  "Reply in Thread": "\u5728\u4e3b\u9898\u4e32\u4e2d\u56de\u590d",
  "Reply in thread": "\u5728\u4e3b\u9898\u4e32\u4e2d\u56de\u590d",
  "Reply to /help": "\u56de\u590d /help \u52a9\u624b",
  "Reply to /help... (Esc to minimize)": "\u56de\u590d /help \u52a9\u624b... (\u6309 Esc \u6700\u5c0f\u5316)",
  "Reply, or approve with changes...": "\u8f93\u5165\u56de\u590d\uff0c\u6216\u9644\u5e26\u4fee\u6539\u610f\u89c1\u6279\u51c6...",
  "Reply, or approve with changes\u2026": "\u56de\u590d\uff0c\u6216\u9644\u5e26\u4fee\u6539\u610f\u89c1\u5e76\u6279\u51c6\u2026",
  "Repo": "\u4ee3\u7801\u4ed3\u5e93",
  "Repo default": "\u4ed3\u5e93\u9ed8\u8ba4",
  "Report an Issue": "\u62a5\u544a\u95ee\u9898",
  "Repositories": "\u4ee3\u7801\u4ed3\u5e93",
  "Repository": "\u4ee3\u7801\u4ed3\u5e93",
  "Repository access required": "\u9700\u8981\u4ed3\u5e93\u8bbf\u95ee\u6743\u9650",
  "Repository not accessible: grant the GitHub app access to this repository": "\u65e0\u6cd5\u8bbf\u95ee\u4ed3\u5e93\uff1a\u8bf7\u5411 GitHub \u5e94\u7528\u6388\u4e88\u6b64\u4ed3\u5e93\u7684\u8bbf\u95ee\u6743\u9650",
  "Request Review": "\u8bf7\u6c42\u4eba\u5de5\u786e\u8ba4",
  "Request aborted": "\u8bf7\u6c42\u5df2\u4e2d\u6b62",
  "Request failed": "\u8bf7\u6c42\u5931\u8d25",
  "Request timed out": "\u8bf7\u6c42\u8d85\u65f6",
  "Requested changes": "\u5df2\u8981\u6c42\u4fee\u6539",
  "Requesting a one-time administrator (UAC) elevation": "\u6b63\u5728\u8bf7\u6c42\u4e00\u6b21\u6027\u7ba1\u7406\u5458 (UAC) \u63d0\u6743",
  "Requesting your permission in Terminal:": "\u6b63\u5728\u7ec8\u7aef\u4e2d\u8bf7\u6c42\u60a8\u7684\u6743\u9650\uff1a",
  "Requesting your permission to open URL:": "\u6b63\u5728\u8bf7\u6c42\u6743\u9650\u4ee5\u6253\u5f00\u94fe\u63a5\uff1a",
  "Requesting your permission:": "\u6b63\u5728\u8bf7\u6c42\u60a8\u7684\u6743\u9650\uff1a",
  "Require Review": "\u9700\u8981\u5ba1\u6838",
  "Required": "\u5fc5\u586b",
  "Required by your organization": "\u60a8\u7684\u7ec4\u7ec7\u5f3a\u5236\u8981\u6c42",
  "Requires confirmation for dangerous operations": "\u5371\u9669\u64cd\u4f5c\u9700\u8981\u7528\u6237\u4e8c\u6b21\u786e\u8ba4",
  "Requires manual confirmation.": "\u9700\u8981\u624b\u52a8\u786e\u8ba4\u3002",
  "Requires manual review for all terminal commands and file accesses outside of the working folders.": "\u6240\u6709\u7ec8\u7aef\u547d\u4ee4\u4ee5\u53ca\u5de5\u4f5c\u6587\u4ef6\u5939\u4ee5\u5916\u7684\u6587\u4ef6\u8bbf\u95ee\u5747\u9700\u4eba\u5de5\u5ba1\u6838\u3002",
  "Research anything": "\u6df1\u5165\u8c03\u7814\u4efb\u4f55\u8bfe\u9898",
  "Reset": "\u91cd\u7f6e",
  "Reset (": "\u91cd\u7f6e (",
  "Reset All to Defaults": "\u5168\u90e8\u6062\u590d\u9ed8\u8ba4",
  "Reset Zoom": "\u91cd\u7f6e\u7f29\u653e",
  "Reset all shortcuts to defaults": "\u5c06\u6240\u6709\u5feb\u6377\u952e\u6062\u590d\u4e3a\u9ed8\u8ba4",
  "Reset overrides": "\u91cd\u7f6e\u8986\u76d6\u8bbe\u7f6e",
  "Reset to Default": "\u6062\u590d\u9ed8\u8ba4",
  "Reset to auto": "\u6062\u590d\u81ea\u52a8\u68c0\u6d4b",
  "Reset to preset": "\u6062\u590d\u4e3a\u9884\u8bbe",
  "Reset zoom (0)": "\u91cd\u7f6e\u7f29\u653e (0)",
  "Resize details panel": "\u8c03\u6574\u8be6\u60c5\u9762\u677f\u5927\u5c0f",
  "Resize side question panel": "\u8c03\u6574\u652f\u7ebf\u63d0\u95ee\u9762\u677f\u5927\u5c0f",
  "Resize terminal panes": "\u8c03\u6574\u7ec8\u7aef\u7a97\u683c\u5927\u5c0f",
  "Resized Browser window": "\u5df2\u8c03\u6574\u6d4f\u89c8\u5668\u7a97\u53e3\u5927\u5c0f",
  "Resizing Browser window": "\u6b63\u5728\u8c03\u6574\u6d4f\u89c8\u5668\u7a97\u53e3\u5927\u5c0f",
  "Resolve": "\u6807\u4e3a\u5df2\u89e3\u51b3",
  "Resolve conflicts first": "\u8bf7\u5148\u89e3\u51b3\u51b2\u7a81",
  "Resolve conversation": "\u89e3\u51b3\u5e76\u5f52\u6863\u5bf9\u8bdd",
  "Resolved": "\u5df2\u89e3\u51b3",
  "Resolving link...": "\u6b63\u5728\u89e3\u6790\u94fe\u63a5...",
  "Resolving link\u2026": "\u6b63\u5728\u89e3\u6790\u94fe\u63a5\u2026",
  "Resolving permissions...": "\u6b63\u5728\u89e3\u6790\u6743\u9650...",
  "Resolving permissions\u2026": "\u6b63\u5728\u89e3\u6790\u6743\u9650\u2026",
  "Resolving...": "\u6b63\u5728\u89e3\u6790...",
  "Resources": "\u8d44\u6e90",
  "Respond": "\u56de\u590d",
  "Response (incl. tool calls)": "\u56de\u590d\uff08\u542b\u5de5\u5177\u8c03\u7528\uff09",
  "Response actions": "\u56de\u590d\u64cd\u4f5c",
  "Restart": "\u91cd\u542f",
  "Restart Antigravity": "\u91cd\u542f Antigravity",
  "Restart Language Server": "\u91cd\u542f\u8bed\u8a00\u670d\u52a1\u7aef",
  "Restart SSH server": "\u91cd\u542f SSH \u670d\u52a1\u5668",
  "Restart Task": "\u91cd\u65b0\u8fd0\u884c\u4efb\u52a1",
  "Restart sign-in": "\u91cd\u65b0\u5f00\u59cb\u767b\u5f55",
  "Restart to Update": "\u91cd\u542f\u4ee5\u5b8c\u6210\u66f4\u65b0",
  "Restore": "\u6062\u590d",
  "Restore Conversation": "\u6062\u590d\u5bf9\u8bdd",
  "Restore Pane": "\u6062\u590d\u7a97\u683c",
  "Restricted Access": "\u53d7\u9650\u8bbf\u95ee",
  "Restricts agent tools to a secure, isolated local sandbox.": "\u5c06\u667a\u80fd\u4f53\u5de5\u5177\u9650\u5236\u5728\u5b89\u5168\u9694\u79bb\u7684\u672c\u5730\u6c99\u7bb1\u4e2d\u8fd0\u884c\u3002",
  "Resume": "\u7ee7\u7eed\u6267\u884c",
  "Resume 1 comment draft": "\u7ee7\u7eed\u7f16\u8f91 1 \u6761\u8bc4\u8bba\u8349\u7a3f",
  "Resume comment draft": "\u7ee7\u7eed\u7f16\u8f91\u8bc4\u8bba\u8349\u7a3f",
  "Resume environment": "\u6062\u590d\u8fd0\u884c\u73af\u5883",
  "Resume it to load this file.": "\u8bf7\u6062\u590d\u73af\u5883\u4ee5\u52a0\u8f7d\u6b64\u6587\u4ef6\u3002",
  "Resume it to open a new terminal. Anything that was running in this one has stopped.": "\u6062\u590d\u73af\u5883\u540e\u53ef\u6253\u5f00\u65b0\u7ec8\u7aef\uff1b\u6b64\u524d\u8fd0\u884c\u4e2d\u7684\u8fdb\u7a0b\u5747\u5df2\u505c\u6b62\u3002",
  "Resume it to see its git changes.": "\u6062\u590d\u73af\u5883\u540e\u53ef\u67e5\u770b Git \u53d8\u66f4\u3002",
  "Resume this agent where it paused": "\u4ece\u6682\u505c\u4f4d\u7f6e\u6062\u590d\u8fd0\u884c\u6b64\u667a\u80fd\u4f53",
  "Resuming environment...": "\u6b63\u5728\u6062\u590d\u8fd0\u884c\u73af\u5883...",
  "Resuming environment\u2026": "\u6b63\u5728\u6062\u590d\u73af\u5883\u2026",
  "Retrieved Browser Pages": "\u5df2\u83b7\u53d6\u6d4f\u89c8\u5668\u9875\u9762\u5217\u8868",
  "Retrieved Console Logs from Browser": "\u5df2\u83b7\u53d6\u6d4f\u89c8\u5668\u63a7\u5236\u53f0\u65e5\u5fd7",
  "Retrieving Browser Pages": "\u6b63\u5728\u83b7\u53d6\u6d4f\u89c8\u5668\u9875\u9762\u5217\u8868",
  "Retrieving Console Logs from Browser": "\u6b63\u5728\u83b7\u53d6\u6d4f\u89c8\u5668\u63a7\u5236\u53f0\u65e5\u5fd7",
  "Retry": "\u91cd\u8bd5",
  "Return to Inbox": "\u8fd4\u56de\u6536\u4ef6\u7bb1",
  "Returned conversation to Inbox": "\u5df2\u5c06\u5bf9\u8bdd\u79fb\u56de\u6536\u4ef6\u7bb1",
  "Reuse your last workspace.": "\u590d\u7528\u4e0a\u6b21\u4f7f\u7528\u7684\u5de5\u4f5c\u533a\u3002",
  "Reveal in File Explorer": "\u5728\u8d44\u6e90\u7ba1\u7406\u5668\u4e2d\u663e\u793a",
  "Reveal in Finder": "\u5728\u8bbf\u8fbe\u4e2d\u663e\u793a",
  "Revert": "\u8fd8\u539f",
  "Revert All Files": "\u8fd8\u539f\u5168\u90e8\u6587\u4ef6",
  "Revert Changes": "\u64a4\u9500\u66f4\u6539",
  "Revert File": "\u8fd8\u539f\u6587\u4ef6",
  "Revert file changes": "\u8fd8\u539f\u6587\u4ef6\u66f4\u6539",
  "Review": "\u5ba1\u6838",
  "Review Changes": "\u5ba1\u6838\u66f4\u6539",
  "Review Step": "\u5ba1\u6838\u6b65\u9aa4",
  "Review bundle before adding": "\u6dfb\u52a0\u524d\u5ba1\u6838\u5408\u96c6\u5305\u5185\u5bb9",
  "Review contents": "\u5ba1\u9605\u5185\u5bb9",
  "Review details": "\u67e5\u770b\u8be6\u60c5",
  "Review my design": "\u5ba1\u6838\u6211\u7684\u8bbe\u8ba1",
  "Review permissions": "\u5ba1\u6838\u6743\u9650",
  "Review plans and walkthroughs": "\u5ba1\u6838\u6267\u884c\u8ba1\u5212\u4e0e\u6210\u679c\u6f14\u7ec3",
  "Review this code": "\u5ba1\u6838\u6b64\u4ee3\u7801",
  "Revoke all": "\u5168\u90e8\u64a4\u9500",
  "Rewinds the conversation only. Files in this folder stay as they are now.": "\u4ec5\u56de\u9000\u5bf9\u8bdd\u8bb0\u5f55\uff0c\u6b64\u6587\u4ef6\u5939\u5185\u7684\u6587\u4ef6\u5c06\u4fdd\u6301\u73b0\u72b6\u3002",
  "Rewinds the conversation only. Files in this workspace stay as they are now.": "\u4ec5\u56de\u6eaf\u5bf9\u8bdd\u5386\u53f2\uff0c\u5f53\u524d\u5de5\u4f5c\u533a\u5185\u7684\u6587\u4ef6\u4fdd\u6301\u4e0d\u53d8\u3002",
  "Rule": "\u89c4\u5219",
  "Rules": "\u89c4\u5219",
  "Rules and customization token budgets exceeded. Large rules are demoted to path pointers and large customizations are excluded from context.": "\u89c4\u5219\u4e0e\u81ea\u5b9a\u4e49\u914d\u7f6e\u8d85\u51fa Token \u9884\u7b97\uff0c\u8f83\u5927\u89c4\u5219\u5df2\u964d\u7ea7\u4e3a\u8def\u5f84\u5f15\u7528\uff0c\u8f83\u5927\u81ea\u5b9a\u4e49\u914d\u7f6e\u5df2\u4ece\u4e0a\u4e0b\u6587\u4e2d\u6392\u9664\u3002",
  "Rules token budget exceeded. Large rules are demoted to path pointers.": "\u89c4\u5219\u8d85\u51fa Token \u9884\u7b97\uff0c\u8f83\u5927\u89c4\u5219\u5df2\u964d\u7ea7\u4e3a\u8def\u5f84\u5f15\u7528\u3002",
  "Run": "\u8fd0\u884c",
  "Run (unsandboxed)": "\u8fd0\u884c\uff08\u975e\u6c99\u76d2\u6a21\u5f0f\uff09",
  "Run Jetski Live on the ELMO composite voice actor.": "\u4f7f\u7528 ELMO \u5408\u6210\u58f0\u97f3\u5f15\u64ce\u8fd0\u884c Jetski \u5b9e\u65f6\u8bed\u97f3\u3002",
  "Run Now": "\u7acb\u5373\u8fd0\u884c",
  "Run a prompt on a schedule, like a morning summary of yesterday's changes. Runs show up here.": "\u6309\u8ba1\u5212\u81ea\u52a8\u5b9a\u65f6\u8fd0\u884c\u63d0\u793a\u8bcd\uff08\u4f8b\u5982\u6bcf\u5929\u65e9\u95f4\u603b\u7ed3\u6628\u65e5\u53d8\u66f4\uff09\u3002\u6240\u6709\u8fd0\u884c\u8bb0\u5f55\u5747\u4f1a\u663e\u793a\u5728\u8fd9\u91cc\u3002",
  "Run all commands without restrictions.": "\u65e0\u9650\u5236\u76f4\u63a5\u8fd0\u884c\u6240\u6709\u7ec8\u7aef\u547d\u4ee4\u3002",
  "Run an instruction on a recurring schedule or as a one-time timer": "\u6309\u5b9a\u65f6\u5468\u671f\uff08Cron\uff09\u6216\u5355\u6b21\u8ba1\u65f6\u5668\u6267\u884c\u6307\u5b9a\u6307\u4ee4",
  "Run an instruction on a recurring schedule or as a one-time timer.": "\u6309\u5b9a\u65f6\u5468\u671f\uff08Cron\uff09\u6216\u5355\u6b21\u8ba1\u65f6\u5668\u6267\u884c\u6307\u5b9a\u6307\u4ee4\u3002",
  "Run command step not found": "\u672a\u627e\u5230\u547d\u4ee4\u6267\u884c\u6b65\u9aa4",
  "Run error": "\u8fd0\u884c\u9519\u8bef",
  "Run in Background": "\u5728\u540e\u53f0\u4fdd\u6301\u8fd0\u884c",
  "Run in a new git worktree": "\u5728\u65b0\u5efa\u7684 Git Worktree \u4e2d\u8fd0\u884c",
  "Run in a new jj workspace or Fig share": "\u5728\u65b0\u5efa\u7684 JJ \u5de5\u4f5c\u533a\u6216 Fig \u5171\u4eab\u76ee\u5f55\u4e2d\u8fd0\u884c",
  "Run in a new worktree": "\u5728\u65b0\u5efa\u7684\u5de5\u4f5c\u6811\u4e2d\u8fd0\u884c",
  "Run in your current workspace": "\u5728\u5f53\u524d\u5de5\u4f5c\u533a\u4e2d\u8fd0\u884c",
  "Run now": "\u7acb\u5373\u8fd0\u884c",
  "Run terminal commands with sandbox restrictions.": "\u5728\u6c99\u76d2\u9694\u79bb\u9650\u5236\u4e0b\u8fd0\u884c\u7ec8\u7aef\u547d\u4ee4\u3002",
  "Run the app against a Linux environment. Connecting relaunches the app into the selected WSL distro.": "\u5728 Linux \u73af\u5883\u4e2d\u8fd0\u884c\u5e94\u7528\u3002\u8fde\u63a5\u540e\u5c06\u5728\u6240\u9009 WSL \u53d1\u884c\u7248\u4e2d\u91cd\u542f\u5ba2\u6237\u7aef\u3002",
  "Run until the specified goal is completely finished": "\u6301\u7eed\u81ea\u4e3b\u8fd0\u884c\uff0c\u76f4\u81f3\u6307\u5b9a\u7684\u957f\u4efb\u52a1\u76ee\u6807\u5f7b\u5e95\u5b8c\u6210",
  "Run until the specified goal is completely finished.": "\u6301\u7eed\u81ea\u4e3b\u8fd0\u884c\uff0c\u76f4\u81f3\u6307\u5b9a\u7684\u957f\u4efb\u52a1\u76ee\u6807\u5f7b\u5e95\u5b8c\u6210\u3002",
  "Run visibility": "\u8fd0\u884c\u53ef\u89c1\u6027",
  "Running": "\u6b63\u5728\u8fd0\u884c",
  "Running (Dev only)": "\u8fd0\u884c\u4e2d\uff08\u4ec5\u5f00\u53d1\u6a21\u5f0f\uff09",
  "Running Tasks": "\u8fd0\u884c\u4e2d\u4efb\u52a1",
  "Running command": "\u6b63\u5728\u8fd0\u884c\u547d\u4ee4",
  "Running command...": "\u6267\u884c\u547d\u4ee4\u4e2d...",
  "Running command\u2026": "\u6267\u884c\u547d\u4ee4\u4e2d\u2026",
  "Running processes are killed. This cannot be undone.": "\u6b63\u5728\u8fd0\u884c\u7684\u8fdb\u7a0b\u5c06\u88ab\u5f3a\u884c\u7ec8\u6b62\uff0c\u6b64\u64cd\u4f5c\u65e0\u6cd5\u64a4\u9500\u3002",
  "Running subagent": "\u6b63\u5728\u8fd0\u884c\u5b50\u667a\u80fd\u4f53",
  "Running subagent...": "\u6b63\u5728\u8fd0\u884c\u5b50\u667a\u80fd\u4f53...",
  "Running subagent\u2026": "\u6b63\u5728\u8fd0\u884c\u5b50\u667a\u80fd\u4f53\u2026",
  "Running task": "\u6b63\u5728\u6267\u884c\u4efb\u52a1",
  "Running task...": "\u6b63\u5728\u6267\u884c\u4efb\u52a1...",
  "Running task\u2026": "\u6b63\u5728\u6267\u884c\u4efb\u52a1\u2026",
  "Runs": "\u8fd0\u884c\u5386\u53f2",
  "Runs as": "\u8fd0\u884c\u8eab\u4efd",
  "Runs in a cloud environment": "\u5728\u4e91\u7aef\u73af\u5883\u4e2d\u8fd0\u884c",
  "Runs on this computer": "\u5728\u6b64\u7535\u8111\u4e0a\u8fd0\u884c",
  "Runs on this machine": "\u5728\u672c\u673a\u4e0a\u8fd0\u884c",
  "Runs remotely": "\u5728\u8fdc\u7a0b\u73af\u5883\u4e2d\u8fd0\u884c",
  "SEPARATE": "\u72ec\u7acb\u89c6\u56fe",
  "SHAREDAGENT": "\u5171\u4eab\u667a\u80fd\u4f53",
  "SHORTCUTS": "\u5feb\u6377\u952e",
  "SSE Transport": "\u670d\u52a1\u7aef\u63a8\u9001\u4e8b\u4ef6 (SSE)",
  "SSH Config": "SSH \u914d\u7f6e",
  "SSH Host": "SSH \u4e3b\u673a",
  "SSH Host...": "SSH \u4e3b\u673a...",
  "SSH Host\u2026": "SSH \u4e3b\u673a\u2026",
  "SSH config:": "SSH \u914d\u7f6e\uff1a",
  "SSH connection failed": "SSH \u8fde\u63a5\u5931\u8d25",
  "SSH host": "SSH \u4e3b\u673a",
  "Save": "\u4fdd\u5b58",
  "Save & Continue": "\u4fdd\u5b58\u5e76\u7ee7\u7eed",
  "Save API Key": "\u4fdd\u5b58 API \u5bc6\u94a5",
  "Save All Files": "\u4fdd\u5b58\u6240\u6709\u6587\u4ef6",
  "Save Artifact": "\u4fdd\u5b58\u4ea7\u7269",
  "Save Comment": "\u4fdd\u5b58\u8bc4\u8bba",
  "Save Configuration": "\u4fdd\u5b58\u914d\u7f6e",
  "Save File": "\u4fdd\u5b58\u6587\u4ef6",
  "Save Image": "\u4fdd\u5b58\u56fe\u7247",
  "Save Secret": "\u4fdd\u5b58\u5bc6\u94a5",
  "Save Variable": "\u4fdd\u5b58\u53d8\u91cf",
  "Save Video": "\u4fdd\u5b58\u89c6\u9891",
  "Save audio recordings": "\u4fdd\u5b58\u8bed\u97f3\u5f55\u97f3",
  "Saved": "\u5df2\u4fdd\u5b58",
  "Saved securely. Secret values are hidden after saving.": "\u5df2\u5b89\u5168\u4fdd\u5b58\u3002\u4fdd\u5b58\u540e\u5bc6\u94a5\u503c\u5c06\u81ea\u52a8\u9690\u85cf\u3002",
  "Saved!": "\u5df2\u4fdd\u5b58\uff01",
  "Saving...": "\u6b63\u5728\u4fdd\u5b58...",
  "Saving\u2026": "\u6b63\u5728\u4fdd\u5b58\u2026",
  "Scan the code to open this device in Remote Control, or": "\u626b\u7801\u5728\u8fdc\u7a0b\u63a7\u5236\u4e2d\u6253\u5f00\u6b64\u8bbe\u5907\uff0c\u6216\u8005",
  "Scan the code to open this device in Remote Control, or copy link.": "\u626b\u63cf\u4e8c\u7ef4\u7801\u4ee5\u5728\u8fdc\u7a0b\u63a7\u5236\u4e2d\u6253\u5f00\u6b64\u8bbe\u5907\uff0c\u6216\u590d\u5236\u94fe\u63a5\u3002",
  "Schedule": "\u5b9a\u65f6\u8ba1\u5212",
  "Schedule type": "\u8ba1\u5212\u7c7b\u578b",
  "Scheduled": "\u5df2\u6392\u671f",
  "Scheduled Task": "\u5b9a\u65f6\u4efb\u52a1",
  "Scheduled Tasks": "\u8ba1\u5212\u4efb\u52a1",
  "Scheduled automation": "\u5b9a\u65f6\u81ea\u52a8\u5316",
  "Scheduled automation is running now.": "\u5b9a\u65f6\u81ea\u52a8\u5316\u4efb\u52a1\u6b63\u5728\u8fd0\u884c\u3002",
  "Scheduled run": "\u5b9a\u65f6\u8fd0\u884c",
  "Scheduled run finished.": "\u5b9a\u65f6\u8fd0\u884c\u5df2\u5b8c\u6210\u3002",
  "Scheduled run is waiting for your input.": "\u5b9a\u65f6\u8fd0\u884c\u6b63\u5728\u7b49\u5f85\u60a8\u7684\u8f93\u5165\u3002",
  "Schedules and events.": "\u6309\u5b9a\u65f6\u8ba1\u5212\u53ca\u89e6\u53d1\u4e8b\u4ef6\u8fd0\u884c\u3002",
  "Schedules only.": "\u4ec5\u6309\u5b9a\u65f6\u8ba1\u5212\u8fd0\u884c\u3002",
  "Science": "\u79d1\u5b66\u7814\u7a76",
  "Scope": "\u4f5c\u7528\u57df",
  "Scopes:": "\u6743\u9650\u8303\u56f4\uff1a",
  "Screen Recording": "\u5c4f\u5e55\u5f55\u5236",
  "Screen locked: agents can't use this Mac until you unlock it": "\u5c4f\u5e55\u5df2\u9501\u5b9a\uff1a\u5728\u60a8\u89e3\u9501 Mac \u524d\uff0c\u667a\u80fd\u4f53\u65e0\u6cd5\u64cd\u63a7\u672c\u673a",
  "Screen reader mode": "\u5c4f\u5e55\u9605\u8bfb\u5668\u6a21\u5f0f",
  "Screenshot": "\u5c4f\u5e55\u622a\u56fe",
  "Screenshot must be under 10 MB": "\u622a\u56fe\u6587\u4ef6\u5927\u5c0f\u4e0d\u5f97\u8d85\u8fc7 10 MB",
  "Scroll position": "\u6eda\u52a8\u4f4d\u7f6e",
  "Scroll to Bottom": "\u6eda\u52a8\u5230\u5e95\u90e8",
  "Scroll turns down": "\u5411\u4e0b\u6eda\u52a8\u8f6e\u6b21",
  "Scroll turns up": "\u5411\u4e0a\u6eda\u52a8\u8f6e\u6b21",
  "Scrollable table": "\u53ef\u6eda\u52a8\u8868\u683c",
  "Scrolled": "\u5df2\u6eda\u52a8",
  "Scrolled down in Browser": "\u5df2\u5728\u6d4f\u89c8\u5668\u4e2d\u5411\u4e0b\u6eda\u52a8",
  "Scrolled in Browser": "\u5df2\u5728\u6d4f\u89c8\u5668\u4e2d\u6eda\u52a8",
  "Scrolled up in Browser": "\u5df2\u5728\u6d4f\u89c8\u5668\u4e2d\u5411\u4e0a\u6eda\u52a8",
  "Scrolling down": "\u6b63\u5728\u5411\u4e0b\u6eda\u52a8",
  "Scrolling down in Browser": "\u6b63\u5728\u6d4f\u89c8\u5668\u4e2d\u5411\u4e0b\u6eda\u52a8",
  "Scrolling in Browser": "\u6b63\u5728\u6d4f\u89c8\u5668\u4e2d\u6eda\u52a8",
  "Scrolling up in Browser": "\u6b63\u5728\u6d4f\u89c8\u5668\u4e2d\u5411\u4e0a\u6eda\u52a8",
  "Search": "\u641c\u7d22",
  "Search Conversations": "\u641c\u7d22\u5bf9\u8bdd",
  "Search Google Drive": "\u641c\u7d22 Google Drive",
  "Search Hosts...": "\u641c\u7d22\u4e3b\u673a...",
  "Search Hosts\u2026": "\u641c\u7d22\u4e3b\u673a\u2026",
  "Search MCP servers by name": "\u6309\u540d\u79f0\u641c\u7d22 MCP \u670d\u52a1\u5668",
  "Search Projects": "\u641c\u7d22\u9879\u76ee",
  "Search Projects\u2026": "\u641c\u7d22\u9879\u76ee\u2026",
  "Search Recent Workspaces": "\u641c\u7d22\u6700\u8fd1\u6253\u5f00\u7684\u5de5\u4f5c\u533a",
  "Search Remote\u2026": "\u641c\u7d22\u8fdc\u7a0b\u73af\u5883\u2026",
  "Search Repositories...": "\u641c\u7d22\u4ee3\u7801\u4ed3\u5e93...",
  "Search Repositories\u2026": "\u641c\u7d22\u4ee3\u7801\u4ed3\u5e93\u2026",
  "Search Workspaces\u2026": "\u641c\u7d22\u5de5\u4f5c\u533a\u2026",
  "Search branches": "\u641c\u7d22\u5206\u652f",
  "Search by name or identity...": "\u6309\u540d\u79f0\u6216\u8eab\u4efd\u6807\u8bc6\u641c\u7d22...",
  "Search by name or identity\u2026": "\u6309\u540d\u79f0\u6216\u8eab\u4efd\u6807\u8bc6\u641c\u7d22\u2026",
  "Search by name or username": "\u6309\u59d3\u540d\u6216\u7528\u6237\u540d\u641c\u7d22",
  "Search complete": "\u641c\u7d22\u5b8c\u6210",
  "Search connectors": "\u641c\u7d22\u8fde\u63a5\u5668",
  "Search conversations": "\u641c\u7d22\u5bf9\u8bdd",
  "Search conversations, commands, and code...": "\u641c\u7d22\u5bf9\u8bdd\u3001\u547d\u4ee4\u4e0e\u4ee3\u7801...",
  "Search conversations, commands, and code\u2026": "\u641c\u7d22\u5bf9\u8bdd\u3001\u547d\u4ee4\u4e0e\u4ee3\u7801\u2026",
  "Search conversations...": "\u641c\u7d22\u5bf9\u8bdd...",
  "Search conversations\u2026": "\u641c\u7d22\u5bf9\u8bdd\u2026",
  "Search customizations...": "\u641c\u7d22\u81ea\u5b9a\u4e49\u914d\u7f6e...",
  "Search customizations\u2026": "\u641c\u7d22\u81ea\u5b9a\u4e49\u914d\u7f6e\u2026",
  "Search failed": "\u641c\u7d22\u5931\u8d25",
  "Search file contents...": "\u641c\u7d22\u6587\u4ef6\u5185\u5bb9...",
  "Search file contents\u2026": "\u641c\u7d22\u6587\u4ef6\u5185\u5bb9\u2026",
  "Search files...": "\u641c\u7d22\u6587\u4ef6...",
  "Search files\u2026": "\u641c\u7d22\u6587\u4ef6\u2026",
  "Search filters...": "\u641c\u7d22\u7b5b\u9009\u6761\u4ef6...",
  "Search filters\u2026": "\u641c\u7d22\u7b5b\u9009\u6761\u4ef6\u2026",
  "Search flags": "\u641c\u7d22\u5b9e\u9a8c\u6807\u5fd7",
  "Search for MCP servers to add to your configuration": "\u641c\u7d22\u5e76\u6dfb\u52a0 MCP \u670d\u52a1\u5230\u914d\u7f6e\u4e2d",
  "Search for commands...": "\u641c\u7d22\u547d\u4ee4...",
  "Search for commands\u2026": "\u641c\u7d22\u547d\u4ee4\u2026",
  "Search for content to open": "\u641c\u7d22\u8981\u6253\u5f00\u7684\u5185\u5bb9",
  "Search for conversations...": "\u641c\u7d22\u5bf9\u8bdd...",
  "Search for conversations\u2026": "\u641c\u7d22\u5bf9\u8bdd\u2026",
  "Search for files in the project...": "\u641c\u7d22\u9879\u76ee\u4e2d\u7684\u6587\u4ef6...",
  "Search history...": "\u641c\u7d22\u5386\u53f2...",
  "Search history\u2026": "\u641c\u7d22\u5386\u53f2\u2026",
  "Search identities": "\u641c\u7d22\u8eab\u4efd",
  "Search in document...": "\u5728\u6587\u6863\u4e2d\u641c\u7d22...",
  "Search languages to add (e.g. English, Spanish, \u4e2d\u6587, yue)...": "\u641c\u7d22\u8981\u6dfb\u52a0\u7684\u8bed\u8a00\uff08\u4f8b\u5982 English\u3001Spanish\u3001\u4e2d\u6587\u3001\u7ca4\u8bed\uff09...",
  "Search languages to add (e.g. English, Spanish, \u4e2d\u6587, yue)\u2026": "\u641c\u7d22\u8981\u6dfb\u52a0\u7684\u8bed\u8a00\uff08\u5982 English\u3001\u4e2d\u6587\u3001\u7ca4\u8bed\uff09\u2026",
  "Search messages in this chat": "\u5728\u6b64\u5bf9\u8bdd\u4e2d\u641c\u7d22\u6d88\u606f",
  "Search messages\u2026": "\u641c\u7d22\u6d88\u606f\u2026",
  "Search or enter a URL": "\u641c\u7d22\u6216\u8f93\u5165\u7f51\u5740 URL",
  "Search past workspaces...": "\u641c\u7d22\u5386\u53f2\u5de5\u4f5c\u533a...",
  "Search past workspaces\u2026": "\u641c\u7d22\u5386\u53f2\u5de5\u4f5c\u533a\u2026",
  "Search past worktrees...": "\u641c\u7d22\u5386\u53f2\u5de5\u4f5c\u6811...",
  "Search past worktrees\u2026": "\u641c\u7d22\u5386\u53f2\u5de5\u4f5c\u6811\u2026",
  "Search projects...": "\u641c\u7d22\u9879\u76ee...",
  "Search projects\u2026": "\u641c\u7d22\u9879\u76ee\u2026",
  "Search results": "\u641c\u7d22\u7ed3\u679c",
  "Search settings": "\u641c\u7d22\u8bbe\u7f6e",
  "Search shortcuts": "\u641c\u7d22\u5feb\u6377\u952e",
  "Search shortcuts...": "\u641c\u7d22\u5feb\u6377\u952e...",
  "Search sites": "\u641c\u7d22\u7ad9\u70b9",
  "Search sites...": "\u641c\u7d22\u7ad9\u70b9...",
  "Search sites\u2026": "\u641c\u7d22\u7ad9\u70b9\u2026",
  "Search tabs, files and more": "\u641c\u7d22\u9009\u9879\u5361\u3001\u6587\u4ef6\u53ca\u66f4\u591a\u5185\u5bb9",
  "Search triggers...": "\u641c\u7d22\u89e6\u53d1\u5668...",
  "Search triggers\u2026": "\u641c\u7d22\u89e6\u53d1\u5668\u2026",
  "Search workspace files": "\u641c\u7d22\u5de5\u4f5c\u533a\u6587\u4ef6",
  "Search workspace folders": "\u641c\u7d22\u5de5\u4f5c\u533a\u6587\u4ef6\u5939",
  "Searched": "\u5df2\u641c\u7d22",
  "Searched files": "\u5df2\u641c\u7d22\u6587\u4ef6",
  "Searched for files": "\u5df2\u641c\u7d22\u6587\u4ef6",
  "Searched web": "\u5df2\u641c\u7d22\u7f51\u9875",
  "Searching": "\u6b63\u5728\u641c\u7d22",
  "Searching messages...": "\u6b63\u5728\u641c\u7d22\u6d88\u606f...",
  "Searching messages\u2026": "\u6b63\u5728\u641c\u7d22\u6d88\u606f\u2026",
  "Searching older messages": "\u6b63\u5728\u641c\u7d22\u66f4\u65e9\u7684\u6d88\u606f",
  "Searching older messages\u2026": "\u6b63\u5728\u641c\u7d22\u66f4\u65e9\u6d88\u606f\u2026",
  "Searching...": "\u641c\u7d22\u4e2d...",
  "Searching\u2026": "\u6b63\u5728\u641c\u7d22\u2026",
  "Secret value": "\u5bc6\u94a5\u503c",
  "Secret value is required.": "\u5bc6\u94a5\u503c\u4e3a\u5fc5\u586b\u9879\u3002",
  "Sections": "\u5206\u533a",
  "Security": "\u5b89\u5168",
  "Security Preset": "\u5b89\u5168\u9884\u8bbe\u7b56\u7565",
  "Security preset": "\u5b89\u5168\u9884\u8bbe",
  "See Activity": "\u67e5\u770b\u6d3b\u52a8\u8bb0\u5f55",
  "See Plans": "\u67e5\u770b\u65b9\u6848",
  "See all": "\u67e5\u770b\u5168\u90e8",
  "See all conversations": "\u67e5\u770b\u5168\u90e8\u5bf9\u8bdd",
  "See less": "\u6536\u8d77",
  "See less in Plugins": "\u6536\u8d77\u63d2\u4ef6\u5217\u8868",
  "See more": "\u67e5\u770b\u66f4\u591a",
  "See more in Plugins": "\u67e5\u770b\u66f4\u591a\u63d2\u4ef6",
  "See more results": "\u67e5\u770b\u66f4\u591a\u7ed3\u679c",
  "See our": "\u8bf7\u53c2\u9605\u6211\u4eec\u7684",
  "Seek": "\u5b9a\u4f4d\u8fdb\u5ea6",
  "Select": "\u9009\u62e9",
  "Select All": "\u5168\u9009",
  "Select Billing Model": "\u9009\u62e9\u8ba1\u8d39\u6a21\u5f0f",
  "Select CitC workspace": "\u9009\u62e9 CitC \u5de5\u4f5c\u533a",
  "Select Download Folder": "\u9009\u62e9\u4e0b\u8f7d\u6587\u4ef6\u5939",
  "Select Environment": "\u9009\u62e9\u73af\u5883",
  "Select Folder(s)": "\u9009\u62e9\u6587\u4ef6\u5939",
  "Select Google Drive files or folders": "\u9009\u62e9 Google \u4e91\u7aef\u786c\u76d8\u6587\u4ef6\u6216\u6587\u4ef6\u5939",
  "Select License": "\u9009\u62e9\u8bb8\u53ef\u8bc1",
  "Select Model": "\u9009\u62e9\u6a21\u578b",
  "Select Model to Send Message": "\u9009\u62e9\u53d1\u9001\u6d88\u606f\u6240\u7528\u6a21\u578b",
  "Select Next Conversation": "\u9009\u62e9\u4e0b\u4e00\u4e2a\u5bf9\u8bdd",
  "Select Previous Conversation": "\u9009\u62e9\u4e0a\u4e00\u4e2a\u5bf9\u8bdd",
  "Select Project": "\u9009\u62e9\u9879\u76ee",
  "Select Resource(s)": "\u9009\u62e9\u8d44\u6e90",
  "Select Sidebar Item 1": "\u9009\u62e9\u4fa7\u8fb9\u680f\u7b2c 1 \u9879",
  "Select Sidebar Item 2": "\u9009\u62e9\u4fa7\u8fb9\u680f\u7b2c 2 \u9879",
  "Select Sidebar Item 3": "\u9009\u62e9\u4fa7\u8fb9\u680f\u7b2c 3 \u9879",
  "Select Sidebar Item 4": "\u9009\u62e9\u4fa7\u8fb9\u680f\u7b2c 4 \u9879",
  "Select Sidebar Item 5": "\u9009\u62e9\u4fa7\u8fb9\u680f\u7b2c 5 \u9879",
  "Select Sidebar Item 6": "\u9009\u62e9\u4fa7\u8fb9\u680f\u7b2c 6 \u9879",
  "Select Sidebar Item 7": "\u9009\u62e9\u4fa7\u8fb9\u680f\u7b2c 7 \u9879",
  "Select Sidebar Item 8": "\u9009\u62e9\u4fa7\u8fb9\u680f\u7b2c 8 \u9879",
  "Select Sidebar Item 9": "\u9009\u62e9\u4fa7\u8fb9\u680f\u7b2c 9 \u9879",
  "Select Theme": "\u9009\u62e9\u4e3b\u9898",
  "Select Workspace": "\u9009\u62e9\u5de5\u4f5c\u533a",
  "Select Worktree": "\u9009\u62e9\u5de5\u4f5c\u6811",
  "Select a folder.": "\u9009\u62e9\u4e00\u4e2a\u6587\u4ef6\u5939\u3002",
  "Select a model": "\u9009\u62e9\u4e00\u4e2a\u6a21\u578b",
  "Select a model in the model selector": "\u8bf7\u5728\u6a21\u578b\u9009\u62e9\u5668\u4e2d\u9009\u62e9\u6a21\u578b",
  "Select a model to send message": "\u9009\u62e9\u4e00\u4e2a\u6a21\u578b\u4ee5\u53d1\u9001\u6d88\u606f",
  "Select a model using the model selector in the input box": "\u8bf7\u901a\u8fc7\u8f93\u5165\u6846\u65c1\u7684\u6a21\u578b\u9009\u62e9\u5668\u9009\u62e9\u6a21\u578b",
  "Select a passkey account to continue:": "\u8bf7\u9009\u62e9\u4e00\u4e2a\u901a\u884c\u5bc6\u94a5\u8d26\u6237\u4ee5\u7ee7\u7eed\uff1a",
  "Select all in": "\u5168\u9009\u5185\u5bb9\uff1a",
  "Select an option": "\u8bf7\u9009\u62e9\u4e00\u9879",
  "Select an option...": "\u8bf7\u9009\u62e9...",
  "Select an option\u2026": "\u8bf7\u9009\u62e9\u2026",
  "Select another model": "\u9009\u62e9\u5176\u4ed6\u6a21\u578b",
  "Select branch": "\u9009\u62e9\u5206\u652f",
  "Select category to search...": "\u9009\u62e9\u8981\u641c\u7d22\u7684\u5206\u7c7b...",
  "Select category to search\u2026": "\u9009\u62e9\u8981\u641c\u7d22\u7684\u5206\u7c7b\u2026",
  "Select model, current": "\u9009\u62e9\u6a21\u578b\uff0c\u5f53\u524d\u4e3a",
  "Select or enter a workspace URI": "\u9009\u62e9\u6216\u8f93\u5165\u5de5\u4f5c\u533a URI",
  "Select text in the PDF and click + Add to start commenting.": "\u5728 PDF \u4e2d\u9009\u4e2d\u6587\u672c\uff0c\u7136\u540e\u70b9\u51fb\u201c+ \u6dfb\u52a0\u201d\u5373\u53ef\u5f00\u59cb\u6279\u6ce8\u3002",
  "Select text in the artifact to add a comment": "\u9009\u4e2d\u4ea7\u7269\u4e2d\u7684\u4efb\u610f\u6587\u5b57\u5373\u53ef\u6dfb\u52a0\u8bc4\u8bba",
  "Select the latest snapshot from the": "\u4ece\u4ee5\u4e0b\u5217\u8868\u4e2d\u9009\u62e9\u6700\u65b0\u5feb\u7167\uff1a",
  "Select the workspace type that will be used for new conversations started with the New Workspace option.": "\u9009\u62e9\u901a\u8fc7\u201c\u65b0\u5efa\u5de5\u4f5c\u533a\u201d\u542f\u52a8\u65b0\u5bf9\u8bdd\u65f6\u9ed8\u8ba4\u521b\u5efa\u7684\u5de5\u4f5c\u533a\u7c7b\u578b\u3002",
  "Select workspace": "\u9009\u62e9\u5de5\u4f5c\u533a",
  "Select workspace to send message": "\u9009\u62e9\u4e00\u4e2a\u5de5\u4f5c\u533a\u4ee5\u53d1\u9001\u6d88\u606f",
  "Select your license": "\u9009\u62e9\u60a8\u7684\u8bb8\u53ef\u8bc1",
  "Selected Model": "\u5f53\u524d\u9009\u4e2d\u6a21\u578b",
  "Selected Option in Browser": "\u5df2\u5728\u6d4f\u89c8\u5668\u4e2d\u9009\u62e9\u9009\u9879",
  "Selected dictation languages": "\u5df2\u9009\u62e9\u7684\u542c\u5199\u8bed\u8a00",
  "Selected element preview": "\u9009\u4e2d\u5143\u7d20\u9884\u89c8",
  "Selected region": "\u5df2\u9009\u533a\u57df",
  "Selecting Option in Browser": "\u6b63\u5728\u6d4f\u89c8\u5668\u4e2d\u9009\u62e9\u9009\u9879",
  "Selecting option": "\u6b63\u5728\u9009\u62e9\u9009\u9879",
  "Self": "\u672c\u4eba",
  "Self-watch target presets": "\u4e2a\u4eba\u76d1\u542c\u76ee\u6807\u9884\u8bbe",
  "Semantic searched": "\u5df2\u8bed\u4e49\u641c\u7d22",
  "Semantic searching": "\u6b63\u5728\u8bed\u4e49\u641c\u7d22",
  "Send": "\u53d1\u9001",
  "Send Feedback": "\u53d1\u9001\u53cd\u9988",
  "Send Immediately": "\u7acb\u5373\u53d1\u9001",
  "Send Message": "\u53d1\u9001\u6d88\u606f",
  "Send Now": "\u7acb\u5373\u53d1\u9001",
  "Send a message in the main conversation first to start a side question": "\u8bf7\u5148\u5728\u4e3b\u5bf9\u8bdd\u4e2d\u53d1\u9001\u4e00\u6761\u6d88\u606f\uff0c\u7136\u540e\u518d\u53d1\u8d77\u652f\u7ebf\u63d0\u95ee",
  "Send command input?": "\u662f\u5426\u5411\u547d\u4ee4\u53d1\u9001\u8f93\u5165\u5185\u5bb9\uff1f",
  "Send failed": "\u53d1\u9001\u5931\u8d25",
  "Send feedback as": "\u63d0\u4ea4\u53cd\u9988\u8eab\u4efd\uff1a",
  "Send feedback as ": "\u63d0\u4ea4\u53cd\u9988\u8eab\u4efd\uff1a",
  "Send message": "\u53d1\u9001\u6d88\u606f",
  "Send messages with the keyboard's Enter key instead of starting a new line.": "\u4f7f\u7528\u952e\u76d8 Enter \u952e\u76f4\u63a5\u53d1\u9001\u6d88\u606f\uff0c\u800c\u4e0d\u662f\u6362\u884c\u3002",
  "Send reply": "\u53d1\u9001\u56de\u590d",
  "Sending is currently disabled": "\u5f53\u524d\u65e0\u6cd5\u53d1\u9001",
  "Sending message": "\u6b63\u5728\u53d1\u9001\u6d88\u606f",
  "Sending transcribed message...": "\u6b63\u5728\u53d1\u9001\u8bed\u97f3\u8f6c\u5199\u6d88\u606f...",
  "Sending transcribed message\u2026": "\u6b63\u5728\u53d1\u9001\u8bed\u97f3\u8f6c\u5199\u6d88\u606f\u2026",
  "Sends after agent finishes working": "\u5c06\u5728\u667a\u80fd\u4f53\u5b8c\u6210\u5f53\u524d\u4efb\u52a1\u540e\u53d1\u9001",
  "Sends after agent finishes working.": "\u5c06\u5728\u667a\u80fd\u4f53\u5b8c\u6210\u5f53\u524d\u4efb\u52a1\u540e\u53d1\u9001\u3002",
  "Sends after background work finishes.": "\u5c06\u5728\u540e\u53f0\u5de5\u4f5c\u5b8c\u6210\u540e\u53d1\u9001\u3002",
  "Sent": "\u5df2\u53d1\u9001",
  "Sent Message": "\u5df2\u53d1\u9001\u6d88\u606f",
  "Sent as a quiet FYI (delivered on next turn without waking agent)": "\u5df2\u4f5c\u4e3a\u9759\u9ed8\u5907\u6ce8\u53d1\u9001\uff08\u5c06\u5728\u4e0b\u4e00\u8f6e\u6b21\u968f\u9644\u9001\u8fbe\uff0c\u4e0d\u6253\u65ad\u5f53\u524d\u667a\u80fd\u4f53\uff09",
  "Server Arguments": "\u542f\u52a8\u53c2\u6570",
  "Server Command": "\u542f\u52a8\u547d\u4ee4",
  "Server Environment Variables": "\u73af\u5883\u53d8\u91cf",
  "Server Name": "\u670d\u52a1\u540d\u79f0",
  "Server Transport": "\u4f20\u8f93\u534f\u8bae",
  "Server URL": "\u670d\u52a1\u5730\u5740 (URL)",
  "Services this plugin connects to on your behalf.": "\u6b64\u63d2\u4ef6\u5c06\u4ee3\u8868\u60a8\u8fde\u63a5\u5e76\u8bbf\u95ee\u4ee5\u4e0b\u670d\u52a1\u3002",
  "Session Summary": "\u4f1a\u8bdd\u6458\u8981",
  "Set Project Name": "\u8bbe\u7f6e\u9879\u76ee\u540d\u79f0",
  "Set at least one scope filter": "\u8bf7\u81f3\u5c11\u8bbe\u7f6e\u4e00\u4e2a\u8303\u56f4\u7b5b\u9009\u6761\u4ef6",
  "Set the rules, define the boundaries.": "\u8bbe\u5b9a\u884c\u4e3a\u89c4\u5219\uff0c\u5212\u5b9a\u5b89\u5168\u8fb9\u754c\u3002",
  "Set the volume of agent sounds.": "\u8bbe\u7f6e\u667a\u80fd\u4f53\u63d0\u793a\u97f3\u97f3\u91cf\u3002",
  "Set up": "\u8bbe\u7f6e",
  "Set up authentication": "\u914d\u7f6e\u8eab\u4efd\u8ba4\u8bc1",
  "Set up my environment": "\u914d\u7f6e\u6211\u7684\u5f00\u53d1\u73af\u5883",
  "Sets the `workspaceUri` URL parameter and reloads, repointing the active workspace. Pick a folder from an existing project or enter a custom URI (e.g. file:///path/to/workspace).": "\u8bbe\u7f6e `workspaceUri` URL \u53c2\u6570\u5e76\u91cd\u65b0\u52a0\u8f7d\u4ee5\u91cd\u65b0\u6307\u5411\u5f53\u524d\u5de5\u4f5c\u533a\u3002\u60a8\u53ef\u4ece\u5df2\u6709\u9879\u76ee\u4e2d\u9009\u62e9\u6587\u4ef6\u5939\uff0c\u6216\u8f93\u5165\u81ea\u5b9a\u4e49 URI\uff08\u5982 file:///path/to/workspace\uff09\u3002",
  "Setting": "\u8bbe\u7f6e",
  "Setting up...": "\u6b63\u5728\u521d\u59cb\u5316\u8bbe\u7f6e...",
  "Setting up\u2026": "\u6b63\u5728\u8bbe\u7f6e\u2026",
  "Settings": "\u8bbe\u7f6e",
  "Settings -": "\u8bbe\u7f6e -",
  "Settings Unavailable": "\u8bbe\u7f6e\u6682\u4e0d\u53ef\u7528",
  "Settings search results": "\u8bbe\u7f6e\u641c\u7d22\u7ed3\u679c",
  "Settings \u2197": "\u8bbe\u7f6e \u2197",
  "Setup": "\u521d\u59cb\u5316\u914d\u7f6e",
  "Setup required": "\u9700\u8981\u521d\u59cb\u5316\u914d\u7f6e",
  "Setup script": "\u521d\u59cb\u5316\u811a\u672c",
  "Setup script failed.": "\u521d\u59cb\u5316\u811a\u672c\u8fd0\u884c\u5931\u8d25\u3002",
  "Setup script ran successfully.": "\u521d\u59cb\u5316\u811a\u672c\u8fd0\u884c\u6210\u529f\u3002",
  "Share": "\u5206\u4eab",
  "Share Conversation": "\u5206\u4eab\u5bf9\u8bdd",
  "Share your referral link with friends": "\u5c06\u60a8\u7684\u63a8\u8350\u94fe\u63a5\u5206\u4eab\u7ed9\u597d\u53cb",
  "Shared home directory": "\u5171\u4eab\u4e3b\u76ee\u5f55",
  "Shares this repository, with a working copy of its own. Uncommitted changes stay behind.": "\u5171\u4eab\u540c\u4e00\u4ed3\u5e93\u5e76\u62e5\u6709\u72ec\u7acb\u5de5\u4f5c\u526f\u672c\uff0c\u672a\u63d0\u4ea4\u7684\u66f4\u6539\u5c06\u4fdd\u7559\u5728\u539f\u5904\u3002",
  "Shortcuts": "\u5feb\u6377\u952e",
  "Show": "\u663e\u793a",
  "Show 1 earlier step": "\u663e\u793a\u66f4\u65e9\u7684 1 \u4e2a\u6b65\u9aa4",
  "Show All": "\u663e\u793a\u5168\u90e8",
  "Show Automations": "\u663e\u793a\u81ea\u52a8\u5316\u4efb\u52a1",
  "Show Details": "\u663e\u793a\u8be6\u60c5",
  "Show Error": "\u663e\u793a\u9519\u8bef\u8be6\u60c5",
  "Show Less": "\u6536\u8d77\u663e\u793a",
  "Show Plugins": "\u663e\u793a\u63d2\u4ef6",
  "Show Remote Control QR code": "\u663e\u793a\u8fdc\u7a0b\u63a7\u5236\u4e8c\u7ef4\u7801",
  "Show Thumbnail Sidebar": "\u663e\u793a\u7f29\u7565\u56fe\u4fa7\u680f",
  "Show Whitespace Changes": "\u663e\u793a\u7a7a\u767d\u5b57\u7b26\u5dee\u5f02",
  "Show all": "\u663e\u793a\u5168\u90e8",
  "Show all resources": "\u663e\u793a\u5168\u90e8\u8d44\u6e90",
  "Show fewer resources": "\u6536\u8d77\u8d44\u6e90\u5217\u8868",
  "Show full command": "\u663e\u793a\u5b8c\u6574\u547d\u4ee4",
  "Show how full the context window is next to the send button. Click it for a breakdown and to see your model quota.": "\u5728\u53d1\u9001\u6309\u94ae\u65c1\u663e\u793a\u4e0a\u4e0b\u6587\u7a97\u53e3\u5360\u7528\u6bd4\u4f8b\u3002\u70b9\u51fb\u53ef\u67e5\u770b\u660e\u7ec6\u4e0e\u6a21\u578b\u989d\u5ea6\u3002",
  "Show in File Explorer": "\u5728\u6587\u4ef6\u8d44\u6e90\u7ba1\u7406\u5668\u4e2d\u663e\u793a",
  "Show in File Manager": "\u5728\u6587\u4ef6\u7ba1\u7406\u5668\u4e2d\u663e\u793a",
  "Show in Sidebar": "\u5728\u4fa7\u8fb9\u680f\u4e2d\u663e\u793a",
  "Show in folder": "\u5728\u6587\u4ef6\u5939\u4e2d\u6253\u5f00",
  "Show in the list again": "\u91cd\u65b0\u5728\u5217\u8868\u4e2d\u663e\u793a",
  "Show less": "\u6536\u8d77",
  "Show link previews": "\u663e\u793a\u94fe\u63a5\u9884\u89c8",
  "Show matching messages list": "\u663e\u793a\u5339\u914d\u6d88\u606f\u5217\u8868",
  "Show more": "\u663e\u793a\u66f4\u591a",
  "Show or Hide Plugins": "\u663e\u793a\u6216\u9690\u85cf\u63d2\u4ef6",
  "Show system notifications when your action is needed or the agent finishes.": "\u5728\u9700\u8981\u60a8\u64cd\u4f5c\u6216\u667a\u80fd\u4f53\u5b8c\u6210\u4efb\u52a1\u65f6\u663e\u793a\u7cfb\u7edf\u901a\u77e5\u3002",
  "Show token": "\u663e\u793a\u4ee4\u724c",
  "Side Pane UI Available": "\u4fa7\u680f UI \u9762\u677f\u53ef\u7528",
  "Side Panel": "\u4fa7\u8fb9\u9762\u677f",
  "Side Panel Preview": "\u4fa7\u8fb9\u9762\u677f\u9884\u89c8",
  "Side Question": "\u652f\u7ebf\u63d0\u95ee",
  "Side Question Conversation Log": "\u652f\u7ebf\u63d0\u95ee\u5bf9\u8bdd\u8bb0\u5f55",
  "Side Question Selection": "\u5c06\u9009\u4e2d\u5185\u5bb9\u52a0\u5165\u652f\u7ebf\u63d0\u95ee",
  "Side Question:": "\u652f\u7ebf\u63d0\u95ee\uff1a",
  "Side Questions": "\u652f\u7ebf\u63d0\u95ee",
  "Side question answered.": "\u652f\u7ebf\u63d0\u95ee\u5df2\u56de\u7b54\u3002",
  "Sidebar": "\u4fa7\u8fb9\u680f",
  "Sidecar": "\u8f85\u52a9\u8fb9\u680f",
  "Sidecar View": "Sidecar \u8f85\u52a9\u89c6\u56fe",
  "Sidecar error": "\u8f85\u52a9\u8fb9\u680f\u9519\u8bef",
  "Sidecar feature is not available.": "Sidecar \u8f85\u52a9\u529f\u80fd\u6682\u4e0d\u53ef\u7528\u3002",
  "Sign In": "\u767b\u5f55",
  "Sign In with SSO": "\u4f7f\u7528 SSO \u767b\u5f55",
  "Sign Out": "\u9000\u51fa\u767b\u5f55",
  "Sign in": "\u767b\u5f55",
  "Sign in again": "\u91cd\u65b0\u767b\u5f55",
  "Sign in in your browser, then paste the authorization code shown on the callback page.": "\u8bf7\u5728\u6d4f\u89c8\u5668\u4e2d\u5b8c\u6210\u767b\u5f55\uff0c\u7136\u540e\u7c98\u8d34\u56de\u8c03\u9875\u9762\u663e\u793a\u7684\u6388\u6743\u7801\u3002",
  "Sign in needed": "\u9700\u8981\u767b\u5f55",
  "Sign in required": "\u8bf7\u5148\u767b\u5f55",
  "Sign in required.": "\u8bf7\u5148\u767b\u5f55\u8d26\u6237\u3002",
  "Sign in to an app once and your agent can use it on any device. Open an app to see the account it uses or to disconnect it.": "\u53ea\u9700\u767b\u5f55\u4e00\u6b21\u5e94\u7528\uff0c\u60a8\u7684\u667a\u80fd\u4f53\u5373\u53ef\u5728\u4efb\u610f\u8bbe\u5907\u4e0a\u8c03\u7528\u5b83\u3002\u70b9\u5f00\u5177\u4f53\u5e94\u7528\u53ef\u67e5\u770b\u5f53\u524d\u7ed1\u5b9a\u7684\u8d26\u6237\u6216\u65ad\u5f00\u8fde\u63a5\u3002",
  "Sign in to finish setting up this plugin.": "\u8bf7\u767b\u5f55\u4ee5\u5b8c\u6210\u6b64\u63d2\u4ef6\u914d\u7f6e\u3002",
  "Sign in with a different account": "\u5207\u6362\u5176\u4ed6\u8d26\u6237\u767b\u5f55",
  "Sign out": "\u9000\u51fa\u767b\u5f55",
  "Sign out of this server?": "\u786e\u5b9a\u8981\u9000\u51fa\u767b\u5f55\u6b64\u670d\u52a1\u5668\u5417\uff1f",
  "Sign up for newsletters, tips and tricks, and other notifications about": "\u8ba2\u9605\u4ea7\u54c1\u8d44\u8baf\u3001\u4f7f\u7528\u6280\u5de7\u53ca\u76f8\u5173\u66f4\u65b0\u901a\u77e5\uff1a",
  "Sign-in didn't finish. Try again.": "\u767b\u5f55\u672a\u5b8c\u6210\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "Sign-in failed:": "\u767b\u5f55\u5931\u8d25\uff1a",
  "Sign-in required": "\u9700\u8981\u767b\u5f55",
  "Signed in": "\u5df2\u767b\u5f55",
  "Signed in as": "\u5f53\u524d\u767b\u5f55\u8d26\u53f7\uff1a",
  "Signed-in accounts": "\u5df2\u767b\u5f55\u8d26\u6237",
  "Signing Out...": "\u6b63\u5728\u9000\u51fa\u767b\u5f55...",
  "Signing Out\u2026": "\u6b63\u5728\u9000\u51fa\u767b\u5f55\u2026",
  "Signing out...": "\u6b63\u5728\u9000\u51fa\u767b\u5f55...",
  "Signing out\u2026": "\u6b63\u5728\u9000\u51fa\u767b\u5f55\u2026",
  "Simplified interface for research, writing, and everyday tasks.": "\u9762\u5411\u7814\u7a76\u3001\u5199\u4f5c\u548c\u65e5\u5e38\u4efb\u52a1\u7684\u7cbe\u7b80\u754c\u9762\u3002",
  "Simulate a different host (Electron, desktop or mobile Web, Extension, remote control, or installed PWA).": "\u6a21\u62df\u4e0d\u540c\u8fd0\u884c\u5bbf\u4e3b\u73af\u5883\uff08Electron\u3001\u684c\u9762/\u79fb\u52a8\u7aef Web\u3001IDE \u6269\u5c55\u3001\u8fdc\u7a0b\u63a7\u5236\u6216 PWA \u5e94\u7528\uff09\u3002",
  "Simulate a different user cohort (Google, External, Enterprise).": "\u6a21\u62df\u4e0d\u540c\u7528\u6237\u5206\u7ec4\uff08Google \u5185\u90e8\u3001\u5916\u90e8\u7528\u6237\u3001\u4f01\u4e1a\u7528\u6237\uff09\u3002",
  "Simulate running on a different OS.": "\u6a21\u62df\u5728\u4e0d\u540c\u64cd\u4f5c\u7cfb\u7edf\u4e0a\u8fd0\u884c\u3002",
  "Simulated Key Press in Browser": "\u5df2\u5728\u6d4f\u89c8\u5668\u4e2d\u6a21\u62df\u6309\u952e",
  "Simulating Key Press in Browser": "\u6b63\u5728\u6d4f\u89c8\u5668\u4e2d\u6a21\u62df\u6309\u952e",
  "Site data cleared for": "\u5df2\u6e05\u9664\u4ee5\u4e0b\u7ad9\u70b9\u7684\u6570\u636e\uff1a",
  "Sites with cookies": "\u5df2\u4fdd\u5b58 Cookie \u7684\u7ad9\u70b9",
  "Skill": "\u6280\u80fd",
  "Skill deletion is not available.": "\u6682\u4e0d\u652f\u6301\u5220\u9664\u6280\u80fd\u3002",
  "Skill download success": "\u6280\u80fd\u4e0b\u8f7d\u6210\u529f",
  "Skills": "\u6280\u80fd",
  "Skills & Rules": "\u6280\u80fd\u4e0e\u89c4\u5219",
  "Skip": "\u8df3\u8fc7",
  "Skip for now": "\u6682\u65f6\u8df3\u8fc7",
  "Skipped": "\u5df2\u8df3\u8fc7",
  "Skipped command": "\u5df2\u8df3\u8fc7\u547d\u4ee4",
  "Skipping...": "\u6b63\u5728\u8df3\u8fc7...",
  "Slash Commands": "\u5feb\u6377\u659c\u6760\u547d\u4ee4",
  "Snooze for 24 Hours": "24 \u5c0f\u65f6\u5185\u6682\u505c\u63d0\u9192",
  "Software Engineering": "\u8f6f\u4ef6\u5de5\u7a0b",
  "Some non-image binary content was truncated.": "\u90e8\u5206\u975e\u56fe\u50cf\u4e8c\u8fdb\u5236\u5185\u5bb9\u5df2\u88ab\u622a\u65ad\u3002",
  "Some sites block embedding (via X-Frame-Options or CSP) and will show a fallback message. Blocked-page detection is best-effort (based on a load timeout), so it may occasionally be wrong. Use \"Open in new tab\" if a page doesn't load.": "\u90e8\u5206\u7f51\u7ad9\u4f1a\u901a\u8fc7 X-Frame-Options \u6216 CSP \u7981\u6b62\u5d4c\u5165\u9884\u89c8\u5e76\u663e\u793a\u63d0\u793a\u4fe1\u606f\u3002\u62e6\u622a\u68c0\u6d4b\u57fa\u4e8e\u52a0\u8f7d\u8d85\u65f6\u673a\u5236\uff0c\u5076\u6709\u8bef\u5224\uff1b\u82e5\u9875\u9762\u65e0\u6cd5\u52a0\u8f7d\uff0c\u8bf7\u70b9\u51fb\u300c\u5728\u65b0\u6807\u7b7e\u9875\u4e2d\u6253\u5f00\u300d\u3002",
  "Something else (optional)": "\u5176\u4ed6\u8bf4\u660e\uff08\u53ef\u9009\uff09",
  "Something went wrong": "\u51fa\u9519\u4e86",
  "Something went wrong!": "\u51fa\u9519\u4e86\uff01",
  "Something went wrong.": "\u53d1\u751f\u4e86\u672a\u77e5\u9519\u8bef\u3002",
  "Sorry, this account is ineligible to use": "\u62b1\u6b49\uff0c\u6b64\u8d26\u53f7\u6682\u4e0d\u7b26\u5408\u4f7f\u7528\u6761\u4ef6\uff1a",
  "Sort By": "\u6392\u5e8f\u65b9\u5f0f",
  "Sort Conversations": "\u6392\u5e8f\u5bf9\u8bdd",
  "Sort Projects": "\u6392\u5e8f\u9879\u76ee",
  "Sort Workspaces": "\u6392\u5e8f\u5de5\u4f5c\u533a",
  "Sort and filter conversations": "\u6392\u5e8f\u4e0e\u7b5b\u9009\u5bf9\u8bdd",
  "Sort by Date": "\u6309\u65e5\u671f\u6392\u5e8f",
  "Sort by Name": "\u6309\u540d\u79f0\u6392\u5e8f",
  "Sound": "\u58f0\u97f3",
  "Sound Effects": "\u64cd\u4f5c\u97f3\u6548",
  "Source": "\u6765\u6e90",
  "Source:": "\u6765\u6e90\uff1a",
  "Sources": "\u4fe1\u606f\u6765\u6e90",
  "Specifies Agent's behavior when asking for review on artifacts, which are documents it creates to enable a richer conversation experience.": "\u6307\u5b9a\u667a\u80fd\u4f53\u5728\u8bf7\u6c42\u5ba1\u6838\u5176\u521b\u5efa\u7684\u4ea7\u7269\u6587\u6863\u65f6\u7684\u884c\u4e3a\u7b56\u7565\uff0c\u4ee5\u63d0\u4f9b\u66f4\u4e30\u5bcc\u7684\u4ea4\u4e92\u4f53\u9a8c\u3002",
  "Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.": "\u6307\u5b9a\u5206\u6570\u7ebf\u3001\\sqrt \u9876\u7ebf\u3001\u77e9\u9635\u7ad6\u7ebf\u3001\u4e0a\u4e0b\u5212\u7ebf\u4ee5\u53ca\u8fb9\u6846\u7b49\u7ebf\u6761\u7684\u6700\u5c0f\u7c97\u7ec6\uff08\u5355\u4f4d\u4e3a em\uff09\u3002",
  "Speech": "\u8bed\u97f3",
  "Split": "\u5206\u680f",
  "Split Conversation Horizontally": "\u6c34\u5e73\u62c6\u5206\u5bf9\u8bdd\u89c6\u56fe",
  "Split Conversation Vertically": "\u5782\u76f4\u62c6\u5206\u5bf9\u8bdd\u89c6\u56fe",
  "Split Diff": "\u5206\u680f\u5dee\u5f02",
  "Split Down": "\u5411\u4e0b\u5206\u680f",
  "Split Editor Down": "\u5411\u4e0b\u62c6\u5206\u7f16\u8f91\u5668",
  "Split Editor Right": "\u5411\u53f3\u62c6\u5206\u7f16\u8f91\u5668",
  "Split Right": "\u5411\u53f3\u5206\u680f",
  "Split Terminal": "\u62c6\u5206\u7ec8\u7aef",
  "Stable": "\u7a33\u5b9a\u7248",
  "Stage and amend all changes into the current commit": "\u6682\u5b58\u5e76\u5c06\u6240\u6709\u66f4\u6539\u4fee\u8865\u5408\u5e76\u81f3\u5f53\u524d\u63d0\u4ea4",
  "Stage and commit all changes": "\u6682\u5b58\u5e76\u63d0\u4ea4\u6240\u6709\u66f4\u6539",
  "Stage change": "\u6682\u5b58\u66f4\u6539",
  "Staged": "\u5df2\u6682\u5b58",
  "Staged Changes": "\u5df2\u6682\u5b58\u66f4\u6539",
  "Staged index changes and working tree changes": "\u5305\u542b\u5df2\u6682\u5b58\u7d22\u5f15\u66f4\u6539\u4e0e\u5de5\u4f5c\u533a\u672c\u5730\u66f4\u6539",
  "Stalled": "\u5df2\u505c\u6ede",
  "Standalone": "\u72ec\u7acb\u7a97\u53e3",
  "Standalone Terminals": "\u72ec\u7acb\u7ec8\u7aef",
  "Standalone terminals": "\u72ec\u7acb\u7ec8\u7aef",
  "Standard Mode": "\u6807\u51c6\u5b89\u5168\u6a21\u5f0f",
  "Start": "\u542f\u52a8",
  "Start Automation": "\u542f\u52a8\u81ea\u52a8\u5316",
  "Start Dictation": "\u5f00\u59cb\u542c\u5199",
  "Start Live Chat": "\u5f00\u542f\u5b9e\u65f6\u8bed\u97f3\u5bf9\u8bdd",
  "Start Plugin": "\u542f\u52a8\u63d2\u4ef6",
  "Start Speaking": "\u5f00\u59cb\u6717\u8bfb",
  "Start Voice Recording": "\u5f00\u59cb\u8bed\u97f3\u5f55\u5236",
  "Start Voice mode": "\u5f00\u542f\u8bed\u97f3\u6a21\u5f0f",
  "Start at Login": "\u5f00\u673a\u81ea\u542f\u52a8",
  "Start it again.": "\u91cd\u65b0\u542f\u52a8\u3002",
  "Start without a workspace, for general questions.": "\u4e0d\u5173\u8054\u5de5\u4f5c\u533a\u76f4\u63a5\u5f00\u59cb\uff08\u9002\u5408\u5e38\u89c4\u95ee\u7b54\uff09\u3002",
  "Started": "\u5df2\u542f\u52a8",
  "Started during": "\u542f\u52a8\u4e8e",
  "Started from": "\u542f\u52a8\u6765\u6e90",
  "Starting": "\u6b63\u5728\u542f\u52a8",
  "Starting preview\u2026": "\u6b63\u5728\u542f\u52a8\u9884\u89c8\u2026",
  "Starting search": "\u6b63\u5728\u5f00\u59cb\u641c\u7d22",
  "Starting terminal...": "\u6b63\u5728\u542f\u52a8\u7ec8\u7aef...",
  "Starting terminal\u2026": "\u6b63\u5728\u542f\u52a8\u7ec8\u7aef\u2026",
  "Starting the conversation...": "\u6b63\u5728\u5f00\u542f\u5bf9\u8bdd...",
  "Starting the conversation\u2026": "\u6b63\u5728\u5f00\u542f\u5bf9\u8bdd\u2026",
  "Starting...": "\u6b63\u5728\u542f\u52a8...",
  "Startup failed": "\u542f\u52a8\u5931\u8d25",
  "Status": "\u72b6\u6001",
  "Stay up to date.": "\u968f\u65f6\u638c\u63e1\u6700\u65b0\u52a8\u6001\u3002",
  "Stdio Transport": "\u6807\u51c6\u8f93\u5165\u8f93\u51fa (Stdio)",
  "Steer while it works...": "\u8fd0\u884c\u671f\u95f4\u968f\u65f6\u8865\u5145\u5fae\u8c03\u6307\u4ee4...",
  "Steer while it works\u2026": "\u4efb\u52a1\u8fd0\u884c\u4e2d\uff0c\u968f\u65f6\u53ef\u5fae\u8c03\u6307\u4ee4\u2026",
  "Step Type": "\u6b65\u9aa4\u7c7b\u578b",
  "Steps": "\u6b65\u9aa4",
  "Steps to Reproduce": "\u91cd\u73b0\u6b65\u9aa4\u8bf4\u660e",
  "Steps to reproduce the issue": "\u91cd\u73b0\u6b65\u9aa4",
  "Still running": "\u4ecd\u5728\u8fd0\u884c",
  "Stop": "\u505c\u6b62",
  "Stop All Subagents": "\u505c\u6b62\u5168\u90e8\u5b50\u667a\u80fd\u4f53",
  "Stop Editing": "\u505c\u6b62\u7f16\u8f91",
  "Stop Execution": "\u505c\u6b62\u6267\u884c",
  "Stop Recording": "\u505c\u6b62\u5f55\u5236",
  "Stop Recording and Send": "\u505c\u6b62\u5f55\u97f3\u5e76\u53d1\u9001",
  "Stop SSH Server...": "\u505c\u6b62 SSH \u670d\u52a1...",
  "Stop SSH Server\u2026": "\u505c\u6b62 SSH \u670d\u52a1\u5668\u2026",
  "Stop SSH server": "\u505c\u6b62 SSH \u670d\u52a1\u5668",
  "Stop Side Question": "\u505c\u6b62\u652f\u7ebf\u63d0\u95ee",
  "Stop Speaking": "\u505c\u6b62\u6717\u8bfb",
  "Stop Subagent": "\u505c\u6b62\u5b50\u667a\u80fd\u4f53",
  "Stop Task": "\u505c\u6b62\u4efb\u52a1",
  "Stop Voice Recording": "\u505c\u6b62\u8bed\u97f3\u5f55\u5236",
  "Stop all agents": "\u505c\u6b62\u6240\u6709\u667a\u80fd\u4f53",
  "Stop generating": "\u505c\u6b62\u751f\u6210",
  "Stop recording": "\u505c\u6b62\u5f55\u5236",
  "Stop side question": "\u505c\u6b62\u652f\u7ebf\u63d0\u95ee",
  "Stop subagent": "\u505c\u6b62\u5b50\u667a\u80fd\u4f53",
  "Stop this agent": "\u505c\u6b62\u6b64\u667a\u80fd\u4f53",
  "Stop transcription": "\u505c\u6b62\u8bed\u97f3\u8f6c\u5199",
  "Stopped": "\u5df2\u505c\u6b62",
  "Stopping...": "\u6b63\u5728\u505c\u6b62...",
  "Stopping\u2026": "\u6b63\u5728\u505c\u6b62\u2026",
  "Stored and mounted in your cloud environment": "\u5df2\u4fdd\u5b58\u5e76\u6302\u8f7d\u81f3\u60a8\u7684\u4e91\u7aef\u8fd0\u884c\u73af\u5883\u4e2d",
  "Stream and control": "\u5b9e\u65f6\u753b\u9762\u4e0e\u63a7\u5236",
  "Strict Mode": "\u4e25\u683c\u5b89\u5168\u6a21\u5f0f",
  "Strong": "\u5f3a",
  "Subagent": "\u5b50\u667a\u80fd\u4f53",
  "Subagent Conversation": "\u5b50\u667a\u80fd\u4f53\u5bf9\u8bdd",
  "Subagent cleared": "\u5b50\u667a\u80fd\u4f53\u5df2\u6e05\u7406",
  "Subagent ended": "\u5b50\u667a\u80fd\u4f53\u5df2\u7ed3\u675f",
  "Subagent is blocked and needs your decision.": "\u5b50\u667a\u80fd\u4f53\u5df2\u963b\u585e\uff0c\u9700\u8981\u60a8\u505a\u51fa\u51b3\u5b9a\u3002",
  "Subagent needs approval": "\u5b50\u667a\u80fd\u4f53\u9700\u8981\u6279\u51c6",
  "Subagent stopped with an error before finishing.": "\u5b50\u667a\u80fd\u4f53\u5728\u5b8c\u6210\u524d\u56e0\u9519\u8bef\u505c\u6b62\u3002",
  "Subagent worker": "\u5b50\u667a\u80fd\u4f53\u5de5\u4f5c\u8282\u70b9",
  "Subagents": "\u5b50\u667a\u80fd\u4f53",
  "Submit": "\u63d0\u4ea4",
  "Submit Appeal": "\u63d0\u4ea4\u7533\u8bc9",
  "Submit Feedback": "\u63d0\u4ea4\u53cd\u9988",
  "Submit Prompt (Alternate to Enter)": "\u63d0\u4ea4\u63d0\u793a\u8bcd\uff08\u66ff\u4ee3 Enter \u7684\u5feb\u6377\u952e\uff09",
  "Submit code": "\u63d0\u4ea4\u6388\u6743\u7801",
  "Submit comment": "\u63d0\u4ea4\u8bc4\u8bba",
  "Submitting...": "\u6b63\u5728\u63d0\u4ea4...",
  "Subscription": "\u8ba2\u9605\u65b9\u6848",
  "Substring or list check (e.g.": "\u5b50\u4e32\u6216\u5217\u8868\u5305\u542b\u68c0\u67e5\uff08\u4f8b\u5982",
  "Subtitle": "\u526f\u6807\u9898",
  "Subtitles": "\u5b57\u5e55",
  "Success": "\u6210\u529f",
  "Successfully imported project:": "\u5df2\u6210\u529f\u5bfc\u5165\u9879\u76ee\uff1a",
  "Suggested plugin:": "\u63a8\u8350\u63d2\u4ef6\uff1a",
  "Summarize a spreadsheet": "\u603b\u7ed3\u7535\u5b50\u8868\u683c\u5185\u5bb9",
  "Summarizing call...": "\u6b63\u5728\u603b\u7ed3\u901a\u8bdd\u5185\u5bb9...",
  "Summarizing call\u2026": "\u6b63\u5728\u603b\u7ed3\u901a\u8bdd\u5185\u5bb9\u2026",
  "Switch IDE Workspace": "\u5207\u6362 IDE \u5de5\u4f5c\u533a",
  "Switch Model": "\u5207\u6362\u6a21\u578b",
  "Switch Project": "\u5207\u6362\u9879\u76ee",
  "Switch Roles": "\u5207\u6362\u89d2\u8272",
  "Switch To": "\u5207\u6362\u5230",
  "Switch branch": "\u5207\u6362\u5206\u652f",
  "Switch mic": "\u5207\u6362\u9ea6\u514b\u98ce",
  "Switch to Dark Mode": "\u5207\u6362\u81f3\u6df1\u8272\u6a21\u5f0f",
  "Switch to Light Mode": "\u5207\u6362\u81f3\u6d45\u8272\u6a21\u5f0f",
  "Switch to RTL text direction": "\u5207\u6362\u4e3a\u4ece\u53f3\u5411\u5de6\u6587\u672c\u65b9\u5411",
  "Switch to This Computer": "\u5207\u6362\u56de\u672c\u673a\u8fd0\u884c",
  "Switch to default text direction": "\u6062\u590d\u9ed8\u8ba4\u6587\u672c\u65b9\u5411",
  "Switched to authorization code sign-in": "\u5df2\u5207\u6362\u4e3a\u6388\u6743\u7801\u767b\u5f55",
  "Switching tabs": "\u6b63\u5728\u5207\u6362\u6807\u7b7e\u9875",
  "Sync JJ worktrees to head": "\u5c06 JJ \u5de5\u4f5c\u6811\u540c\u6b65\u5230\u6700\u65b0\u63d0\u4ea4 (head)",
  "Sync newly created JJ worktrees to head when starting a conversation.": "\u5f00\u59cb\u65b0\u5bf9\u8bdd\u65f6\uff0c\u5c06\u65b0\u521b\u5efa\u7684 JJ \u5de5\u4f5c\u6811\u540c\u6b65\u5230\u6700\u65b0\u63d0\u4ea4\u3002",
  "System": "\u8ddf\u968f\u7cfb\u7edf",
  "System Instructions": "\u7cfb\u7edf\u6307\u4ee4",
  "System Message": "\u7cfb\u7edf\u6d88\u606f",
  "System Prompt": "\u7cfb\u7edf\u63d0\u793a\u8bcd",
  "System Settings": "\u7cfb\u7edf\u8bbe\u7f6e",
  "System Theme": "\u8ddf\u968f\u7cfb\u7edf\u4e3b\u9898",
  "System UI": "\u7cfb\u7edf\u754c\u9762",
  "System default": "\u7cfb\u7edf\u9ed8\u8ba4",
  "System default app": "\u7cfb\u7edf\u9ed8\u8ba4\u5e94\u7528",
  "THREAD": "\u4e3b\u9898\u4e32",
  "TOPIC": "\u8bdd\u9898",
  "Table of contents": "\u76ee\u5f55",
  "Table options": "\u8868\u683c\u9009\u9879",
  "Take control failed": "\u63a5\u7ba1\u6d4f\u89c8\u5668\u63a7\u5236\u5931\u8d25",
  "Taking Screenshot": "\u6b63\u5728\u622a\u56fe",
  "Taking longer than usual to load": "\u52a0\u8f7d\u8017\u65f6\u6bd4\u5e73\u65f6\u66f4\u957f",
  "Target": "\u76ee\u6807",
  "Target Tools:": "\u76ee\u6807\u5de5\u5177\uff1a",
  "Target text in PDF...": "\u5b9a\u4f4d PDF \u4e2d\u7684\u6587\u5b57...",
  "Target text in PDF\u2026": "\u5b9a\u4f4d PDF \u4e2d\u7684\u6587\u5b57\u2026",
  "Task": "\u4efb\u52a1",
  "Task Details": "\u4efb\u52a1\u8be6\u60c5",
  "Task History": "\u4efb\u52a1\u5386\u53f2",
  "Task Log": "\u4efb\u52a1\u65e5\u5fd7",
  "Task Logs": "\u4efb\u52a1\u65e5\u5fd7",
  "Task Output": "\u4efb\u52a1\u8f93\u51fa",
  "Task not found": "\u672a\u627e\u5230\u4efb\u52a1",
  "Telemetry": "\u9065\u6d4b\u6570\u636e",
  "Telemetry is disabled in Settings": "\u5df2\u5728\u8bbe\u7f6e\u4e2d\u7981\u7528\u9065\u6d4b",
  "Telemetry is off for all conversations.": "\u6240\u6709\u5bf9\u8bdd\u7684\u9065\u6d4b\u6536\u96c6\u5747\u5df2\u5173\u95ed\u3002",
  "Telemetry is off for this conversation.": "\u5f53\u524d\u5bf9\u8bdd\u7684\u9065\u6d4b\u6536\u96c6\u5df2\u5173\u95ed\u3002",
  "Telemetry is turned off for your account.": "\u60a8\u7684\u8d26\u53f7\u5df2\u5173\u95ed\u9065\u6d4b\u7edf\u8ba1\u3002",
  "Telemetry is turned off in settings": "\u8bbe\u7f6e\u4e2d\u5df2\u5173\u95ed\u9065\u6d4b\u7edf\u8ba1",
  "Telemetry will be disabled for this conversation; click to enable.": "\u5f53\u524d\u5bf9\u8bdd\u672a\u5f00\u542f\u9065\u6d4b\uff0c\u70b9\u51fb\u542f\u7528\u3002",
  "Telemetry will be enabled for this conversation; click to disable.": "\u5f53\u524d\u5bf9\u8bdd\u5df2\u5f00\u542f\u9065\u6d4b\uff0c\u70b9\u51fb\u5173\u95ed\u3002",
  "Temperature": "\u6e29\u5ea6\u53c2\u6570",
  "Terminal": "\u7ec8\u7aef",
  "Terminal & Tooling Permissions": "\u7ec8\u7aef\u4e0e\u5de5\u5177\u6743\u9650",
  "Terminal Command Auto Execution": "\u7ec8\u7aef\u547d\u4ee4\u81ea\u52a8\u6267\u884c",
  "Terminal Command Execution Policy": "\u7ec8\u7aef\u547d\u4ee4\u6267\u884c\u7b56\u7565",
  "Terminal Commands": "\u7ec8\u7aef\u547d\u4ee4",
  "Terminal Execution Policy": "\u7ec8\u7aef\u6267\u884c\u7b56\u7565",
  "Terminal Font Size": "\u7ec8\u7aef\u5b57\u53f7",
  "Terminal command auto execution": "\u7ec8\u7aef\u547d\u4ee4\u81ea\u52a8\u6267\u884c",
  "Terminal command automatically proceeds if the command runs inside the sandbox. Otherwise, it requests review.": "\u82e5\u547d\u4ee4\u5728\u6c99\u76d2\u5185\u6267\u884c\u5219\u81ea\u52a8\u653e\u884c\uff0c\u5426\u5219\u8bf7\u6c42\u60a8\u7684\u5ba1\u6838\u3002",
  "Terminal commands": "\u7ec8\u7aef\u547d\u4ee4",
  "Terminal commands automatically proceed inside the sandbox. A command that needs to leave the sandbox proceeds only if an agent judges it reversible, and otherwise requests review.": "\u6c99\u76d2\u5185\u7684\u7ec8\u7aef\u547d\u4ee4\u81ea\u52a8\u653e\u884c\uff1b\u9700\u8981\u8bbf\u95ee\u6c99\u76d2\u5916\u7684\u547d\u4ee4\u4ec5\u5f53\u667a\u80fd\u4f53\u5224\u65ad\u4e3a\u53ef\u9006\u65f6\u624d\u653e\u884c\uff0c\u5426\u5219\u8bf7\u6c42\u60a8\u7684\u5ba1\u6838\u3002",
  "Terminal input": "\u7ec8\u7aef\u8f93\u5165",
  "Terminal placement": "\u7ec8\u7aef\u663e\u793a\u4f4d\u7f6e",
  "Terminal sandbox is not supported in this environment": "\u5f53\u524d\u73af\u5883\u4e0d\u652f\u6301\u7ec8\u7aef\u6c99\u7bb1",
  "Terminal window": "\u7ec8\u7aef\u7a97\u53e3",
  "Terminal: Add to Chat": "\u7ec8\u7aef\uff1a\u6dfb\u52a0\u5230\u5bf9\u8bdd",
  "Terminal: Select All": "\u7ec8\u7aef\uff1a\u5168\u9009\u5185\u5bb9",
  "Terminals": "\u7ec8\u7aef",
  "Terminals 0": "\u7ec8\u7aef 0",
  "Terms and Privacy:": "\u670d\u52a1\u6761\u6b3e\u4e0e\u9690\u79c1\u653f\u7b56\uff1a",
  "Terms of Service": "\u670d\u52a1\u6761\u6b3e",
  "Terms of Service & Data Use": "\u670d\u52a1\u6761\u6b3e\u4e0e\u6570\u636e\u4f7f\u7528\u8bf4\u660e",
  "Text Selection": "\u6587\u672c\u9009\u62e9",
  "Text attachment": "\u6587\u672c\u9644\u4ef6",
  "Text file size exceeds 1MB limit": "\u6587\u672c\u6587\u4ef6\u5927\u5c0f\u8d85\u8fc7 1 MB \u4e0a\u9650",
  "Text input": "\u6587\u672c\u8f93\u5165",
  "Text viewer": "\u6587\u672c\u67e5\u770b\u5668",
  "Thank you for your feedback!": "\u611f\u8c22\u60a8\u7684\u5b9d\u8d35\u53cd\u9988\uff01",
  "Thank you! Your feedback has been submitted successfully.": "\u611f\u8c22\u60a8\uff01\u60a8\u7684\u53cd\u9988\u5df2\u6210\u529f\u63d0\u4ea4\u3002",
  "Thanks for helping make Gemini better! This is a critical part of evaluating and improving our models.": "\u611f\u8c22\u60a8\u5e2e\u52a9\u6539\u8fdb Gemini\uff01\u60a8\u7684\u53cd\u9988\u5bf9\u6211\u4eec\u8bc4\u4f30\u548c\u63d0\u5347\u6a21\u578b\u8d28\u91cf\u81f3\u5173\u91cd\u8981\u3002",
  "Thanks for your feedback!": "\u611f\u8c22\u60a8\u7684\u53cd\u9988\uff01",
  "That's too long.": "\u8f93\u5165\u5185\u5bb9\u8fc7\u957f\u3002",
  "The Hub sent an unexpected response.": "\u4e2d\u5fc3\u9762\u677f\u8fd4\u56de\u4e86\u610f\u5916\u54cd\u5e94\u3002",
  "The Orchestrator's own planner": "\u7f16\u6392\u5668\u5185\u7f6e\u89c4\u5212\u5668",
  "The agent always asks for confirmation before executing terminal commands (except those in the Allow list).": "\u9664\u5141\u8bb8\u5217\u8868\u5185\u7684\u547d\u4ee4\u5916\uff0c\u667a\u80fd\u4f53\u5728\u6267\u884c\u4efb\u4f55\u7ec8\u7aef\u547d\u4ee4\u524d\u90fd\u4f1a\u8bf7\u6c42\u786e\u8ba4\u3002",
  "The agent has a question for you:": "\u667a\u80fd\u4f53\u6709\u4e00\u4e2a\u95ee\u9898\u9700\u8981\u60a8\u786e\u8ba4\uff1a",
  "The agent has encountered an internal error.": "\u667a\u80fd\u4f53\u9047\u5230\u5185\u90e8\u9519\u8bef\u3002",
  "The agent has questions for you:": "\u667a\u80fd\u4f53\u6709\u51e0\u4e2a\u95ee\u9898\u9700\u8981\u60a8\u786e\u8ba4\uff1a",
  "The agent is waiting for your input.": "\u667a\u80fd\u4f53\u6b63\u5728\u7b49\u5f85\u60a8\u7684\u8f93\u5165\u3002",
  "The agent made no code changes, but other files may still be affected if your workspace changed for other reasons (e.g. a sync) in the meantime.": "\u667a\u80fd\u4f53\u672a\u505a\u4efb\u4f55\u4ee3\u7801\u66f4\u6539\uff1b\u4f46\u5982\u679c\u5728\u6b64\u671f\u95f4\u5de5\u4f5c\u533a\u56e0\u5176\u4ed6\u539f\u56e0\uff08\u5982\u6587\u4ef6\u540c\u6b65\uff09\u53d1\u751f\u53d8\u52a8\uff0c\u5176\u4ed6\u6587\u4ef6\u4ecd\u53ef\u80fd\u53d7\u5230\u5f71\u54cd\u3002",
  "The agent never asks for confirmation before executing terminal commands (except those in the Deny list). This provides the agent with the maximum ability to operate over long periods without intervention, but also has the highest risk of the agent executing an unsafe terminal command.": "\u667a\u80fd\u4f53\u5728\u6267\u884c\u7ec8\u7aef\u547d\u4ee4\u524d\u7edd\u4e0d\u4f1a\u8bf7\u6c42\u786e\u8ba4\uff08\u62d2\u7edd\u5217\u8868\u4e2d\u7684\u547d\u4ee4\u9664\u5916\uff09\u3002\u6b64\u6a21\u5f0f\u53ef\u8d4b\u4e88\u667a\u80fd\u4f53\u6700\u957f\u4e45\u7684\u65e0\u4eba\u503c\u5b88\u81ea\u4e3b\u8fd0\u884c\u80fd\u529b\uff0c\u4f46\u4e5f\u5b58\u5728\u6267\u884c\u4e0d\u5b89\u5168\u7ec8\u7aef\u547d\u4ee4\u7684\u6700\u9ad8\u98ce\u9669\u3002",
  "The agent was prevented from accessing some sites": "\u5df2\u963b\u6b62\u667a\u80fd\u4f53\u8bbf\u95ee\u90e8\u5206\u7ad9\u70b9",
  "The agent will wait for you to install the browser extension.": "\u667a\u80fd\u4f53\u5c06\u7b49\u5f85\u60a8\u5b89\u88c5\u6d4f\u89c8\u5668\u6269\u5c55\u3002",
  "The app is currently connected to a WSL distro. Reopening locally relaunches it directly on Windows.": "\u5f53\u524d\u5e94\u7528\u6b63\u8fde\u63a5\u81f3 WSL \u53d1\u884c\u7248\u3002\u9009\u62e9\u5728\u672c\u5730\u91cd\u65b0\u6253\u5f00\u5c06\u76f4\u63a5\u5728 Windows \u4e0a\u91cd\u542f\u3002",
  "The branch was pushed to GitLab.": "\u5206\u652f\u5df2\u63a8\u9001\u81f3 GitLab\u3002",
  "The breakdown below shows token usage from customizations like rules, skills, and MCP. If a budget is exceeded, large rules are demoted to path pointers and large customizations are excluded automatically.": "\u4e0b\u65b9\u660e\u7ec6\u5c55\u793a\u4e86\u89c4\u5219\u3001\u6280\u80fd\u548c MCP \u7b49\u81ea\u5b9a\u4e49\u914d\u7f6e\u7684 Token \u6d88\u8017\u60c5\u51b5\u3002\u82e5\u8d85\u51fa\u914d\u989d\u9884\u7b97\uff0c\u4f53\u79ef\u8fc7\u5927\u7684\u89c4\u5219\u5c06\u81ea\u52a8\u964d\u7ea7\u4e3a\u8def\u5f84\u5f15\u7528\uff0c\u8d85\u5927\u914d\u7f6e\u9879\u5c06\u88ab\u81ea\u52a8\u6392\u9664\u3002",
  "The breakdown below shows token usage from customizations like skills, rules, and MCP. If the budget is exceeded, large customizations will be truncated automatically.": "\u4e0b\u65b9\u5c55\u793a\u4e86\u6280\u80fd\u3001\u89c4\u5219\u548c MCP \u7b49\u81ea\u5b9a\u4e49\u529f\u80fd\u7684 Token \u6d88\u8017\u660e\u7ec6\u3002\u82e5\u8d85\u51fa\u9884\u7b97\uff0c\u4f53\u79ef\u8fc7\u5927\u7684\u81ea\u5b9a\u4e49\u914d\u7f6e\u5c06\u88ab\u81ea\u52a8\u622a\u65ad\u3002",
  "The browser subagent can be invoked by typing /browser in the conversation input box.": "\u5728\u5bf9\u8bdd\u8f93\u5165\u6846\u4e2d\u952e\u5165 /browser \u5373\u53ef\u8c03\u7528\u6d4f\u89c8\u5668\u5b50\u667a\u80fd\u4f53\u3002",
  "The browser subagent has been disabled by your administrator. Contact your administrator to enable browser use.": "\u7ba1\u7406\u5458\u5df2\u7981\u7528\u6d4f\u89c8\u5668\u5b50\u667a\u80fd\u4f53\u529f\u80fd\uff0c\u5982\u9700\u4f7f\u7528\u8bf7\u8054\u7cfb\u60a8\u7684\u7ba1\u7406\u5458\u5f00\u542f\u3002",
  "The certificate has been revoked.": "\u8be5\u8bc1\u4e66\u5df2\u88ab\u540a\u9500\u3002",
  "The certificate has expired or is not yet valid.": "\u8be5\u8bc1\u4e66\u5df2\u8fc7\u671f\u6216\u5c1a\u672a\u751f\u6548\u3002",
  "The certificate is not issued by a trusted authority.": "\u8be5\u8bc1\u4e66\u4e0d\u662f\u7531\u53d7\u4fe1\u4efb\u7684\u673a\u6784\u9881\u53d1\u7684\u3002",
  "The certificate is not valid for this site.": "\u8be5\u8bc1\u4e66\u4e0d\u9002\u7528\u4e8e\u6b64\u7f51\u7ad9\u3002",
  "The change was pushed to Gerrit.": "\u66f4\u6539\u5df2\u63a8\u9001\u81f3 Gerrit\u3002",
  "The connection was closed before it finished.": "\u8fde\u63a5\u5728\u5b8c\u6210\u524d\u610f\u5916\u5173\u95ed\u3002",
  "The conversation could not be loaded because its data was not found.": "\u65e0\u6cd5\u52a0\u8f7d\u6b64\u5bf9\u8bdd\uff0c\u56e0\u4e3a\u627e\u4e0d\u5230\u5bf9\u5e94\u7684\u672c\u5730\u6570\u636e\u3002",
  "The conversation was compacted to fit within the context window.": "\u4e3a\u9002\u5e94\u4e0a\u4e0b\u6587\u7a97\u53e3\u9650\u5236\uff0c\u5bf9\u8bdd\u5386\u53f2\u5df2\u81ea\u52a8\u538b\u7f29\u3002",
  "The conversation was compacted while generating this response.": "\u751f\u6210\u6b64\u56de\u590d\u65f6\uff0c\u5bf9\u8bdd\u5386\u53f2\u5df2\u81ea\u52a8\u538b\u7f29\u4ee5\u9002\u914d\u4e0a\u4e0b\u6587\u9650\u5236\u3002",
  "The current trigger rate is too high.": "\u5f53\u524d\u89e6\u53d1\u9891\u7387\u8fc7\u9ad8\u3002",
  "The files below were changed by the agent and will be reverted, but other files may also be affected if your workspace changed for other reasons (e.g. a sync) in the meantime.": "\u4e0b\u65b9\u7531\u667a\u80fd\u4f53\u4fee\u6539\u7684\u6587\u4ef6\u5c06\u88ab\u8fd8\u539f\uff1b\u4f46\u5982\u679c\u5728\u6b64\u671f\u95f4\u5de5\u4f5c\u533a\u56e0\u5176\u4ed6\u539f\u56e0\uff08\u5982\u6587\u4ef6\u540c\u6b65\uff09\u53d1\u751f\u53d8\u52a8\uff0c\u5176\u4ed6\u6587\u4ef6\u4e5f\u53ef\u80fd\u4f1a\u53d7\u5f71\u54cd\u3002",
  "The full developer experience.": "\u5b8c\u6574\u5f00\u53d1\u8005\u4f53\u9a8c\u3002",
  "The main conversation's input isn't available right now.": "\u4e3b\u5bf9\u8bdd\u8f93\u5165\u6846\u5f53\u524d\u4e0d\u53ef\u7528\u3002",
  "The plugin marketplace is disabled by your organization.": "\u60a8\u7684\u7ec4\u7ec7\u5df2\u7981\u7528\u63d2\u4ef6\u5e02\u573a\u3002",
  "The remote shared a link for this push.": "\u8fdc\u7a0b\u4ed3\u5e93\u4e3a\u6b64\u6b21\u63a8\u9001\u751f\u6210\u4e86\u8bbf\u95ee\u94fe\u63a5\u3002",
  "The remote workspace is not running": "\u8fdc\u7a0b\u5de5\u4f5c\u533a\u672a\u5728\u8fd0\u884c",
  "The server": "\u670d\u52a1\u5668",
  "The skill is now available": "\u8be5\u6280\u80fd\u73b0\u5df2\u5c31\u7eea\u53ef\u7528",
  "The suggested plugin isn't in the marketplace.": "\u63a8\u8350\u7684\u63d2\u4ef6\u6682\u672a\u4e0a\u67b6\u63d2\u4ef6\u5e02\u573a\u3002",
  "The voice Jetski speaks with.": "Jetski \u8bed\u97f3\u64ad\u62a5\u4f7f\u7528\u7684\u97f3\u8272\u3002",
  "The voice used in Voice mode. Powered by Gemini Live.": "\u8bed\u97f3\u6a21\u5f0f\u4f7f\u7528\u7684\u6717\u8bfb\u97f3\u8272\uff0c\u7531 Gemini Live \u9a71\u52a8\u3002",
  "Theme": "\u4e3b\u9898",
  "Theme Mode": "\u914d\u8272\u4e3b\u9898\u6a21\u5f0f",
  "Themes": "\u754c\u9762\u4e3b\u9898",
  "There are no customizations enabled.": "\u5f53\u524d\u672a\u542f\u7528\u4efb\u4f55\u81ea\u5b9a\u4e49\u529f\u80fd\u3002",
  "There may be agents or background tasks running.": "\u5f53\u524d\u53ef\u80fd\u4ecd\u6709\u667a\u80fd\u4f53\u6216\u540e\u53f0\u4efb\u52a1\u6b63\u5728\u8fd0\u884c\u3002",
  "There was an error with your authentication. To log in, click": "\u8eab\u4efd\u9a8c\u8bc1\u51fa\u73b0\u9519\u8bef\u3002\u5982\u9700\u767b\u5f55\u8bf7\u70b9\u51fb",
  "There was an unexpected issue setting up your account.": "\u914d\u7f6e\u60a8\u7684\u8d26\u6237\u65f6\u9047\u5230\u610f\u5916\u95ee\u9898\u3002",
  "These MCP allowlist rules are enforced by your organization's administrator.": "\u4ee5\u4e0b MCP \u670d\u52a1\u767d\u540d\u5355\u89c4\u5219\u7531\u60a8\u7684\u7ec4\u7ec7\u7ba1\u7406\u5458\u5f3a\u5236\u6267\u884c\u3002",
  "These allowed domain rules are set by your organization's administrator and cannot be removed.": "\u4ee5\u4e0b\u5141\u8bb8\u57df\u540d\u89c4\u5219\u7531\u60a8\u7684\u7ec4\u7ec7\u7ba1\u7406\u5458\u8bbe\u5b9a\uff0c\u65e0\u6cd5\u5220\u9664\u3002",
  "These come with the plugin and can't be revoked.": "\u4ee5\u4e0a\u6743\u9650\u4e3a\u63d2\u4ef6\u81ea\u5e26\u58f0\u660e\uff0c\u65e0\u6cd5\u5355\u72ec\u64a4\u9500\u3002",
  "These servers need you to sign in before the agent can use their tools.": "\u667a\u80fd\u4f53\u9700\u60a8\u5148\u5b8c\u6210\u8fd9\u4e9b\u670d\u52a1\u7684\u767b\u5f55\u9a8c\u8bc1\u540e\uff0c\u65b9\u53ef\u8c03\u7528\u5176\u5de5\u5177\u3002",
  "These settings can only be changed on the computer running the app, not from a remote session.": "\u8fd9\u4e9b\u8bbe\u7f6e\u4ec5\u53ef\u5728\u8fd0\u884c\u672c\u5e94\u7528\u7684\u5bbf\u4e3b\u673a\u672c\u5730\u4fee\u6539\uff0c\u65e0\u6cd5\u901a\u8fc7\u8fdc\u7a0b\u63a7\u5236\u4f1a\u8bdd\u66f4\u6539\u3002",
  "Thinking": "\u601d\u8003\u4e2d",
  "Thinking Process": "\u601d\u8003\u8fc7\u7a0b",
  "Thinking effort": "\u601d\u8003\u529b\u5ea6",
  "Thinking...": "\u601d\u8003\u4e2d...",
  "Thinking\u2026": "\u601d\u8003\u4e2d\u2026",
  "Third-party": "\u7b2c\u4e09\u65b9",
  "This Computer": "\u672c\u673a\u7535\u8111",
  "This Conversation": "\u5f53\u524d\u5bf9\u8bdd",
  "This Google Cloud project is not supported. Input a different project, or sign in with another account.": "\u6682\u4e0d\u652f\u6301\u6b64 Google Cloud \u9879\u76ee\u3002\u8bf7\u8f93\u5165\u5176\u4ed6\u9879\u76ee ID \u6216\u5207\u6362\u8d26\u53f7\u767b\u5f55\u3002",
  "This automation is currently stopped. Events and stdout streams will appear here once started.": "\u6b64\u81ea\u52a8\u5316\u4efb\u52a1\u76ee\u524d\u5df2\u505c\u6b62\u3002\u542f\u52a8\u540e\uff0c\u89e6\u53d1\u4e8b\u4ef6\u4e0e\u6807\u51c6\u8f93\u51fa\u6d41\u5c06\u663e\u793a\u5728\u6b64\u5904\u3002",
  "This bundle has no plugins yet.": "\u6b64\u5408\u96c6\u5305\u6682\u672a\u5305\u542b\u4efb\u4f55\u63d2\u4ef6\u3002",
  "This cannot be undone.": "\u6b64\u64cd\u4f5c\u65e0\u6cd5\u64a4\u9500\u3002",
  "This chat is archived.": "\u6b64\u5bf9\u8bdd\u5df2\u5f52\u6863\u3002",
  "This chat's environment is paused": "\u6b64\u5bf9\u8bdd\u7684\u8fd0\u884c\u73af\u5883\u5df2\u6682\u505c",
  "This client was started with no custom flags.": "\u6b64\u5ba2\u6237\u7aef\u672a\u542f\u7528\u4efb\u4f55\u81ea\u5b9a\u4e49\u5b9e\u9a8c\u6807\u5fd7\u3002",
  "This command may modify system files or execute external binaries.": "\u6b64\u547d\u4ee4\u53ef\u80fd\u4f1a\u4fee\u6539\u7cfb\u7edf\u6587\u4ef6\u6216\u6267\u884c\u5916\u90e8\u4e8c\u8fdb\u5236\u7a0b\u5e8f\uff0c\u8bf7\u8c28\u614e\u6838\u5bf9\u3002",
  "This command ran in the sandbox.": "\u6b64\u547d\u4ee4\u5728\u6c99\u7bb1\u73af\u5883\u4e2d\u8fd0\u884c\u3002",
  "This computer": "\u672c\u673a\u7535\u8111",
  "This controls terminal auto-execution policy, and file access policy.": "\u8be5\u9009\u9879\u63a7\u5236\u7ec8\u7aef\u81ea\u52a8\u6267\u884c\u7b56\u7565\u4ee5\u53ca\u6587\u4ef6\u8bbf\u95ee\u6743\u9650\u3002",
  "This conversation is also open in another app. Sending messages from both may cause conflicts.": "\u6b64\u5bf9\u8bdd\u540c\u65f6\u5728\u53e6\u4e00\u5e94\u7528\u4e2d\u6253\u5f00\u3002\u4e24\u8fb9\u540c\u65f6\u53d1\u9001\u6d88\u606f\u53ef\u80fd\u4f1a\u4ea7\u751f\u51b2\u7a81\u3002",
  "This conversation is in a different workspace.": "\u6b64\u5bf9\u8bdd\u5c5e\u4e8e\u53e6\u4e00\u4e2a\u5de5\u4f5c\u533a\u3002",
  "This conversation is not on disk. Delete it to remove it from your sidebar.": "\u6b64\u5bf9\u8bdd\u7684\u672c\u5730\u6570\u636e\u5df2\u4e0d\u5b58\u5728\u4e8e\u78c1\u76d8\u4e2d\u3002\u70b9\u51fb\u5220\u9664\u5373\u53ef\u5c06\u5176\u4ece\u4fa7\u8fb9\u680f\u6e05\u7406\u3002",
  "This error is likely temporary. You can prompt the model to try again after some time.": "\u6b64\u9519\u8bef\u901a\u5e38\u662f\u6682\u65f6\u7684\uff0c\u60a8\u53ef\u4ee5\u63d0\u793a\u6a21\u578b\u7a0d\u540e\u91cd\u8bd5\u3002",
  "This extension has no declared permissions requiring user input.": "\u6b64\u6269\u5c55\u672a\u58f0\u660e\u4efb\u4f55\u9700\u8981\u7528\u6237\u5ba1\u6279\u7684\u654f\u611f\u6743\u9650\u3002",
  "This field is required": "\u6b64\u5b57\u6bb5\u4e3a\u5fc5\u586b\u9879",
  "This is a CitC workspace (Fig share)": "\u8fd9\u662f\u4e00\u4e2a CitC \u5de5\u4f5c\u533a\uff08Fig \u5171\u4eab\u76ee\u5f55\uff09",
  "This link wants to open an app on your device.": "\u6b64\u94fe\u63a5\u8bf7\u6c42\u6253\u5f00\u60a8\u8bbe\u5907\u4e0a\u7684\u5916\u90e8\u5e94\u7528\u3002",
  "This may take a few minutes": "\u8fd9\u53ef\u80fd\u9700\u8981\u51e0\u5206\u949f\u65f6\u95f4",
  "This notebook has no renderable cells.": "\u6b64 Notebook \u6ca1\u6709\u53ef\u6e32\u67d3\u7684\u5355\u5143\u683c\u3002",
  "This page is taking longer than expected to load, or it may be blocking embedded views (via X-Frame-Options or CSP).": "\u6b64\u9875\u9762\u52a0\u8f7d\u8017\u65f6\u8f83\u957f\uff0c\u6216\u76ee\u6807\u7ad9\u70b9\u901a\u8fc7 X-Frame-Options / CSP \u7b56\u7565\u7981\u6b62\u4e86\u5185\u5d4c\u6d4f\u89c8\u3002",
  "This page isn\u2019t working": "\u6b64\u9875\u9762\u65e0\u6cd5\u6b63\u5e38\u8fd0\u4f5c",
  "This page says": "\u6b64\u7f51\u9875\u63d0\u793a",
  "This permanently deletes all of your Remote Agents conversations, projects, scheduled tasks, connected plugins and settings, and stops any running remote agents. It can't be undone. Data in the desktop app and your Google account are not affected, and you can keep using Remote Agents afterwards.": "\u6b64\u64cd\u4f5c\u5c06\u6c38\u4e45\u5220\u9664\u60a8\u5728\u4e91\u7aef\u7684\u6240\u6709\u8fdc\u7a0b\u667a\u80fd\u4f53\u5bf9\u8bdd\u3001\u9879\u76ee\u3001\u5b9a\u65f6\u4efb\u52a1\u3001\u5df2\u8fde\u63a5\u63d2\u4ef6\u548c\u914d\u7f6e\uff0c\u5e76\u7acb\u5373\u505c\u6b62\u8fd0\u884c\u4e2d\u7684\u8fdc\u7a0b\u667a\u80fd\u4f53\u3002\u64cd\u4f5c\u65e0\u6cd5\u64a4\u9500\u3002\u684c\u9762\u7aef\u672c\u5730\u6570\u636e\u4e0e Google \u8d26\u53f7\u6570\u636e\u4e0d\u53d7\u5f71\u54cd\uff0c\u60a8\u4e4b\u540e\u4ecd\u53ef\u7ee7\u7eed\u4f7f\u7528\u8fdc\u7a0b\u667a\u80fd\u4f53\u3002",
  "This plugin is currently stopped. Events and stdout streams will appear here once started.": "\u6b64\u63d2\u4ef6\u76ee\u524d\u5df2\u505c\u6b62\u8fd0\u884c\u3002\u542f\u52a8\u540e\u4e8b\u4ef6\u4e0e\u65e5\u5fd7\u8f93\u51fa\u5c06\u5728\u6b64\u5c55\u793a\u3002",
  "This plugin requires authentication before the agent can use its tools.": "\u4f7f\u7528\u6b64\u63d2\u4ef6\u5de5\u5177\u524d\u9700\u8981\u60a8\u5148\u5b8c\u6210\u8eab\u4efd\u9a8c\u8bc1\u3002",
  "This plugin was force disabled.": "\u6b64\u63d2\u4ef6\u5df2\u88ab\u5f3a\u5236\u7981\u7528\u3002",
  "This project is associated with a different workspace.": "\u6b64\u9879\u76ee\u5173\u8054\u7740\u53e6\u4e00\u4e2a\u5de5\u4f5c\u533a\u3002",
  "This project uses Firebase. Do you want to download the Firebase skill?": "\u68c0\u6d4b\u5230\u6b64\u9879\u76ee\u4f7f\u7528\u4e86 Firebase\uff0c\u662f\u5426\u4e0b\u8f7d\u5e76\u542f\u7528 Firebase \u6280\u80fd\u5305\uff1f",
  "This project was created for": "\u6b64\u9879\u76ee\u521b\u5efa\u76ee\u6807\uff1a",
  "This prompt is straightforward and does not need alternative comparisons.": "\u5f53\u524d\u6307\u4ee4\u5341\u5206\u660e\u786e\uff0c\u65e0\u9700\u751f\u6210\u591a\u8def\u5bf9\u6bd4\u65b9\u6848\u3002",
  "This request is not well-suited for parallel Best-of-N generation.": "\u5f53\u524d\u8bf7\u6c42\u4e0d\u592a\u9002\u5408\u4f7f\u7528\u5e76\u884c\u591a\u8def\u62e9\u4f18\u6a21\u5f0f\u5904\u7406\u3002",
  "This server needs you to sign in before the agent can use its tools.": "\u4f7f\u7528\u6b64 MCP \u670d\u52a1\u7684\u5de5\u5177\u524d\uff0c\u8bf7\u5148\u767b\u5f55\u8ba4\u8bc1\u3002",
  "This setting is turned off for your account.": "\u60a8\u7684\u8d26\u53f7\u5df2\u5173\u95ed\u6b64\u8bbe\u7f6e\u3002",
  "This side question isn't available in this conversation.": "\u5f53\u524d\u5bf9\u8bdd\u4e2d\u6b64\u652f\u7ebf\u63d0\u95ee\u6682\u4e0d\u53ef\u7528\u3002",
  "This sidecar failed to start.": "\u6b64\u8f85\u52a9\u8fb9\u680f\u542f\u52a8\u5931\u8d25\u3002",
  "This site": "\u6b64\u7f51\u7ad9",
  "This site cannot provide a secure connection.": "\u6b64\u7f51\u7ad9\u65e0\u6cd5\u63d0\u4f9b\u5b89\u5168\u8fde\u63a5\u3002",
  "This site can\u2019t be reached": "\u65e0\u6cd5\u8bbf\u95ee\u6b64\u7f51\u7ad9",
  "This site uses an unsupported TLS protocol or cipher suite.": "\u6b64\u7f51\u7ad9\u4f7f\u7528\u4e86\u4e0d\u53d7\u652f\u6301\u7684 TLS \u534f\u8bae\u6216\u52a0\u5bc6\u5957\u4ef6\u3002",
  "This skill came from the marketplace, so you can add it again whenever you need it.": "\u6b64\u6280\u80fd\u6765\u6e90\u4e8e\u63d2\u4ef6\u5e02\u573a\uff0c\u968f\u65f6\u9700\u8981\u5747\u53ef\u91cd\u65b0\u6dfb\u52a0\u3002",
  "This subagent was killed and can no longer be messaged.": "\u8be5\u5b50\u667a\u80fd\u4f53\u5df2\u88ab\u7ec8\u6b62\uff0c\u65e0\u6cd5\u518d\u53d1\u9001\u6d88\u606f\u3002",
  "This undo action will not make any code changes.": "\u672c\u6b21\u64a4\u9500\u64cd\u4f5c\u4e0d\u4f1a\u4fee\u6539\u4efb\u4f55\u4ee3\u7801\u6587\u4ef6\u3002",
  "This will permanently delete": "\u8fd9\u5c06\u6c38\u4e45\u5220\u9664\uff1a",
  "Thought Process": "\u601d\u8003\u8fc7\u7a0b",
  "Thread reply": "\u4e3b\u9898\u4e32\u56de\u590d",
  "Thumbnails": "\u7f29\u7565\u56fe",
  "Time": "\u65f6\u95f4",
  "Timed out fetching the Google Drive file's title. The link was kept as-is.": "\u83b7\u53d6 Google Drive \u6587\u4ef6\u6807\u9898\u8d85\u65f6\uff0c\u5df2\u4fdd\u7559\u539f\u94fe\u63a5\u3002",
  "Timeout:": "\u8d85\u65f6\uff1a",
  "Tip:": "\u63d0\u793a\uff1a",
  "Tip: Complex tasks get better results with multiple responses.": "\u5c0f\u63d0\u793a\uff1a\u5bf9\u4e8e\u590d\u6742\u4efb\u52a1\uff0c\u5f00\u542f\u591a\u8def\u62e9\u4f18\u5bf9\u6bd4\u65b9\u6848\u6548\u679c\u5f80\u5f80\u66f4\u4f73\u3002",
  "Title:": "\u6807\u9898\uff1a",
  "To continue using this model now, enable AI Credit overages.": "\u5982\u9700\u7acb\u5373\u7ee7\u7eed\u4f7f\u7528\u6b64\u6a21\u578b\uff0c\u8bf7\u542f\u7528 AI \u70b9\u6570\u8d85\u989d\u6263\u8d39\u3002",
  "To modify notification settings, open your operating system's system preferences.": "\u5982\u9700\u4fee\u6539\u901a\u77e5\u8bbe\u7f6e\uff0c\u8bf7\u6253\u5f00\u64cd\u4f5c\u7cfb\u7edf\u7684\u7cfb\u7edf\u8bbe\u7f6e\u3002",
  "To switch accounts, sign out in the": "\u5982\u9700\u5207\u6362\u8d26\u53f7\uff0c\u8bf7\u5728\u4ee5\u4e0b\u4f4d\u7f6e\u9000\u51fa\u767b\u5f55\uff1a",
  "To update:": "\u66f4\u65b0\u65b9\u6cd5\uff1a",
  "To use browser tools, you need to enable remote debugging:": "\u8981\u4f7f\u7528\u6d4f\u89c8\u5668\u5de5\u5177\uff0c\u60a8\u9700\u8981\u5148\u542f\u7528\u8fdc\u7a0b\u8c03\u8bd5\uff1a",
  "To use the agent, please login": "\u5982\u9700\u4f7f\u7528\u667a\u80fd\u4f53\uff0c\u8bf7\u5148\u767b\u5f55",
  "Toggle Artifacts": "\u5207\u6362\u4ea7\u7269\u9762\u677f",
  "Toggle Between Light/Dark Themes": "\u5207\u6362\u6d45\u8272 / \u6df1\u8272\u4e3b\u9898",
  "Toggle Developer Tools": "\u5207\u6362\u5f00\u53d1\u8005\u5de5\u5177",
  "Toggle Environment Selector": "\u5207\u6362\u73af\u5883\u9009\u62e9\u5668",
  "Toggle File Tree": "\u5207\u6362\u6587\u4ef6\u6811",
  "Toggle Full Screen": "\u5207\u6362\u5168\u5c4f",
  "Toggle Google Cloud projects": "\u5c55\u5f00/\u6536\u8d77 Google Cloud \u9879\u76ee",
  "Toggle History": "\u5207\u6362\u5386\u53f2\u9762\u677f",
  "Toggle Maximize Side Panel": "\u6700\u5927\u5316/\u8fd8\u539f\u4fa7\u8fb9\u9762\u677f",
  "Toggle Model Selector": "\u5207\u6362\u6a21\u578b\u9009\u62e9\u5668",
  "Toggle Overview Panel": "\u5207\u6362\u6982\u89c8\u9762\u677f",
  "Toggle Project Selector": "\u5207\u6362\u9879\u76ee\u9009\u62e9\u5668",
  "Toggle Side Panel": "\u5207\u6362\u4fa7\u8fb9\u9762\u677f",
  "Toggle Sidebar": "\u5207\u6362\u4fa7\u8fb9\u680f",
  "Toggle Terminal": "\u5207\u6362\u7ec8\u7aef\u7a97\u53e3",
  "Toggle Terminal Panel": "\u5207\u6362\u7ec8\u7aef\u9762\u677f",
  "Toggle Thumbnails": "\u5207\u6362\u7f29\u7565\u56fe",
  "Toggle Virtual Machine": "\u5207\u6362\u865a\u62df\u673a\u72b6\u6001",
  "Toggle Voice Recording": "\u5f00\u542f/\u505c\u6b62\u8bed\u97f3\u5f55\u5236",
  "Toggle Word Wrap": "\u5207\u6362\u81ea\u52a8\u6362\u884c",
  "Toggle checkerboard background": "\u5207\u6362\u68cb\u76d8\u683c\u80cc\u666f",
  "Toggle file diff": "\u5207\u6362\u6587\u4ef6\u5dee\u5f02\u5bf9\u6bd4",
  "Toggle language list": "\u5c55\u5f00/\u6536\u8d77\u8bed\u8a00\u5217\u8868",
  "Toggle sidebar": "\u5207\u6362\u4fa7\u8fb9\u680f",
  "Toggle this on to allow creating new issues.": "\u5f00\u542f\u540e\u5141\u8bb8\u521b\u5efa\u65b0\u7684 Issue\u3002",
  "Toggle this on to allow creating new pull requests.": "\u5f00\u542f\u540e\u5141\u8bb8\u521b\u5efa\u65b0\u7684 Pull Request\u3002",
  "Toggle this on to enable read access on contents.": "\u5f00\u542f\u540e\u5141\u8bb8\u8bfb\u53d6\u4ed3\u5e93\u5185\u5bb9\u3002",
  "Toggles:": "\u5f00\u5173\u9879\uff1a",
  "Token Count": "Token \u8ba1\u6570",
  "Token Usage": "Token \u4f7f\u7528\u91cf",
  "Tokens Used": "\u5df2\u7528 Token",
  "Too many environments running": "\u5f53\u524d\u540c\u65f6\u8fd0\u884c\u7684\u73af\u5883\u8fc7\u591a",
  "Too many requests, please try again in a bit!": "\u8bf7\u6c42\u8fc7\u4e8e\u9891\u7e41\uff0c\u8bf7\u7a0d\u540e\u518d\u8bd5\uff01",
  "Too many surveys": "\u95ee\u5377\u53cd\u9988\u63d0\u4ea4\u8fc7\u4e8e\u9891\u7e41",
  "Took Screenshot": "\u5df2\u5b8c\u6210\u622a\u56fe",
  "Tool Approval Policy": "\u5de5\u5177\u8c03\u7528\u5ba1\u6279\u7b56\u7565",
  "Tool Call Parameters": "\u5de5\u5177\u8c03\u7528\u53c2\u6570",
  "Tool Call Result": "\u5de5\u5177\u8c03\u7528\u8fd4\u56de\u7ed3\u679c",
  "Tool Execution Error": "\u5de5\u5177\u6267\u884c\u62a5\u9519",
  "Tool Execution Timeout": "\u5de5\u5177\u6267\u884c\u8d85\u65f6",
  "Tool Output": "\u5de5\u5177\u8f93\u51fa",
  "Tool Permissions": "\u5de5\u5177\u6743\u9650",
  "Tool arguments": "\u5de5\u5177\u53c2\u6570",
  "Tool permissions": "\u5de5\u5177\u6743\u9650",
  "Tools": "\u5de5\u5177",
  "Top K": "\u5019\u9009\u6570\u91cf (Top K)",
  "Top P": "Top P \u91c7\u6837",
  "Total": "\u603b\u8ba1",
  "Total Tokens": "\u603b Token \u6570",
  "Trajectory Debug View": "\u8f68\u8ff9\u8c03\u8bd5\u89c6\u56fe",
  "Trajectory ID:": "\u8f68\u8ff9 ID\uff1a",
  "Trajectory Stats": "\u8f68\u8ff9\u7edf\u8ba1\u6570\u636e",
  "Transcribing audio...": "\u6b63\u5728\u8f6c\u5f55\u8bed\u97f3...",
  "Transcribing audio\u2026": "\u6b63\u5728\u8f6c\u5f55\u97f3\u9891\u2026",
  "Tree": "\u6811\u5f62\u89c6\u56fe",
  "Trigger": "\u89e6\u53d1\u5668",
  "Triggered": "\u5df2\u89e6\u53d1",
  "Trouble signing in? Enter authorization code": "\u65e0\u6cd5\u6b63\u5e38\u767b\u5f55\uff1f\u624b\u52a8\u8f93\u5165\u6388\u6743\u7801",
  "True changes vs the parent workspace": "\u76f8\u5bf9\u4e8e\u7236\u5de5\u4f5c\u533a\u7684\u5b9e\u9645\u53d8\u66f4",
  "Trust the input, enabling all HTML features such as \\url.": "\u4fe1\u4efb\u8f93\u5165\u5185\u5bb9\uff0c\u542f\u7528\u5982 \\url \u7b49\u5168\u90e8 HTML \u7279\u6027\u3002",
  "Try Again": "\u518d\u6b21\u5c1d\u8bd5",
  "Try again": "\u91cd\u8bd5",
  "Try out early-stage features before they ship. These may be changed or removed at any time. These features are experimental, and we make no guarantees about performance or functionality.": "\u63d0\u524d\u4f53\u9a8c\u5c1a\u672a\u6b63\u5f0f\u53d1\u5e03\u7684\u65e9\u671f\u5b9e\u9a8c\u6027\u529f\u80fd\u3002\u8fd9\u4e9b\u529f\u80fd\u968f\u65f6\u53ef\u80fd\u53d8\u66f4\u6216\u79fb\u9664\uff0c\u6211\u4eec\u4e0d\u5bf9\u5176\u6027\u80fd\u6216\u7a33\u5b9a\u6027\u4f5c\u4efb\u4f55\u4fdd\u8bc1\u3002",
  "Turbo": "\u6781\u901f\u6a21\u5f0f (Turbo)",
  "Turbo Mode": "\u6781\u901f\u6a21\u5f0f",
  "Turbo mode": "\u6781\u901f\u6a21\u5f0f",
  "Turn a doc into a slide deck": "\u5c06\u6587\u6863\u8f6c\u6362\u4e3a\u5e7b\u706f\u7247",
  "Turn a screenshot into a web page": "\u5c06\u622a\u56fe\u8f6c\u6362\u4e3a\u7f51\u9875",
  "Turn on a flag you don't have": "\u624b\u52a8\u5f00\u542f\u672a\u542f\u7528\u7684\u6807\u5fd7",
  "Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.": "\u5f00\u542f\u4e25\u683c / LaTeX \u4e00\u81f4\u6027\u6a21\u5f0f\uff0c\u9047\u5230 LaTeX \u4e0d\u652f\u6301\u7684\u7279\u6027\u65f6\u629b\u51fa\u9519\u8bef\u3002",
  "Turned off by your admin": "\u5df2\u88ab\u60a8\u7684\u7ba1\u7406\u5458\u5173\u95ed",
  "Type": "\u7c7b\u578b",
  "Type / for commands...": "\u8f93\u5165 / \u67e5\u770b\u53ef\u7528\u547d\u4ee4...",
  "Type / for commands\u2026": "\u8f93\u5165 / \u67e5\u770b\u53ef\u7528\u547d\u4ee4\u2026",
  "Type a message or attach an image to send": "\u8f93\u5165\u6d88\u606f\u6216\u9644\u4e0a\u56fe\u7247\u4ee5\u53d1\u9001",
  "Type a message to send": "\u8f93\u5165\u6d88\u606f\u4ee5\u53d1\u9001",
  "Type a message...": "\u8f93\u5165\u6d88\u606f...",
  "Type a message\u2026": "\u8f93\u5165\u6d88\u606f\u2026",
  "Type a voice variant name, such as rev27.": "\u8f93\u5165\u8bed\u97f3\u97f3\u8272\u53d8\u4f53\u540d\u79f0\uff08\u4f8b\u5982 rev27\uff09\u3002",
  "Type absolute path or navigate folders...": "\u8f93\u5165\u7edd\u5bf9\u8def\u5f84\u6216\u6d4f\u89c8\u9009\u62e9\u6587\u4ef6\u5939...",
  "Type absolute path or navigate folders\u2026": "\u8f93\u5165\u7edd\u5bf9\u8def\u5f84\u6216\u6d4f\u89c8\u9009\u62e9\u6587\u4ef6\u5939\u2026",
  "Type to search file contents": "\u8f93\u5165\u5173\u952e\u8bcd\u4ee5\u641c\u7d22\u6587\u4ef6\u5185\u5bb9",
  "Type your own answer": "\u8f93\u5165\u81ea\u5b9a\u4e49\u56de\u7b54",
  "Typed into Browser": "\u5df2\u5728\u6d4f\u89c8\u5668\u4e2d\u8f93\u5165\u6587\u672c",
  "Typing": "\u6b63\u5728\u8f93\u5165",
  "Typing into Browser": "\u6b63\u5728\u6d4f\u89c8\u5668\u4e2d\u8f93\u5165\u6587\u672c",
  "Typing your corp password here may trigger a Password Alert reset.": "\u5728\u6b64\u5904\u8f93\u5165\u4f01\u4e1a\u5bc6\u7801\u53ef\u80fd\u4f1a\u89e6\u53d1\u5bc6\u7801\u5b89\u5168\u8b66\u62a5\u91cd\u7f6e\u3002",
  "UI Plugin (SidePanel)": "UI \u63d2\u4ef6\uff08\u4fa7\u8fb9\u9762\u677f\uff09",
  "UI Plugins": "UI \u63d2\u4ef6",
  "UI plugins": "UI \u63d2\u4ef6",
  "UI view does not exist.": "\u8bf7\u6c42\u7684 UI \u89c6\u56fe\u4e0d\u5b58\u5728\u3002",
  "Unable to load PDF:": "\u65e0\u6cd5\u52a0\u8f7d PDF\uff1a",
  "Unable to load preview media.": "\u65e0\u6cd5\u52a0\u8f7d\u9884\u89c8\u5a92\u4f53\u3002",
  "Unable to resolve audio source URL": "\u65e0\u6cd5\u89e3\u6790\u97f3\u9891\u6e90 URL",
  "Unarchive": "\u53d6\u6d88\u5f52\u6863",
  "Unarchive the main conversation to insert": "\u8bf7\u5148\u53d6\u6d88\u4e3b\u5bf9\u8bdd\u7684\u5f52\u6863\u72b6\u6001\u518d\u63d2\u5165\u5185\u5bb9",
  "Unauthenticated": "\u672a\u8ba4\u8bc1",
  "Unavailable": "\u4e0d\u53ef\u7528",
  "Uncommitted": "\u672a\u63d0\u4ea4",
  "Undo": "\u64a4\u9500",
  "Undo restores your entire workspace to its state at this point.": "\u64a4\u9500\u64cd\u4f5c\u5c06\u628a\u60a8\u7684\u6574\u4e2a\u5de5\u4f5c\u533a\u6062\u590d\u5230\u6b64\u65f6\u95f4\u70b9\u7684\u72b6\u6001\u3002",
  "Undo to Here": "\u64a4\u9500\u5230\u6b64\u4f4d\u7f6e",
  "Undo to this point": "\u6062\u590d\u5230\u6b64\u65f6\u95f4\u70b9",
  "Unfold code block": "\u5c55\u5f00\u4ee3\u7801\u5757",
  "Unified Diff": "\u7edf\u4e00\u5dee\u5f02",
  "Uninstalling...": "\u6b63\u5728\u5378\u8f7d...",
  "United States": "\u7f8e\u56fd",
  "Unknown": "\u672a\u77e5",
  "Unknown Environment": "\u672a\u77e5\u73af\u5883",
  "Unknown Notebook": "\u672a\u77e5 Notebook",
  "Unknown Project": "\u672a\u77e5\u9879\u76ee",
  "Unknown Server": "\u672a\u77e5\u670d\u52a1\u5668",
  "Unknown Source": "\u672a\u77e5\u6765\u6e90",
  "Unknown Worktree": "\u672a\u77e5 Worktree",
  "Unknown edit": "\u672a\u77e5\u7f16\u8f91\u64cd\u4f5c",
  "Unknown error": "\u672a\u77e5\u9519\u8bef",
  "Unknown error.": "\u53d1\u751f\u672a\u77e5\u9519\u8bef\u3002",
  "Unknown execution error": "\u672a\u77e5\u6267\u884c\u9519\u8bef",
  "Unknown file edit": "\u672a\u77e5\u6587\u4ef6\u7f16\u8f91",
  "Unlimited": "\u65e0\u9650\u5236",
  "Unmute (m)": "\u53d6\u6d88\u9759\u97f3 (m)",
  "Unmute mic": "\u5f00\u542f\u9ea6\u514b\u98ce",
  "Unnamed MCP Server": "\u672a\u547d\u540d MCP \u670d\u52a1",
  "Unpin": "\u53d6\u6d88\u7f6e\u9876",
  "Unpin Conversation": "\u53d6\u6d88\u7f6e\u9876",
  "Unpin Tab": "\u53d6\u6d88\u56fa\u5b9a\u9009\u9879\u5361",
  "Unpin This Conversation": "\u53d6\u6d88\u7f6e\u9876\u6b64\u5bf9\u8bdd",
  "Unpin conversation": "\u53d6\u6d88\u7f6e\u9876\u5bf9\u8bdd",
  "Unpin from top": "\u53d6\u6d88\u7f6e\u9876",
  "Unread": "\u672a\u8bfb",
  "Unread message": "\u672a\u8bfb\u6d88\u606f",
  "Unsandboxed commands": "\u975e\u6c99\u7bb1\u8fd0\u884c\u547d\u4ee4",
  "Unsent draft": "\u672a\u53d1\u9001\u8349\u7a3f",
  "Unstage change": "\u53d6\u6d88\u6682\u5b58",
  "Untitled": "\u672a\u547d\u540d",
  "Untitled Conversation": "\u672a\u547d\u540d\u5bf9\u8bdd",
  "Untitled conversation": "\u65e0\u6807\u9898\u5bf9\u8bdd",
  "Untitled project": "\u672a\u547d\u540d\u9879\u76ee",
  "Untracked": "\u672a\u8ddf\u8e2a",
  "Untracked (Unstaged)": "\u672a\u8ddf\u8e2a\uff08\u672a\u6682\u5b58\uff09",
  "Untrusted sidecar": "\u4e0d\u53d7\u4fe1\u4efb\u7684\u8f85\u52a9\u670d\u52a1 (Sidecar)",
  "Up to date": "\u5df2\u662f\u6700\u65b0\u7248\u672c",
  "Update": "\u66f4\u65b0",
  "Update Anyway": "\u4ecd\u7136\u66f4\u65b0",
  "Update Available": "\u53d1\u73b0\u65b0\u7248\u672c",
  "Update Downloaded": "\u66f4\u65b0\u5df2\u5c31\u7eea",
  "Update and switch to Gemini 3.7 Flash for even better performance and efficiency!": "\u8bf7\u66f4\u65b0\u5e76\u5207\u6362\u81f3 Gemini 3.7 Flash\uff0c\u4ee5\u83b7\u5f97\u66f4\u9ad8\u7684\u6027\u80fd\u4e0e\u6548\u7387\uff01",
  "Updates": "\u8f6f\u4ef6\u66f4\u65b0",
  "Updating": "\u6b63\u5728\u66f4\u65b0",
  "Updating will restart the server and apply the latest changes.": "\u66f4\u65b0\u5c06\u91cd\u542f\u540e\u53f0\u670d\u52a1\u5e76\u5e94\u7528\u6700\u65b0\u66f4\u6539\u3002",
  "Updating...": "\u6b63\u5728\u66f4\u65b0...",
  "Updating\u2026": "\u6b63\u5728\u66f4\u65b0\u2026",
  "Upgrade": "\u5347\u7ea7\u5957\u9910",
  "Upgrade Plan": "\u5347\u7ea7\u8ba2\u9605\u8ba1\u5212",
  "Upgrade for access": "\u5347\u7ea7\u5957\u9910\u4ee5\u89e3\u9501",
  "Upload Debug Bundle": "\u4e0a\u4f20\u8c03\u8bd5\u65e5\u5fd7\u5305",
  "Upload File": "\u4e0a\u4f20\u6587\u4ef6",
  "Upload Files": "\u4e0a\u4f20\u6587\u4ef6",
  "Upload Folder": "\u4e0a\u4f20\u6587\u4ef6\u5939",
  "Upload failed": "\u4e0a\u4f20\u5931\u8d25",
  "Upload to Agent": "\u4e0a\u4f20\u7ed9\u667a\u80fd\u4f53",
  "Upload to Google Drive": "\u4e0a\u4f20\u5230 Google Drive",
  "Uploaded files and connected resources are mounted in your cloud environment.": "\u5df2\u4e0a\u4f20\u6587\u4ef6\u53ca\u5173\u8054\u8d44\u6e90\u5c06\u6302\u8f7d\u5230\u60a8\u7684\u4e91\u7aef\u8fd0\u884c\u73af\u5883\u4e2d\u3002",
  "Uploaded project files and in-chat attachments are stored on Google servers and mounted into your cloud sandbox so your agent can read and work with them.": "\u4e0a\u4f20\u7684\u9879\u76ee\u6587\u4ef6\u4e0e\u804a\u5929\u9644\u4ef6\u5c06\u5b89\u5168\u5b58\u50a8\u5728 Google \u670d\u52a1\u5668\u5e76\u6302\u8f7d\u81f3\u4e91\u7aef\u6c99\u7bb1\uff0c\u65b9\u4fbf\u667a\u80fd\u4f53\u8bfb\u53d6\u5904\u7406\u3002",
  "Uploaded to Google Drive": "\u5df2\u4e0a\u4f20\u81f3 Google Drive",
  "Uploading to Drive\u2026": "\u6b63\u5728\u4e0a\u4f20\u81f3\u4e91\u7aef\u786c\u76d8\u2026",
  "Uploading to Google Drive...": "\u6b63\u5728\u4e0a\u4f20\u5230 Google Drive...",
  "Uploading to Google Drive\u2026": "\u6b63\u5728\u4e0a\u4f20\u81f3 Google Drive\u2026",
  "Uploads": "\u5df2\u4e0a\u4f20\u6587\u4ef6",
  "Uptime": "\u8fd0\u884c\u65f6\u957f",
  "Usage": "\u4f7f\u7528\u91cf",
  "Use Add MCP to browse the store, or add a custom server via the MCP config.": "\u70b9\u51fb\u201c\u6dfb\u52a0 MCP\u201d\u6d4f\u89c8\u670d\u52a1\u5546\u5e97\uff0c\u6216\u901a\u8fc7\u914d\u7f6e\u6587\u4ef6\u624b\u52a8\u6dfb\u52a0\u81ea\u5b9a\u4e49\u670d\u52a1\u3002",
  "Use Add MCP to browse the store.": "\u70b9\u51fb\u201c\u6dfb\u52a0 MCP\u201d\u6d4f\u89c8\u5546\u5e97\u3002",
  "Use Advanced SSO Config": "\u4f7f\u7528\u9ad8\u7ea7 SSO \u914d\u7f6e",
  "Use Antigravity through your Gemini subscription.": "\u901a\u8fc7\u60a8\u7684 Gemini \u8ba2\u9605\u4f7f\u7528 Antigravity\u3002",
  "Use Business Account": "\u4f7f\u7528\u4f01\u4e1a\u8d26\u6237",
  "Use Default": "\u4f7f\u7528\u9ed8\u8ba4\u503c",
  "Use Existing": "\u4f7f\u7528\u5df2\u6709\u914d\u7f6e",
  "Use Global Settings": "\u4f7f\u7528\u5168\u5c40\u8bbe\u7f6e",
  "Use Google Cloud project instead": "\u6539\u7528 Google Cloud \u9879\u76ee",
  "Use Regular Expression (.*)": "\u4f7f\u7528\u6b63\u5219\u8868\u8fbe\u5f0f (.*)",
  "Use full Git clones for Best of N": "\u5728\u591a\u8def\u62e9\u4f18\u4e2d\u4f7f\u7528\u5b8c\u6574 Git \u514b\u9686",
  "Use full VCS clones for Best of N": "\u5728\u591a\u8def\u62e9\u4f18\u4e2d\u4f7f\u7528\u5b8c\u6574 VCS \u514b\u9686",
  "Use regular expression": "\u4f7f\u7528\u6b63\u5219\u8868\u8fbe\u5f0f",
  "Use theme to be imported with settings": "\u4f7f\u7528\u4e0e\u8bbe\u7f6e\u4e00\u540c\u5bfc\u5165\u7684\u4e3b\u9898",
  "Use this form if you cannot connect to Remote Control. If your instance is already connected and you are experiencing issues in the browser, report directly from the Remote Control web page so that relevant logs are included. Some helpful information includes:": "\u82e5\u65e0\u6cd5\u8fde\u63a5\u5230\u8fdc\u7a0b\u63a7\u5236\uff0c\u8bf7\u4f7f\u7528\u6b64\u8868\u5355\u53cd\u9988\u3002\u5982\u5b9e\u4f8b\u5df2\u8fde\u63a5\u4f46\u5728\u6d4f\u89c8\u5668\u4e2d\u51fa\u73b0\u5f02\u5e38\uff0c\u8bf7\u76f4\u63a5\u5728\u8fdc\u7a0b\u63a7\u5236\u7f51\u9875\u4e2d\u63d0\u4ea4\u53cd\u9988\u4ee5\u4fbf\u81ea\u52a8\u9644\u4e0a\u76f8\u5173\u65e5\u5fd7\u3002\u5efa\u8bae\u5305\u542b\u7684\u4fe1\u606f\uff1a",
  "Use this if your admin gave you a WIF config. Paste it below to sign in.": "\u82e5\u7ba1\u7406\u5458\u4e3a\u60a8\u63d0\u4f9b\u4e86 WIF \u914d\u7f6e\uff0c\u8bf7\u7c98\u8d34\u81f3\u4e0b\u65b9\u8fdb\u884c\u767b\u5f55\u3002",
  "Use your phone or tablet": "\u4f7f\u7528\u624b\u673a\u6216\u5e73\u677f\u7535\u8111",
  "Used MCP tool": "\u5df2\u4f7f\u7528 MCP \u5de5\u5177",
  "Used for:": "\u7528\u9014\uff1a",
  "Used tool": "\u5df2\u4f7f\u7528\u5de5\u5177",
  "Useful for tasks that require file access across your full machine. The agent has full read and write access to all local files, but all proposed terminal commands require manual review and approval before running.": "\u9002\u7528\u4e8e\u9700\u8981\u8bbf\u95ee\u6574\u53f0\u8ba1\u7b97\u673a\u6587\u4ef6\u7684\u4efb\u52a1\u3002\u667a\u80fd\u4f53\u62e5\u6709\u6240\u6709\u672c\u5730\u6587\u4ef6\u7684\u5b8c\u6574\u8bfb\u5199\u6743\u9650\uff0c\u4f46\u6240\u6709\u7ec8\u7aef\u547d\u4ee4\u5728\u8fd0\u884c\u524d\u4ecd\u9700\u624b\u52a8\u5ba1\u67e5\u4e0e\u6279\u51c6\u3002",
  "Useful for typical development with an emphasis on security. It prioritizes safety over speed by requiring manual approval for all terminal commands and files outside the project directory.": "\u9002\u7528\u4e8e\u6ce8\u91cd\u5b89\u5168\u6027\u7684\u65e5\u5e38\u5f00\u53d1\u3002\u901a\u8fc7\u8981\u6c42\u624b\u52a8\u6279\u51c6\u6240\u6709\u7ec8\u7aef\u547d\u4ee4\u53ca\u9879\u76ee\u76ee\u5f55\u5916\u7684\u6587\u4ef6\u8bbf\u95ee\uff0c\u4f18\u5148\u4fdd\u969c\u5b89\u5168\u6027\u3002",
  "User": "\u7528\u6237",
  "User Approval Required": "\u9700\u8981\u7528\u6237\u786e\u8ba4\u5ba1\u6279",
  "User Intent": "\u7528\u6237\u610f\u56fe",
  "User Prompt": "\u7528\u6237\u63d0\u793a\u8bcd",
  "User cancelled agent execution.": "\u7528\u6237\u5df2\u53d6\u6d88\u667a\u80fd\u4f53\u6267\u884c\u3002",
  "User type": "\u7528\u6237\u7c7b\u578b",
  "User uploaded image": "\u7528\u6237\u4e0a\u4f20\u7684\u56fe\u7247",
  "Username (optional)": "\u7528\u6237\u540d\uff08\u53ef\u9009\uff09",
  "Uses your local files and tools. Schedules only.": "\u4f7f\u7528\u60a8\u672c\u5730\u7684\u6587\u4ef6\u4e0e\u5de5\u5177\uff0c\u4ec5\u652f\u6301\u5b9a\u65f6\u6267\u884c\u3002",
  "Using browser": "\u6b63\u5728\u4f7f\u7528\u6d4f\u89c8\u5668",
  "Using system default microphone": "\u6b63\u5728\u4f7f\u7528\u7cfb\u7edf\u9ed8\u8ba4\u9ea6\u514b\u98ce",
  "VCS used when creating a new workspace, including workspaces generated based off your initial prompt.": "\u521b\u5efa\u65b0\u5de5\u4f5c\u533a\u65f6\u4f7f\u7528\u7684\u7248\u672c\u63a7\u5236\u7cfb\u7edf\uff0c\u5305\u62ec\u6839\u636e\u521d\u59cb\u63d0\u793a\u8bcd\u81ea\u52a8\u751f\u6210\u7684\u5de5\u4f5c\u533a\u3002",
  "VS Code Default": "VS Code \u9ed8\u8ba4\u65b9\u6848",
  "VS Code keyboard shortcuts": "VS Code \u952e\u76d8\u5feb\u6377\u952e",
  "Valid CEL": "CEL \u8bed\u6cd5\u6709\u6548",
  "Valid until": "\u6709\u6548\u671f\u81f3",
  "Validate": "\u9a8c\u8bc1",
  "Validated with GitHub and stored in": "\u5df2\u901a\u8fc7 GitHub \u9a8c\u8bc1\u5e76\u4fdd\u5b58\u81f3",
  "Validating setup script...": "\u6b63\u5728\u6821\u9a8c\u521d\u59cb\u5316\u811a\u672c...",
  "Validating setup script\u2026": "\u6b63\u5728\u6821\u9a8c\u521d\u59cb\u5316\u811a\u672c\u2026",
  "Validation failed. Please verify requirements and try again.": "\u6821\u9a8c\u5931\u8d25\uff0c\u8bf7\u6838\u5bf9\u8981\u6c42\u540e\u91cd\u8bd5\u3002",
  "Validation timed out.": "\u6821\u9a8c\u8d85\u65f6\u3002",
  "Value": "\u503c",
  "Variables": "\u53d8\u91cf",
  "Verbose": "\u8be6\u7ec6",
  "Verbose Agent Chat": "\u663e\u793a\u5b8c\u6574\u601d\u8003\u8fc7\u7a0b",
  "Verification required": "\u9700\u8981\u9a8c\u8bc1",
  "Verify that these licenses were provided by your administrator and that you trust the project ID before proceeding. Account activity and data may be logged by your organization.": "\u7ee7\u7eed\u524d\u8bf7\u786e\u8ba4\u8fd9\u4e9b\u8bb8\u53ef\u8bc1\u7531\u60a8\u7684\u7ba1\u7406\u5458\u63d0\u4f9b\uff0c\u4e14\u60a8\u4fe1\u4efb\u6b64\u9879\u76ee ID\u3002\u60a8\u7684\u7ec4\u7ec7\u53ef\u80fd\u4f1a\u8bb0\u5f55\u8d26\u6237\u6d3b\u52a8\u4e0e\u4f7f\u7528\u6570\u636e\u3002",
  "Version": "\u5ba2\u6237\u7aef\u7248\u672c",
  "Video": "\u89c6\u9891",
  "Video attachment": "\u89c6\u9891\u9644\u4ef6",
  "Video player": "\u89c6\u9891\u64ad\u653e\u5668",
  "View": "\u89c6\u56fe",
  "View Branches": "\u67e5\u770b\u5206\u652f",
  "View Debug": "\u67e5\u770b\u8c03\u8bd5\u4fe1\u606f",
  "View Diff": "\u67e5\u770b\u5dee\u5f02",
  "View File": "\u67e5\u770b\u6587\u4ef6",
  "View Logs": "\u67e5\u770b\u65e5\u5fd7",
  "View MCP servers": "\u67e5\u770b MCP \u670d\u52a1",
  "View Page": "\u67e5\u770b\u9875\u9762",
  "View Raw Artifact": "\u67e5\u770b\u539f\u59cb\u4ea7\u7269",
  "View Split Diff": "\u5e76\u6392\u5bf9\u6bd4\u5dee\u5f02",
  "View Stacked Diff": "\u5185\u8054\u5bf9\u6bd4\u5dee\u5f02",
  "View Usage": "\u67e5\u770b\u989d\u5ea6\u7528\u91cf",
  "View archived in the sidebar (![filter](icon://filter_list) menu).": "\u5728\u4fa7\u8fb9\u680f\uff08\u70b9\u51fb ![filter](icon://filter_list) \u7b5b\u9009\u83dc\u5355\uff09\u4e2d\u67e5\u770b\u5df2\u5f52\u6863\u5bf9\u8bdd\u3002",
  "View archived in the sidebar (![tune](icon://tune) Customize Sidebar).": "\u5728\u4fa7\u8fb9\u680f\uff08\u70b9\u51fb ![tune](icon://tune) \u81ea\u5b9a\u4e49\u4fa7\u8fb9\u680f\uff09\u4e2d\u67e5\u770b\u5df2\u5f52\u6863\u5bf9\u8bdd\u3002",
  "View archived in the sidebar (Customize Sidebar).": "\u53ef\u5728\u4fa7\u8fb9\u680f\uff08\u81ea\u5b9a\u4e49\u4fa7\u8fb9\u680f\uff09\u4e2d\u67e5\u770b\u5df2\u5f52\u6863\u5bf9\u8bdd\u3002",
  "View archived in the sidebar (Display options menu).": "\u53ef\u5728\u4fa7\u8fb9\u680f\uff08\u663e\u793a\u9009\u9879\u83dc\u5355\uff09\u4e2d\u67e5\u770b\u5df2\u5f52\u6863\u5bf9\u8bdd\u3002",
  "View changes": "\u67e5\u770b\u4ee3\u7801\u53d8\u66f4",
  "View comments": "\u67e5\u770b\u8bc4\u8bba",
  "View could not be opened": "\u65e0\u6cd5\u6253\u5f00\u6b64\u89c6\u56fe",
  "View network request": "\u67e5\u770b\u7f51\u7edc\u8bf7\u6c42",
  "View network requests": "\u67e5\u770b\u7f51\u7edc\u8bf7\u6c42\u5217\u8868",
  "View or edit comment": "\u67e5\u770b\u6216\u7f16\u8f91\u8bc4\u8bba",
  "View plan": "\u67e5\u770b\u8ba1\u5212",
  "View plans": "\u67e5\u770b\u8ba2\u9605\u8ba1\u5212",
  "View site information": "\u67e5\u770b\u7ad9\u70b9\u5b89\u5168\u4fe1\u606f",
  "View your available model quota and AI credits. Model quota refreshes periodically based on your plan. Enable AI Credit Overages to continue using models when your quota is exhausted.": "\u67e5\u770b\u60a8\u53ef\u7528\u7684\u6a21\u578b\u914d\u989d\u548c AI \u70b9\u6570\u3002\u6a21\u578b\u914d\u989d\u4f1a\u6839\u636e\u60a8\u7684\u8ba2\u9605\u8ba1\u5212\u5b9a\u671f\u91cd\u7f6e\u3002\u5f00\u542f\u5141\u8bb8\u8d85\u51fa\u989d\u5ea6\u540e\u6263\u9664\u70b9\u6570\uff0c\u53ef\u5728\u914d\u989d\u8017\u5c3d\u540e\u7ee7\u7eed\u4f7f\u7528\u6a21\u578b\u3002",
  "Viewing Diff": "\u6b63\u5728\u67e5\u770b\u5dee\u5f02",
  "Virtual File": "\u865a\u62df\u6587\u4ef6",
  "Virtual File Viewer": "\u865a\u62df\u6587\u4ef6\u67e5\u770b\u5668",
  "Visit": "\u8bbf\u95ee",
  "Visited URLs and autocomplete suggestions.": "\u8bbf\u95ee\u8fc7\u7684 URL \u4e0e\u5730\u5740\u680f\u81ea\u52a8\u8865\u5168\u5efa\u8bae\u3002",
  "Voice": "\u8bed\u97f3",
  "Voice Mode": "\u8bed\u97f3\u6a21\u5f0f",
  "Voice Speed": "\u8bed\u901f",
  "Voice dictation unavailable": "\u8bed\u97f3\u542c\u5199\u4e0d\u53ef\u7528",
  "Voice engine": "\u8bed\u97f3\u5f15\u64ce",
  "Voice engine address": "\u8bed\u97f3\u5f15\u64ce\u5730\u5740",
  "Voice mode": "\u8bed\u97f3\u6a21\u5f0f",
  "Voice mode in progress": "\u8bed\u97f3\u6a21\u5f0f\u8fdb\u884c\u4e2d",
  "Voice recording is unavailable while the Chief of Staff mic is on": "\u53c2\u8c0b\u957f\u667a\u80fd\u4f53\u9ea6\u514b\u98ce\u5f00\u542f\u671f\u95f4\u65e0\u6cd5\u540c\u65f6\u8fdb\u884c\u8bed\u97f3\u5f55\u5236",
  "Voice speed": "\u8bed\u901f",
  "Voice transcript": "\u8bed\u97f3\u8f6c\u5f55\u8bb0\u5f55",
  "Voice volume": "\u8bed\u97f3\u97f3\u91cf",
  "Voices": "\u97f3\u8272",
  "Volume": "\u97f3\u91cf",
  "WIF Config": "WIF \u914d\u7f6e",
  "WSL distro not found": "\u672a\u627e\u5230 WSL \u53d1\u884c\u7248",
  "WSL setup failed": "WSL \u521d\u59cb\u5316\u5931\u8d25",
  "Wait for": "\u7b49\u5f85\u5b8c\u6210\uff1a",
  "Waiting": "\u7b49\u5f85\u4e2d",
  "Waiting for approval to grant administrator access": "\u6b63\u5728\u7b49\u5f85\u60a8\u6279\u51c6\u6388\u4e88\u7ba1\u7406\u5458\u6743\u9650",
  "Waiting for attachments to finish uploading\u2026": "\u6b63\u5728\u7b49\u5f85\u9644\u4ef6\u4e0a\u4f20\u5b8c\u6210\u2026",
  "Waiting for input": "\u7b49\u5f85\u8f93\u5165",
  "Waiting for input...": "\u7b49\u5f85\u8f93\u5165\u4e2d...",
  "Waiting for input\u2026": "\u7b49\u5f85\u8f93\u5165\u4e2d\u2026",
  "Waiting for response... (Esc to minimize)": "\u6b63\u5728\u7b49\u5f85\u56de\u590d... (\u6309 Esc \u6700\u5c0f\u5316)",
  "Waiting for subagent": "\u6b63\u5728\u7b49\u5f85\u5b50\u667a\u80fd\u4f53",
  "Waiting for the agents' windows\u2026": "\u6b63\u5728\u7b49\u5f85\u667a\u80fd\u4f53\u7a97\u53e3\u5c31\u7eea\u2026",
  "Waiting for the agents\u2019 windows...": "\u6b63\u5728\u7b49\u5f85\u667a\u80fd\u4f53\u7a97\u53e3...",
  "Waiting for the agents\u2019 windows\u2026": "\u6b63\u5728\u7b49\u5f85\u667a\u80fd\u4f53\u7a97\u53e3\u5c31\u7eea\u2026",
  "Waiting for tool permission approval \u2014 click Open in full conversation (\u2197) to approve": "\u7b49\u5f85\u5de5\u5177\u6743\u9650\u5ba1\u6279 \u2014 \u70b9\u51fb\u300c\u5728\u5b8c\u6574\u5bf9\u8bdd\u4e2d\u6253\u5f00 (\u2197)\u300d\u8fdb\u884c\u6279\u51c6",
  "Waiting for user input": "\u7b49\u5f85\u7528\u6237\u8f93\u5165",
  "Waiting for video\u2026": "\u6b63\u5728\u7b49\u5f85\u89c6\u9891\u52a0\u8f7d\u2026",
  "Waiting for you to finish signing in...": "\u7b49\u5f85\u60a8\u5b8c\u6210\u767b\u5f55...",
  "Waiting for you to finish signing in\u2026": "\u6b63\u5728\u7b49\u5f85\u60a8\u5b8c\u6210\u767b\u5f55\u2026",
  "Waiting for your approval": "\u7b49\u5f85\u60a8\u7684\u6279\u51c6",
  "Waiting for your input": "\u7b49\u5f85\u60a8\u7684\u8f93\u5165",
  "Waiting on you": "\u7b49\u5f85\u60a8\u5904\u7406",
  "Warm and approachable": "\u6e29\u548c\u4eb2\u5207",
  "Warm and engaging": "\u6e29\u6696\u5bcc\u6709\u611f\u67d3\u529b",
  "Warning": "\u8b66\u544a",
  "We apologize for the inconvenience. Please try again later.": "\u7ed9\u60a8\u5e26\u6765\u4e0d\u4fbf\u6df1\u8868\u6b49\u610f\uff0c\u8bf7\u7a0d\u540e\u518d\u8bd5\u3002",
  "We recommend attaching logs. Attaching logs will help the Antigravity team act on and prioritize your feedback.": "\u5efa\u8bae\u9644\u5e26\u8bca\u65ad\u65e5\u5fd7\uff0c\u4ee5\u4fbf Antigravity \u56e2\u961f\u66f4\u5feb\u5b9a\u4f4d\u5e76\u5904\u7406\u60a8\u7684\u53cd\u9988\u3002",
  "We'll keep waiting, or you can open it directly in a new tab.": "\u7cfb\u7edf\u5c06\u7ee7\u7eed\u7b49\u5f85\u52a0\u8f7d\uff0c\u60a8\u4e5f\u53ef\u4ee5\u76f4\u63a5\u5728\u65b0\u9009\u9879\u5361\u4e2d\u6253\u5f00\u3002",
  "Web": "\u7f51\u9875\u7248",
  "Web (desktop)": "\u7f51\u9875\u7248\uff08\u684c\u9762\uff09",
  "Web (desktop, PWA)": "\u7f51\u9875\u7248\uff08\u684c\u9762 PWA\uff09",
  "Web (desktop, remote agents)": "\u7f51\u9875\u7248\uff08\u684c\u9762\uff0c\u8fdc\u7a0b\u667a\u80fd\u4f53\uff09",
  "Web (desktop, remote agents, PWA)": "\u7f51\u9875\u7248\uff08\u684c\u9762 PWA\uff0c\u8fdc\u7a0b\u667a\u80fd\u4f53\uff09",
  "Web (desktop, remote control)": "\u7f51\u9875\u7248\uff08\u684c\u9762\uff0c\u8fdc\u7a0b\u63a7\u5236\uff09",
  "Web (desktop, remote control, PWA)": "\u7f51\u9875\u7248\uff08\u684c\u9762 PWA\uff0c\u8fdc\u7a0b\u63a7\u5236\uff09",
  "Web (mobile)": "\u7f51\u9875\u7248\uff08\u79fb\u52a8\u7aef\uff09",
  "Web (mobile, PWA)": "\u7f51\u9875\u7248\uff08\u79fb\u52a8\u7aef PWA\uff09",
  "Web (mobile, remote agents)": "\u7f51\u9875\u7248\uff08\u79fb\u52a8\u7aef\uff0c\u8fdc\u7a0b\u667a\u80fd\u4f53\uff09",
  "Web (mobile, remote agents, PWA)": "\u7f51\u9875\u7248\uff08\u79fb\u52a8\u7aef PWA\uff0c\u8fdc\u7a0b\u667a\u80fd\u4f53\uff09",
  "Web (mobile, remote control)": "\u7f51\u9875\u7248\uff08\u79fb\u52a8\u7aef\uff0c\u8fdc\u7a0b\u63a7\u5236\uff09",
  "Web (mobile, remote control, PWA)": "\u7f51\u9875\u7248\uff08\u79fb\u52a8\u7aef PWA\uff0c\u8fdc\u7a0b\u63a7\u5236\uff09",
  "Web Preview": "\u7f51\u9875\u9884\u89c8",
  "Web search prioritized results from": "\u7f51\u9875\u641c\u7d22\u4f18\u5148\u663e\u793a\u4ee5\u4e0b\u6765\u6e90\u7ed3\u679c\uff1a",
  "Website": "\u7f51\u7ad9",
  "Weekdays": "\u5de5\u4f5c\u65e5",
  "Weekly": "\u6bcf\u5468",
  "Weekly Limit Remaining": "\u6bcf\u5468\u5269\u4f59\u989d\u5ea6",
  "Weekly limit": "\u6bcf\u5468\u9650\u989d",
  "Welcome back. Where should we pick up?": "\u6b22\u8fce\u56de\u6765\uff0c\u4eca\u5929\u4ece\u54ea\u91cc\u7ee7\u7eed\uff1f",
  "Welcome to Antigravity": "\u6b22\u8fce\u4f7f\u7528 Antigravity",
  "Welcome to the new Antigravity!": "\u6b22\u8fce\u4f7f\u7528\u5168\u65b0\u5347\u7ea7\u7684 Antigravity\uff01",
  "What counts as a document": "\u54ea\u4e9b\u5185\u5bb9\u5c5e\u4e8e\u201c\u6587\u6863\u201d",
  "What functionality you expect your account tier to have available that is missing": "\u60a8\u7684\u8d26\u6237\u7b49\u7ea7\u5e94\u5177\u5907\u4f46\u76ee\u524d\u7f3a\u5931\u7684\u529f\u80fd",
  "What is missing in your workflow": "\u60a8\u5f53\u524d\u5de5\u4f5c\u6d41\u4e2d\u7f3a\u5931\u4e86\u4ec0\u4e48\u529f\u80fd",
  "What quota or feature is being incorrectly limited": "\u54ea\u9879\u914d\u989d\u6216\u529f\u80fd\u88ab\u9519\u8bef\u5730\u9650\u5236\u4e86",
  "What should it do?": "\u5b83\u5e94\u8be5\u6267\u884c\u4ec0\u4e48\u4efb\u52a1\uff1f",
  "What should the agent do on each run?": "\u667a\u80fd\u4f53\u5728\u6bcf\u6b21\u8fd0\u884c\u65f6\u5e94\u6267\u884c\u4ec0\u4e48\u64cd\u4f5c\uff1f",
  "What should the agent do on each run? For example: summarize new bugs assigned to me and anything that changed overnight.": "\u6bcf\u6b21\u8fd0\u884c\u65f6\u8ba9\u667a\u80fd\u4f53\u505a\u4ec0\u4e48\uff1f\u4f8b\u5982\uff1a\u603b\u7ed3\u5206\u914d\u7ed9\u6211\u7684\u65b0 Bug \u53ca\u6628\u591c\u53d1\u751f\u7684\u6240\u6709\u53d8\u66f4\u3002",
  "What should this agent accomplish?": "\u8fd9\u4e2a\u667a\u80fd\u4f53\u9700\u8981\u5b8c\u6210\u4ec0\u4e48\u76ee\u6807\uff1f",
  "What should this coordinator accomplish?": "\u8fd9\u4e2a\u534f\u8c03\u8005\u9700\u8981\u5b8c\u6210\u4ec0\u4e48\u76ee\u6807\uff1f",
  "What you would like to see to address this gap in your workflow": "\u60a8\u5e0c\u671b\u770b\u5230\u4ec0\u4e48\u529f\u80fd\u6765\u5f25\u8865\u6b64\u5de5\u4f5c\u6d41\u7f3a\u53e3",
  "What's in this bundle": "\u6b64\u5408\u96c6\u5305\u5185\u542b\u5185\u5bb9",
  "Whatever the voice-engine-addr flag serves you.": "\u7531 voice-engine-addr \u542f\u52a8\u53c2\u6570\u6307\u5b9a\u7684\u670d\u52a1\u5730\u5740\u3002",
  "When": "\u89e6\u53d1\u65f6\u673a",
  "When Turbo mode is on, the agent will automatically capture screenshots in the Browser without explicit user input. You can toggle this setting in Antigravity's settings.": "\u5f00\u542f Turbo \u6a21\u5f0f\u540e\uff0c\u667a\u80fd\u4f53\u5c06\u5728\u6d4f\u89c8\u5668\u4e2d\u81ea\u52a8\u6355\u83b7\u622a\u56fe\u800c\u65e0\u9700\u6bcf\u6b21\u8be2\u95ee\u3002\u60a8\u968f\u65f6\u53ef\u5728 Antigravity \u8bbe\u7f6e\u4e2d\u5f00\u5173\u6b64\u529f\u80fd\u3002",
  "When enabled, the agent will include default customizations, including default skills.": "\u542f\u7528\u540e\uff0c\u667a\u80fd\u4f53\u5c06\u81ea\u52a8\u52a0\u8f7d\u9ed8\u8ba4\u81ea\u5b9a\u4e49\u914d\u7f6e\uff08\u5305\u62ec\u5185\u7f6e\u6280\u80fd\uff09\u3002",
  "When enabled, the values below replace the auto-detected OS, host, and user type used for feature gating.": "\u542f\u7528\u540e\uff0c\u4e0b\u65b9\u8bbe\u7f6e\u7684\u503c\u5c06\u66ff\u6362\u7528\u4e8e\u7279\u6027\u95e8\u63a7\u7684\u81ea\u52a8\u68c0\u6d4b\u7cfb\u7edf\u3001\u5bbf\u4e3b\u548c\u7528\u6237\u7c7b\u578b\u3002",
  "When it runs": "\u8fd0\u884c\u65f6\u673a",
  "When should it run?": "\u5e94\u4f55\u65f6\u8fd0\u884c\uff1f",
  "When something happens": "\u5f53\u7279\u5b9a\u4e8b\u4ef6\u53d1\u751f\u65f6",
  "When toggled on, Antigravity collects usage data to help Google enhance performance and features.": "\u5f00\u542f\u540e\uff0cAntigravity \u5c06\u6536\u96c6\u4f7f\u7528\u6570\u636e\uff0c\u4ee5\u534f\u52a9 Google \u4f18\u5316\u8f6f\u4ef6\u6027\u80fd\u4e0e\u4ea7\u54c1\u529f\u80fd\u3002",
  "When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota.": "\u5f00\u542f\u540e\uff0c\u5f53\u6a21\u578b\u914d\u989d\u7528\u5c3d\u65f6\uff0cAntigravity \u5c06\u4f7f\u7528\u60a8\u7684 AI \u70b9\u6570\u7ee7\u7eed\u54cd\u5e94\u8bf7\u6c42\u3002",
  "When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.": "\u5f00\u542f\u540e\uff0c\u5f53\u6a21\u578b\u914d\u989d\u7528\u5c3d\u65f6\uff0cAntigravity \u5c06\u4f7f\u7528\u60a8\u7684 AI \u70b9\u6570\u7ee7\u7eed\u54cd\u5e94\u8bf7\u6c42\u3002Antigravity \u59cb\u7ec8\u4f1a\u4f18\u5148\u6d88\u8017\u6a21\u578b\u914d\u989d\uff0c\u7136\u540e\u518d\u4f7f\u7528 AI \u70b9\u6570\u3002",
  "Where": "\u8fd0\u884c\u4f4d\u7f6e",
  "Where it runs": "\u8fd0\u884c\u4f4d\u7f6e",
  "Where should it run?": "\u5e94\u5728\u4f55\u5904\u8fd0\u884c\uff1f",
  "Whether it never connects or is intermittent/flaky": "\u662f\u5b8c\u5168\u65e0\u6cd5\u8fde\u63a5\uff0c\u8fd8\u662f\u95f4\u6b47\u6027/\u4e0d\u7a33\u5b9a\u65ad\u5f00",
  "Whether the agent asks you to review its documents.": "\u667a\u80fd\u4f53\u662f\u5426\u8981\u6c42\u60a8\u5ba1\u6838\u5176\u751f\u6210\u7684\u4ea7\u7269\u6587\u6863\u3002",
  "Which workspace the New Conversation button and keyboard shortcut start you in.": "\u8bbe\u7f6e\u70b9\u51fb\u300c\u65b0\u5efa\u5bf9\u8bdd\u300d\u6309\u94ae\u6216\u4f7f\u7528\u5feb\u6377\u952e\u65f6\u9ed8\u8ba4\u8fdb\u5165\u7684\u5de5\u4f5c\u533a\u3002",
  "Why are you opting out of auto-triggered Best-of-N?": "\u60a8\u4e3a\u4f55\u505c\u7528\u81ea\u52a8\u89e6\u53d1\u7684\u591a\u8def\u62e9\u4f18\u6a21\u5f0f\uff1f",
  "Why did you choose this response?": "\u4e3a\u4ec0\u4e48\u60a8\u66f4\u504f\u7231\u8fd9\u4e2a\u56de\u7b54\uff1f",
  "Wide": "\u5bbd",
  "Window": "\u7a97\u53e3",
  "Windows Subsystem for Linux": "\u9002\u7528\u4e8e Linux \u7684 Windows \u5b50\u7cfb\u7edf (WSL)",
  "Work in Google3. Create conversations in new and existing workspaces.": "\u5728 Google3 \u4e2d\u5de5\u4f5c\uff0c\u57fa\u4e8e\u65b0\u5efa\u6216\u5df2\u6709\u5de5\u4f5c\u533a\u53d1\u8d77\u5bf9\u8bdd\u3002",
  "Work in a New Worktree": "\u5728\u65b0\u5efa Worktree \u4e2d\u5de5\u4f5c",
  "Work with local agents from another device.": "\u4ece\u5176\u4ed6\u8bbe\u5907\u8fde\u63a5\u5e76\u4f7f\u7528\u672c\u5730\u667a\u80fd\u4f53\u3002",
  "Workable": "\u5de5\u4f5c",
  "Worked": "\u5df2\u5b8c\u6210\u5904\u7406",
  "Worker": "\u5de5\u4f5c\u667a\u80fd\u4f53",
  "Worker execution error": "\u5de5\u4f5c\u8fdb\u7a0b\u6267\u884c\u9519\u8bef",
  "Workflow files": "\u5de5\u4f5c\u6d41\u6587\u4ef6",
  "Workflow refs": "\u5de5\u4f5c\u6d41\u5206\u652f\u5f15\u7528",
  "Workflow runs": "\u5de5\u4f5c\u6d41\u8fd0\u884c\u8bb0\u5f55",
  "Workflows are changing on October 19th\u2014stay tuned for updates. You can use the agent to migrate your workflows.": "\u5de5\u4f5c\u6d41\u529f\u80fd\u5c06\u4e8e 10 \u6708 19 \u65e5\u8fce\u6765\u8c03\u6574\uff0c\u656c\u8bf7\u671f\u5f85\u66f4\u65b0\u3002\u60a8\u53ef\u4ee5\u8ba9\u667a\u80fd\u4f53\u534f\u52a9\u8fc1\u79fb\u73b0\u6709\u5de5\u4f5c\u6d41\u3002",
  "Working": "\u5904\u7406\u4e2d",
  "Working Directory:": "\u5de5\u4f5c\u76ee\u5f55\uff1a",
  "Working Section": "\u201c\u5904\u7406\u4e2d\u201d\u5206\u533a",
  "Working copy": "\u5de5\u4f5c\u526f\u672c",
  "Working directory:": "\u5de5\u4f5c\u76ee\u5f55\uff1a",
  "Working...": "\u5904\u7406\u4e2d...",
  "Working\u2026": "\u5904\u7406\u4e2d\u2026",
  "Workspace": "\u5de5\u4f5c\u533a",
  "Workspace + Worktree": "\u5de5\u4f5c\u533a + \u5de5\u4f5c\u6811",
  "Workspace > Restore to Snapshot": "\u5de5\u4f5c\u533a > \u6062\u590d\u5230\u5386\u53f2\u5feb\u7167",
  "Workspace File Explorer": "\u5de5\u4f5c\u533a\u6587\u4ef6\u6d4f\u89c8\u5668",
  "Workspace Root": "\u5de5\u4f5c\u533a\u6839\u76ee\u5f55",
  "Workspace Settings": "\u5de5\u4f5c\u533a\u8bbe\u7f6e",
  "Workspace URI Switcher": "\u5de5\u4f5c\u533a URI \u5207\u6362\u5668",
  "Workspace URI not found": "\u672a\u627e\u5230\u5de5\u4f5c\u533a URI",
  "Workspace URI query parameter": "\u5de5\u4f5c\u533a URI \u67e5\u8be2\u53c2\u6570",
  "Workspace URI to switch to": "\u8981\u5207\u6362\u7684\u76ee\u6807\u5de5\u4f5c\u533a URI",
  "Workspace folder suggestions": "\u5de5\u4f5c\u533a\u6587\u4ef6\u5939\u5efa\u8bae",
  "Workspace mismatch actions": "\u5de5\u4f5c\u533a\u4e0d\u5339\u914d\u5904\u7406\u65b9\u5f0f",
  "Workspace setup warning": "\u5de5\u4f5c\u533a\u914d\u7f6e\u8b66\u544a",
  "Workspaces": "\u5de5\u4f5c\u533a",
  "Workspaces are not available for this project": "\u6b64\u9879\u76ee\u6682\u4e0d\u652f\u6301\u5de5\u4f5c\u533a\u529f\u80fd",
  "Worktree": "\u5de5\u4f5c\u6811 (Worktree)",
  "Worktree Branches": "\u5de5\u4f5c\u6811\u5206\u652f",
  "Worktree branch": "Worktree \u5206\u652f",
  "Worktrees are a git feature. This folder is shared as is.": "Worktree \u662f Git \u7279\u6027\uff1b\u6b64\u975e Git \u6587\u4ef6\u5939\u5c06\u6309\u539f\u76ee\u5f55\u76f4\u63a5\u5171\u4eab\u3002",
  "Worktrees are available for Git repositories": "\u5de5\u4f5c\u6811\u529f\u80fd\u9002\u7528\u4e8e Git \u4ee3\u7801\u4ed3\u5e93",
  "Worktrees are not available for this project": "\u6b64\u9879\u76ee\u6682\u4e0d\u652f\u6301\u5de5\u4f5c\u6811",
  "Write": "\u5199\u5165",
  "Write a comment...": "\u5199\u4e0b\u8bc4\u8bba...",
  "Write a comment\u2026": "\u5199\u4e0b\u8bc4\u8bba\u2026",
  "Write a design brief from my research": "\u6839\u636e\u6211\u7684\u8c03\u7814\u5185\u5bb9\u64b0\u5199\u8bbe\u8ba1\u7b80\u62a5",
  "Write a message": "\u8f93\u5165\u6d88\u606f",
  "Write and edit docs": "\u64b0\u5199\u4e0e\u7f16\u8f91\u6587\u6863",
  "Write files": "\u5199\u5165\u6587\u4ef6",
  "Writing files...": "\u5199\u5165\u6587\u4ef6\u4e2d...",
  "Writing files\u2026": "\u5199\u5165\u6587\u4ef6\u4e2d\u2026",
  "Yellow": "\u9ec4\u8272",
  "Yes": "\u662f",
  "Yes, allow": "\u662f\uff0c\u5141\u8bb8",
  "Yes, allow downloads from": "\u662f\uff0c\u5141\u8bb8\u4ee5\u4e0b\u6765\u6e90\u4e0b\u8f7d\uff1a",
  "Yes, allow for this conversation": "\u662f\uff0c\u5728\u5f53\u524d\u5bf9\u8bdd\u4e2d\u5141\u8bb8",
  "Yes, allow for this task": "\u662f\uff0c\u5728\u5f53\u524d\u4efb\u52a1\u4e2d\u5141\u8bb8",
  "Yes, allow this download": "\u662f\uff0c\u5141\u8bb8\u6b64\u6b21\u4e0b\u8f7d",
  "Yes, allow this time": "\u662f\uff0c\u4ec5\u672c\u6b21\u5141\u8bb8",
  "Yes, always allow": "\u662f\uff0c\u59cb\u7ec8\u5141\u8bb8",
  "Yes, always allow downloads from": "\u662f\uff0c\u59cb\u7ec8\u5141\u8bb8\u4ee5\u4e0b\u6765\u6e90\u4e0b\u8f7d\uff1a",
  "Yes, and always allow": "\u662f\uff0c\u4e14\u59cb\u7ec8\u5141\u8bb8",
  "Yes, and always allow in this conversation": "\u662f\uff0c\u5e76\u5728\u5f53\u524d\u5bf9\u8bdd\u4e2d\u59cb\u7ec8\u5141\u8bb8",
  "Yes, save rule globally": "\u662f\uff0c\u4fdd\u5b58\u4e3a\u5168\u5c40\u89c4\u5219",
  "Yes, save rule in this conversation": "\u662f\uff0c\u4ec5\u4fdd\u5b58\u5728\u5f53\u524d\u5bf9\u8bdd\u4e2d",
  "You": "\u60a8",
  "You are in control": "\u7531\u60a8\u5168\u6743\u638c\u63a7",
  "You are logged in using Application Default Credentials (ADC). To log out, undo any changes to ~/.gemini/config/config.json (or unset AGY_ADC_AUTH if launched from terminal) and restart the application.": "\u60a8\u5f53\u524d\u901a\u8fc7\u5e94\u7528\u9ed8\u8ba4\u51ed\u636e (ADC) \u767b\u5f55\u3002\u5982\u9700\u9000\u51fa\u767b\u5f55\uff0c\u8bf7\u8fd8\u539f ~/.gemini/config/config.json \u4e2d\u7684\u76f8\u5173\u4fee\u6539\uff08\u6216\u53d6\u6d88\u547d\u4ee4\u884c\u4e2d\u7684 AGY_ADC_AUTH \u73af\u5883\u53d8\u91cf\uff09\u5e76\u91cd\u542f\u5e94\u7528\u3002",
  "You are logged in using environment credentials and cannot sign out from the application.": "\u60a8\u5f53\u524d\u901a\u8fc7\u73af\u5883\u53d8\u91cf\u51ed\u636e\u767b\u5f55\uff0c\u65e0\u6cd5\u5728\u5e94\u7528\u5185\u9000\u51fa\u767b\u5f55\u3002",
  "You can change this in": "\u60a8\u53ef\u5728\u4ee5\u4e0b\u4f4d\u7f6e\u4fee\u6539\u6b64\u8bbe\u7f6e\uff1a",
  "You can follow the workers in the Dashboard, and I'll post an update when something finishes or needs you.": "\u60a8\u53ef\u4ee5\u5728\u9762\u677f\u4e2d\u5173\u6ce8\u5de5\u4f5c\u667a\u80fd\u4f53\u7684\u8fdb\u5ea6\uff0c\u6709\u7ed3\u679c\u6216\u9700\u8981\u60a8\u5904\u7406\u65f6\u6211\u4f1a\u7b2c\u4e00\u65f6\u95f4\u901a\u77e5\u60a8\u3002",
  "You can prompt the model to try again or start a new conversation if the error persists.": "\u60a8\u53ef\u4ee5\u8ba9\u6a21\u578b\u91cd\u8bd5\uff0c\u82e5\u95ee\u9898\u6301\u7eed\u5b58\u5728\u4e5f\u53ef\u5f00\u542f\u4e00\u4e2a\u65b0\u5bf9\u8bdd\u3002",
  "You can upgrade to a Google AI Pro plan to receive higher rate limits.": "\u60a8\u53ef\u4ee5\u5347\u7ea7\u81f3 Google AI Pro \u5957\u9910\u4ee5\u83b7\u53d6\u66f4\u9ad8\u7684\u901f\u7387\u9650\u5236\u3002",
  "You can upgrade to a Google AI Ultra plan to receive higher rate limits.": "\u60a8\u53ef\u4ee5\u5347\u7ea7\u81f3 Google AI Ultra \u5957\u9910\u4ee5\u83b7\u53d6\u66f4\u9ad8\u7684\u901f\u7387\u9650\u5236\u3002",
  "You can upgrade to a Google AI Ultra plan to receive the highest rate limits": "\u60a8\u53ef\u4ee5\u5347\u7ea7\u5230 Google AI Ultra \u65d7\u8230\u8ba1\u5212\u4ee5\u83b7\u53d6\u6700\u9ad8\u901f\u7387\u9650\u5236\u4e0e\u4f18\u5148\u5e76\u53d1\u5904\u7406",
  "You cannot sign out from Remote Control. Please sign out on your local application.": "\u65e0\u6cd5\u4ece\u8fdc\u7a0b\u63a7\u5236\u7aef\u9000\u51fa\u767b\u5f55\uff0c\u8bf7\u5728\u672c\u5730\u5e94\u7528\u4e2d\u9000\u51fa\u3002",
  "You don't have access to this Google Drive file, so its title couldn't be added. The link was kept as-is.": "\u60a8\u65e0\u6743\u8bbf\u95ee\u6b64 Google Drive \u6587\u4ef6\uff0c\u56e0\u6b64\u65e0\u6cd5\u6dfb\u52a0\u5176\u6807\u9898\uff0c\u5df2\u4fdd\u7559\u539f\u94fe\u63a5\u3002",
  "You have a conversation in progress. Updating will cancel it and you'll need to manually restart it.": "\u60a8\u5f53\u524d\u6709\u6b63\u5728\u8fdb\u884c\u7684\u5bf9\u8bdd\u3002\u66f4\u65b0\u5c06\u4f1a\u53d6\u6d88\u8be5\u5bf9\u8bdd\uff0c\u66f4\u65b0\u540e\u9700\u8981\u60a8\u624b\u52a8\u91cd\u65b0\u542f\u52a8\u3002",
  "You have a conversation in progress. Updating will interrupt it, and it will automatically resume once the update completes.": "\u60a8\u5f53\u524d\u6709\u6b63\u5728\u8fdb\u884c\u7684\u5bf9\u8bdd\u3002\u66f4\u65b0\u5c06\u6682\u65f6\u4e2d\u65ad\u8be5\u5bf9\u8bdd\uff0c\u5e76\u5728\u66f4\u65b0\u5b8c\u6210\u540e\u81ea\u52a8\u6062\u590d\u3002",
  "You have exhausted your capacity on this model.": "\u60a8\u5728\u6b64\u6a21\u578b\u4e0a\u7684\u53ef\u7528\u989d\u5ea6\u5df2\u8017\u5c3d\u3002",
  "You have exhausted your quota on this model.": "\u60a8\u5728\u6b64\u6a21\u578b\u4e0a\u7684\u914d\u989d\u5df2\u7528\u5c3d\u3002",
  "You have used all of your 5-hour limit, it will fully refresh in": "5 \u5c0f\u65f6\u914d\u989d\u5df2\u5168\u90e8\u7528\u5c3d\uff0c\u5c06\u5728",
  "You have used all of your daily limit, it will fully refresh in": "\u6bcf\u65e5\u914d\u989d\u5df2\u5168\u90e8\u7528\u5c3d\uff0c\u5c06\u5728",
  "You have used all of your weekly limit, it will fully refresh in": "\u6bcf\u5468\u914d\u989d\u5df2\u5168\u90e8\u7528\u5c3d\uff0c\u5c06\u5728",
  "You have used some of your 5-hour limit, it will fully refresh in": "\u5df2\u4f7f\u7528\u90e8\u5206 5 \u5c0f\u65f6\u914d\u989d\uff0c\u5c06\u5728",
  "You have used some of your daily limit, it will fully refresh in": "\u5df2\u4f7f\u7528\u90e8\u5206\u6bcf\u65e5\u914d\u989d\uff0c\u5c06\u5728",
  "You have used some of your weekly limit, it will fully refresh in": "\u5df2\u4f7f\u7528\u90e8\u5206\u6bcf\u5468\u914d\u989d\uff0c\u5c06\u5728",
  "You said": "\u60a8\u8bf4",
  "You should not enter any sensitive information on this site (for example, passwords or credit cards), because it could be stolen by attackers.": "\u5207\u52ff\u5728\u6b64\u7f51\u7ad9\u8f93\u5165\u4efb\u4f55\u654f\u611f\u4fe1\u606f\uff08\u5982\u5bc6\u7801\u6216\u4fe1\u7528\u5361\u53f7\uff09\uff0c\u5426\u5219\u53ef\u80fd\u906d\u653b\u51fb\u8005\u7a83\u53d6\u3002",
  "You're all caught up": "\u5df2\u5168\u90e8\u5904\u7406\u5b8c\u6bd5",
  "You're viewing a blank page": "\u5f53\u524d\u4e3a\u7a7a\u767d\u9875\u9762",
  "You're viewing a local or shared file": "\u60a8\u6b63\u5728\u67e5\u770b\u672c\u5730\u6216\u5171\u4eab\u6587\u4ef6",
  "You've reached the maximum number of turns for this battle. End battle mode to continue.": "\u5df2\u8fbe\u5230\u6b64\u5bf9\u6bd4\u6d4b\u8bd5\u7684\u6700\u5927\u8f6e\u6570\uff0c\u8bf7\u7ed3\u675f\u5bf9\u6bd4\u6a21\u5f0f\u4ee5\u7ee7\u7eed\u3002",
  "Your AI credits balance is too low to continue.": "\u60a8\u7684 AI \u70b9\u6570\u4f59\u989d\u4e0d\u8db3\uff0c\u65e0\u6cd5\u7ee7\u7eed\u3002",
  "Your Antigravity use will be associated with provided project.": "\u60a8\u5bf9 Antigravity \u7684\u4f7f\u7528\u5c06\u5173\u8054\u5230\u6240\u63d0\u4f9b\u7684\u9879\u76ee\u3002",
  "Your Antigravity use will be associated with provided project. Make sure you trust the project ID before proceeding. Account activity and data may be logged by your organization.": "\u60a8\u5bf9 Antigravity \u7684\u4f7f\u7528\u5c06\u5173\u8054\u5230\u6240\u63d0\u4f9b\u7684\u9879\u76ee\u3002\u7ee7\u7eed\u524d\u8bf7\u786e\u4fdd\u60a8\u4fe1\u4efb\u6b64\u9879\u76ee ID\u3002\u60a8\u7684\u7ec4\u7ec7\u53ef\u80fd\u4f1a\u8bb0\u5f55\u8d26\u6237\u6d3b\u52a8\u4e0e\u76f8\u5173\u6570\u636e\u3002",
  "Your Dynatrace environment URL": "\u60a8\u7684 Dynatrace \u73af\u5883 URL",
  "Your Plan: Free": "\u5f53\u524d\u5957\u9910\uff1a\u514d\u8d39\u7248",
  "Your Plan: Free Tier": "\u8ba2\u9605\u8ba1\u5212\uff1a\u514d\u8d39\u7248",
  "Your Plan: Google AI Pro": "\u5f53\u524d\u5957\u9910\uff1aGoogle AI Pro",
  "Your Plan: Google AI Ultra": "\u5f53\u524d\u5957\u9910\uff1aGoogle AI Ultra",
  "Your Remote setting": "\u60a8\u7684\u8fdc\u7a0b\u73af\u5883\u8bbe\u7f6e",
  "Your This Computer setting": "\u60a8\u7684\u672c\u673a\u7535\u8111\u8bbe\u7f6e",
  "Your administrator has disabled MCP servers for this workspace.": "\u60a8\u7684\u7ba1\u7406\u5458\u5df2\u7981\u7528\u6b64\u5de5\u4f5c\u533a\u7684 MCP \u670d\u52a1\u3002",
  "Your agent's ability to execute commands is also controlled by enterprise security policies.": "\u667a\u80fd\u4f53\u6267\u884c\u547d\u4ee4\u7684\u80fd\u529b\u540c\u65f6\u53d7\u4f01\u4e1a\u5b89\u5168\u7b56\u7565\u7ba1\u63a7\u3002",
  "Your agent\u2019s ability to execute commands is also controlled by enterprise security policies.": "\u667a\u80fd\u4f53\u6267\u884c\u547d\u4ee4\u7684\u80fd\u529b\u540c\u65f6\u53d7\u4f01\u4e1a\u5b89\u5168\u7b56\u7565\u7ba1\u63a7\u3002",
  "Your changes were not saved. Please try again.": "\u60a8\u7684\u66f4\u6539\u672a\u80fd\u4fdd\u5b58\uff0c\u8bf7\u91cd\u8bd5\u3002",
  "Your connection is not private": "\u60a8\u7684\u8fde\u63a5\u4e0d\u662f\u79c1\u5bc6\u8fde\u63a5",
  "Your connection to this site is not fully secure": "\u60a8\u4e0e\u6b64\u7f51\u7ad9\u7684\u8fde\u63a5\u5e76\u975e\u5b8c\u5168\u5b89\u5168",
  "Your connection to this site is not secure": "\u60a8\u4e0e\u6b64\u7f51\u7ad9\u7684\u8fde\u63a5\u4e0d\u5b89\u5168",
  "Your information (for example, passwords or credit card numbers) is private when it is sent to this site.": "\u60a8\u53d1\u9001\u5230\u6b64\u7ad9\u70b9\u7684\u6570\u636e\uff08\u5982\u5bc6\u7801\u6216\u4fe1\u7528\u5361\u53f7\uff09\u5df2\u53d7\u52a0\u5bc6\u4fdd\u62a4\u3002",
  "Your organization has run out of Antigravity funds. Prompt generation is paused until your administrator adds funds.": "\u60a8\u6240\u5c5e\u7ec4\u7ec7\u7684 Antigravity \u989d\u5ea6\u5df2\u8017\u5c3d\u3002\u63d0\u793a\u8bcd\u751f\u6210\u5df2\u6682\u505c\uff0c\u8bf7\u8054\u7cfb\u7ba1\u7406\u5458\u5145\u503c\u6062\u590d\u3002",
  "Your plan": "\u60a8\u7684\u8ba2\u9605\u65b9\u6848",
  "Your plan:": "\u60a8\u7684\u5957\u9910\uff1a",
  "Your quota for this model has been reached.": "\u60a8\u5728\u6b64\u6a21\u578b\u4e0a\u7684\u914d\u989d\u5df2\u8fbe\u4e0a\u9650\u3002",
  "Your quota for this model is running low.": "\u6b64\u6a21\u578b\u7684\u53ef\u7528\u914d\u989d\u5373\u5c06\u8017\u5c3d\u3002",
  "Your session has expired. Please log back in to continue.": "\u60a8\u7684\u767b\u5f55\u4f1a\u8bdd\u5df2\u8fc7\u671f\uff0c\u8bf7\u91cd\u65b0\u767b\u5f55\u540e\u7ee7\u7eed\u3002",
  "Your sign-in needs an update.": "\u60a8\u7684\u767b\u5f55\u4fe1\u606f\u9700\u8981\u66f4\u65b0\u3002",
  "Your sign-in needs an update. Sign in again to use Voice.": "\u60a8\u7684\u767b\u5f55\u72b6\u6001\u9700\u8981\u66f4\u65b0\uff0c\u8bf7\u91cd\u65b0\u767b\u5f55\u4ee5\u4f7f\u7528\u8bed\u97f3\u529f\u80fd\u3002",
  "Zip attachment": "ZIP \u538b\u7f29\u5305\u9644\u4ef6",
  "Zip file size exceeds 20MB limit": "ZIP \u6587\u4ef6\u5927\u5c0f\u8d85\u8fc7 20 MB \u4e0a\u9650",
  "Zipping": "\u6b63\u5728\u538b\u7f29",
  "Zoom": "\u7f29\u653e",
  "Zoom Factor": "\u7f29\u653e\u6bd4\u4f8b",
  "Zoom In": "\u653e\u5927",
  "Zoom Level": "\u7f29\u653e\u7ea7\u522b",
  "Zoom Out": "\u7f29\u5c0f",
  "Zoom in": "\u653e\u5927",
  "Zoom in (+)": "\u653e\u5927 (+)",
  "Zoom out": "\u7f29\u5c0f",
  "Zoom out (-)": "\u7f29\u5c0f (-)",
  "[Dev Mode] View full search results": "[\u5f00\u53d1\u6a21\u5f0f] \u67e5\u770b\u5b8c\u6574\u641c\u7d22\u7ed3\u679c",
  "agents running": "\u4e2a\u667a\u80fd\u4f53\u6b63\u5728\u8fd0\u884c",
  "allowed and denied URLs for browser actuation": "\u5141\u8bb8\u548c\u7981\u6b62\u6d4f\u89c8\u5668\u6267\u884c\u81ea\u52a8\u5316\u64cd\u4f5c\u7684 URL \u5730\u5740",
  "allowed and denied URLs for browser actuation.": "\u5141\u8bb8\u548c\u7981\u6b62\u6d4f\u89c8\u5668\u6267\u884c\u81ea\u52a8\u5316\u64cd\u4f5c\u7684 URL \u5730\u5740\u3002",
  "allowed and denied URLs for reading": "\u5141\u8bb8\u548c\u7981\u6b62\u8bfb\u53d6\u7684\u7f51\u7edc URL \u5730\u5740",
  "allowed and denied URLs for reading.": "\u5141\u8bb8\u548c\u7981\u6b62\u8bfb\u53d6\u7684\u7f51\u7edc URL \u5730\u5740\u3002",
  "allowed and denied paths for file reads and writes": "\u6587\u4ef6\u8bfb\u53d6\u548c\u5199\u5165\u7684\u5141\u8bb8\u4e0e\u62d2\u7edd\u8def\u5f84",
  "allowed and denied paths for file reads and writes.": "\u6587\u4ef6\u8bfb\u53d6\u548c\u5199\u5165\u7684\u5141\u8bb8\u4e0e\u62d2\u7edd\u8def\u5f84\u3002",
  "allowed commands outside the sandbox": "\u5141\u8bb8\u5728\u6c99\u7bb1\u5916\u90e8\u6267\u884c\u7684\u547d\u4ee4",
  "allowed commands outside the sandbox.": "\u5141\u8bb8\u5728\u6c99\u7bb1\u5916\u90e8\u6267\u884c\u7684\u547d\u4ee4\u3002",
  "another script is already running": "\u5df2\u6709\u53e6\u4e00\u4e2a\u811a\u672c\u6b63\u5728\u8fd0\u884c",
  "computer preview is not available": "\u7535\u8111\u753b\u9762\u5b9e\u65f6\u9884\u89c8\u4e0d\u53ef\u7528",
  "copy link": "\u590d\u5236\u94fe\u63a5",
  "cumulative total for the conversation up to this point": "\u622a\u6b62\u5230\u76ee\u524d\u4e3a\u6b62\u7684\u5bf9\u8bdd\u7d2f\u8ba1\u603b\u7528\u91cf",
  "does not collect any of your prompts, content, or model responses but does collect general usage patterns such as feature adoption and active user counts (\u201cproduct analytics\u201d). Telemetry data will be handled in accordance with the Google Privacy Policy.": "\u4e0d\u4f1a\u6536\u96c6\u60a8\u7684\u4efb\u4f55\u63d0\u793a\u8bcd\u3001\u4ee3\u7801\u5185\u5bb9\u6216\u6a21\u578b\u56de\u590d\uff0c\u4f46\u4f1a\u6536\u96c6\u529f\u80fd\u4f7f\u7528\u7387\u548c\u6d3b\u8dc3\u7528\u6237\u6570\u7b49\u5e38\u89c4\u4f7f\u7528\u60c5\u51b5\u7edf\u8ba1\uff08\u5373\u201c\u4ea7\u54c1\u5206\u6790\u201d\uff09\u3002\u9065\u6d4b\u6570\u636e\u5c06\u4f9d\u636e\u300aGoogle \u9690\u79c1\u6743\u653f\u7b56\u300b\u8fdb\u884c\u5904\u7406\u3002",
  "does not collect any of your prompts, content, or model responses but will still collect general usage patterns (e.g., feature adoption, active user counts).": "\u4e0d\u4f1a\u6536\u96c6\u60a8\u7684\u4efb\u4f55\u63d0\u793a\u8bcd\u3001\u5185\u5bb9\u6216\u6a21\u578b\u56de\u590d\uff0c\u4f46\u4ecd\u4f1a\u6536\u96c6\u529f\u80fd\u4f7f\u7528\u60c5\u51b5\u548c\u6d3b\u8dc3\u7528\u6237\u6570\u7b49\u5e38\u89c4\u7edf\u8ba1\u4fe1\u606f\u3002",
  "e.g. App Environment": "\u4f8b\u5982 App Environment",
  "e.g. Release helper": "\u4f8b\u5982 \u53d1\u5e03\u52a9\u624b",
  "e.g. Service API Key": "\u4f8b\u5982 Service API Key",
  "e.g. ci.yml,deploy.yml or *": "\u4f8b\u5982 ci.yml,deploy.yml \u6216 *",
  "e.g. google or *": "\u4f8b\u5982 google \u6216 *",
  "e.g. jetski or *": "\u4f8b\u5982 jetski \u6216 *",
  "e.g. main,dev or *": "\u4f8b\u5982 main,dev \u6216 *",
  "e.g. work": "\u4f8b\u5982 work",
  "e.g., /path/to/file": "\u4f8b\u5982 /path/to/file",
  "e.g., chromium/chromium/src": "\u4f8b\u5982 chromium/chromium/src",
  "e.g., curl": "\u4f8b\u5982 curl",
  "e.g., example.com": "\u4f8b\u5982 example.com",
  "e.g., main or refs/heads/main": "\u4f8b\u5982 main \u6216 refs/heads/main",
  "e.g., npm test": "\u4f8b\u5982 npm test",
  "enable credits overage": "\u5f00\u542f\u70b9\u6570\u8d85\u989d\u6263\u8d39",
  "example:\nsource ~/.jetski_shell_setup": "\u793a\u4f8b\uff1a\nsource ~/.jetski_shell_setup",
  "live preview unavailable: agy-desktop-rtc is not installed": "\u5b9e\u65f6\u753b\u9762\u9884\u89c8\u4e0d\u53ef\u7528\uff1a\u672a\u5b89\u88c5 agy-desktop-rtc \u7ec4\u4ef6",
  "macOS Permissions Ready": "macOS \u6743\u9650\u5df2\u5c31\u7eea",
  "model quota": "\u6a21\u578b\u914d\u989d",
  "needs a few details from you before it can run.": "\u8fd0\u884c\u524d\u9700\u8981\u60a8\u5148\u8865\u5145\u51e0\u9879\u4fe1\u606f\u3002",
  "on for this conversation": "\u5f53\u524d\u5bf9\u8bdd\u5df2\u5f00\u542f",
  "on this computer.": "\u5728\u6b64\u7535\u8111\u4e0a\u3002",
  "on your cloudtop server": "\u5728\u60a8\u7684 Cloudtop \u670d\u52a1\u5668\u4e0a",
  "script run aborted": "\u811a\u672c\u8fd0\u884c\u5df2\u4e2d\u6b62",
  "the browser subagent. It requires Google Chrome to be installed. The browser subagent can be invoked by typing /browser in the conversation input box.": "\u6d4f\u89c8\u5668\u5b50\u667a\u80fd\u4f53\u3002\u6b64\u529f\u80fd\u8981\u6c42\u5b89\u88c5 Google Chrome \u6d4f\u89c8\u5668\u3002\u5728\u5bf9\u8bdd\u6846\u8f93\u5165 /browser \u5373\u53ef\u8c03\u7528\u3002",
  "to any content or files that you upload, including content of minors. Don't generate content that infringes on others' rights, including content that deceives, harasses, or harms. When using Antigravity, you must comply with Google's": "\u4e3a\u60a8\u4e0a\u4f20\u7684\u4efb\u4f55\u5185\u5bb9\u6216\u6587\u4ef6\u8d1f\u8d23\uff08\u5305\u62ec\u6d89\u53ca\u672a\u6210\u5e74\u4eba\u7684\u5185\u5bb9\uff09\u3002\u8bf7\u52ff\u751f\u6210\u4fb5\u72af\u4ed6\u4eba\u6743\u76ca\u7684\u5185\u5bb9\uff08\u5305\u62ec\u6b3a\u9a97\u3001\u9a9a\u6270\u6216\u4f24\u5bb3\u4ed6\u4eba\u7684\u5185\u5bb9\uff09\u3002\u4f7f\u7528 Antigravity \u65f6\uff0c\u60a8\u5fc5\u987b\u9075\u5b88 Google \u7684",
  "to switch to the Gemini app. Your agents keep working in the background.": "\u5207\u6362\u81f3 Gemini \u5e94\u7528\uff0c\u60a8\u7684\u667a\u80fd\u4f53\u5c06\u7ee7\u7eed\u5728\u540e\u53f0\u8fd0\u884c\u3002",
  "troubleshooting guide": "\u6545\u969c\u6392\u67e5\u6307\u5357",
  "turn ended": "\u672c\u8f6e\u5bf9\u8bdd\u5df2\u7ed3\u675f",
  "unknown error": "\u672a\u77e5\u9519\u8bef",
  "user Stop after takeover": "\u7528\u6237\u63a5\u7ba1\u540e\u505c\u6b62",
  "user hand back": "\u7528\u6237\u4ea4\u56de\u63a7\u5236\u6743",
  "view full search results": "\u67e5\u770b\u5b8c\u6574\u641c\u7d22\u7ed3\u679c",
  "with this name already exists on this computer. Run it remotely, or go back and rename it.": "\u5df2\u5728\u672c\u673a\u4e0a\u5b58\u5728\u540c\u540d\u9879\u76ee\u3002\u60a8\u53ef\u4ee5\u9009\u62e9\u5728\u8fdc\u7a0b\u8fd0\u884c\uff0c\u6216\u8fd4\u56de\u5e76\u91cd\u547d\u540d\u3002",
  "work with Google developer products. You can always change your choices in Settings.": "\u642d\u914d Google \u5f00\u53d1\u8005\u4ea7\u54c1\u534f\u4f5c\u3002\u60a8\u968f\u65f6\u53ef\u4ee5\u5728\u201c\u8bbe\u7f6e\u201d\u4e2d\u4fee\u6539\u60a8\u7684\u9009\u62e9\u3002",
  "your model quota and credits": "\u60a8\u7684\u6a21\u578b\u914d\u989d\u4e0e\u70b9\u6570",
  "your model quota and credits.": "\u60a8\u7684\u6a21\u578b\u914d\u989d\u4e0e\u70b9\u6570\u3002",
  "~/.ssh/config (default)": "~/.ssh/config\uff08\u9ed8\u8ba4\uff09",
  "\u00b7 estimated": "\u00b7 \u9884\u4f30\u503c",
  "\u2014 narrow matched events by status, priority, or event details": "\u2014 \u6309\u72b6\u6001\u3001\u4f18\u5148\u7ea7\u6216\u4e8b\u4ef6\u8be6\u60c5\u8fdb\u4e00\u6b65\u7b5b\u9009\u5339\u914d\u4e8b\u4ef6",
  "\u2014 older history available": "\u2014 \u6709\u66f4\u65e9\u7684\u5386\u53f2\u8bb0\u5f55",
  "\u2019s agents are powerful and will help you get a lot done better and faster than before, but still make sure to verify the actions taken by the agent.": "\u7684\u667a\u80fd\u4f53\u975e\u5e38\u5f3a\u5927\uff0c\u80fd\u591f\u6bd4\u4ee5\u5f80\u66f4\u5feb\u3001\u66f4\u597d\u5730\u5e2e\u60a8\u5b8c\u6210\u5927\u91cf\u5de5\u4f5c\uff0c\u4f46\u4ecd\u8bf7\u52a1\u5fc5\u6838\u9a8c\u667a\u80fd\u4f53\u6267\u884c\u7684\u64cd\u4f5c\u3002",
  "\u2022 Aggregate cost across all subagents": "\u2022 \u5168\u90e8\u5b50\u667a\u80fd\u4f53\u7684\u6c47\u603b\u5f00\u9500",
  "\u2022 Includes nested subagent costs": "\u2022 \u5305\u542b\u5d4c\u5957\u5b50\u667a\u80fd\u4f53\u7684\u5f00\u9500",
  "\u26a0\ufe0f Failed to render LaTeX:": "\u26a0\ufe0f LaTeX \u516c\u5f0f\u6e32\u67d3\u5931\u8d25\uff1a",
  "\u26a0\ufe0f Failed to render Mermaid diagram:": "\u26a0\ufe0f Mermaid \u56fe\u8868\u6e32\u67d3\u5931\u8d25\uff1a",
  "\u2713 Target set": "\u2713 \u76ee\u6807\u5df2\u8bbe\u7f6e",
  "\u2713 macOS permissions granted": "\u2713 \u5df2\u6388\u4e88 macOS \u7cfb\u7edf\u6743\u9650",
  "No (tell the agent what to do instead)": "\u5426\uff08\u544a\u8bc9\u667a\u80fd\u4f53\u6539\u505a\u4ec0\u4e48\uff09",
  "(tell the agent what to do instead)": "\uff08\u544a\u8bc9\u667a\u80fd\u4f53\u6539\u505a\u4ec0\u4e48\uff09",
  "tell the agent what to do instead": "\u544a\u8bc9\u667a\u80fd\u4f53\u6539\u505a\u4ec0\u4e48",
  "in this conversation": "\u5728\u6b64\u5bf9\u8bdd\u4e2d",
  "in this project": "\u5728\u6b64\u9879\u76ee\u4e2d",
  "in this workspace": "\u5728\u6b64\u5de5\u4f5c\u533a\u4e2d",
  "Configure the browser subagent. It requires": "\u914d\u7f6e\u6d4f\u89c8\u5668\u5b50\u667a\u80fd\u4f53\u3002\u6b64\u529f\u80fd\u9700\u8981\u5b89\u88c5",
  "to be installed. The browser subagent can be invoked by typing /browser in the conversation input box.": "\u3002\u5728\u5bf9\u8bdd\u8f93\u5165\u6846\u4e2d\u8f93\u5165 /browser \u5373\u53ef\u8c03\u7528\u6d4f\u89c8\u5668\u5b50\u667a\u80fd\u4f53\u3002"
};

  // 2. Exact Phrase / Dynamic Templates
  const DYNAMIC_TEMPLATES = [
    { regex: /^Learn\s+more\s+about\s+(.+)$/i, format: (m) => `\u4e86\u89e3\u5173\u4e8e ${m[1]} \u7684\u66f4\u591a\u4fe1\u606f` },
    { regex: /^Open\s+(.+)\s+Preferences$/i, format: (m) => `\u6253\u5f00 ${m[1]} \u504f\u597d\u8bbe\u7f6e` },
    { regex: /^Open\s+(.+)\s+Settings$/i, format: (m) => `\u6253\u5f00 ${m[1]} \u8bbe\u7f6e` },
    { regex: /^Choose\s+a\s+predefined\s+(.+)\s+for\s+the\s+agent\.(.*)$/i, format: (m) => `\u4e3a\u667a\u80fd\u4f53\u9009\u62e9\u9884\u8bbe\u7684 ${m[1]}\u3002${m[2]}` },
    { regex: /^Scan\s+the\s+code\s+to\s+(.+)$/i, format: (m) => `\u626b\u63cf\u4e8c\u7ef4\u7801\u4ee5 ${m[1]}` }
  ];

  // 3. Time Unit & Month Chinese Lookup Maps
  const UNIT_MAP_CN = {
    'mo': '\u4e2a\u6708\u524d',
    'month': '\u4e2a\u6708\u524d',
    'months': '\u4e2a\u6708\u524d',
    'd': '\u5929\u524d',
    'day': '\u5929\u524d',
    'days': '\u5929\u524d',
    'm': '\u5206\u949f\u524d',
    'min': '\u5206\u949f\u524d',
    'mins': '\u5206\u949f\u524d',
    'minute': '\u5206\u949f\u524d',
    'minutes': '\u5206\u949f\u524d',
    'h': '\u5c0f\u65f6\u524d',
    'hr': '\u5c0f\u65f6\u524d',
    'hrs': '\u5c0f\u65f6\u524d',
    'hour': '\u5c0f\u65f6\u524d',
    'hours': '\u5c0f\u65f6\u524d',
    's': '\u79d2\u524d',
    'sec': '\u79d2\u524d',
    'secs': '\u79d2\u524d',
    'second': '\u79d2\u524d',
    'seconds': '\u79d2\u524d',
    'y': '\u5e74\u524d',
    'yr': '\u5e74\u524d',
    'yrs': '\u5e74\u524d',
    'year': '\u5e74\u524d',
    'years': '\u5e74\u524d'
  };

  const MONTH_MAP_CN = {
    jan: '1', january: '1',
    feb: '2', february: '2',
    mar: '3', march: '3',
    apr: '4', april: '4',
    may: '5',
    jun: '6', june: '6',
    jul: '7', july: '7',
    aug: '8', august: '8',
    sep: '9', sept: '9', september: '9',
    oct: '10', october: '10',
    nov: '11', november: '11',
    dec: '12', december: '12'
  };

  // 4. Strict Safety Bypass Elements & Ancestor Selectors
  const IGNORE_TAGS = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'CANVAS',
    'SVG', 'MATH', 'OBJECT', 'EMBED'
  ]);

  const CODE_OR_INPUT_TAGS = new Set([
    'PRE', 'CODE', 'KBD', 'SAMP', 'VAR', 'TEXTAREA'
  ]);

  const BUTTON_INPUT_TYPES = new Set([
    'button', 'submit', 'reset'
  ]);

  const SAFE_ATTRS = ['placeholder', 'title', 'aria-label'];

  const BYPASS_ANCESTOR_SELECTOR = [
    '.monaco-editor',
    '.view-lines',
    '.monaco-list-row',
    '.cm-editor',
    '.cm-content',
    '.editor-instance',
    '.monaco-tokenized-source',
    'pre',
    'code',
    'kbd',
    'samp',
    'var',
    '.code-block',
    '.hljs',
    '.syntax-highlighted',
    '.highlight',
    '.terminal',
    '.xterm',
    '.xterm-screen',
    '.xterm-viewport',
    '.terminal-wrapper',
    'textarea',
    '[contenteditable="true"]',
    '[contenteditable=""]',
    '[contenteditable]:not([contenteditable="false"])',
    '[data-testid="user-message-content"]',
    '[data-no-translate]',
    '[translate="no"]',
    'svg',
    'canvas'
  ].join(', ');

  const BYPASS_CLASS_TOKENS = new Set([
    'monaco-editor',
    'view-lines',
    'monaco-list-row',
    'monaco-tokenized-source',
    'editor-instance',
    'cm-editor',
    'cm-content',
    'code-block',
    'hljs',
    'syntax-highlighted',
    'highlight',
    'terminal',
    'xterm',
    'xterm-screen',
    'xterm-viewport',
    'terminal-wrapper'
  ]);

  // Guard bare model names from lexical translation while still translating notices/quotas about models
  const MODEL_NAME_PREFIX_RE = /^(?:Gemini|Claude|GPT(?:-OSS|-\d)?|OpenAI\s+o\d|o[134](?:-mini|-pro|-preview)?|DeepSeek|Qwen|Llama|Mistral|Codestral|Mixtral|Grok|Command\s+[AR]|Perplexity|Sonar|PaLM|Bison)\b/i;
  const MODEL_SENTENCE_HINT_RE = /(?:\b(?:models?|will|is|are|was|were|has|have|resets?|switching|switch|update|better|quota|capacity|credits?|live|app|enterprise|series|leaving|deprecated|available|unavailable)\b|[.!?]\s*$)/i;

  function isPureModelName(trimmed) {
    if (!trimmed || trimmed.length > 72) return false;
    if (!MODEL_NAME_PREFIX_RE.test(trimmed)) return false;
    if (MODEL_SENTENCE_HINT_RE.test(trimmed)) return false;
    return true;
  }

  // Per-node cache for unchanged Text nodes so periodic sweeps skip already-processed DOM nodes in O(1)
  const skippedTextCache = typeof WeakMap !== 'undefined' ? new WeakMap() : null;

  // Helper: Format English Month Day [, Year] strings such as "Nov 30" or "Nov 30, 2026"
  function formatEnglishDate(dateStr) {
    if (!dateStr) return '';
    const cleaned = dateStr.trim().replace(/\.$/, '');
    const m = cleaned.match(/^(Jan|January|Feb|February|Mar|March|Apr|April|May|Jun|June|Jul|July|Aug|August|Sep|Sept|September|Oct|October|Nov|November|Dec|December)\s+(\d{1,2})(?:,\s*(\d{4}))?$/i);
    if (!m) return cleaned;
    const month = MONTH_MAP_CN[m[1].toLowerCase()];
    if (!month) return cleaned;
    const day = parseInt(m[2], 10);
    if (m[3]) return `${m[3]}\u5e74${month}\u6708${day}\u65e5`;
    return `${month}\u6708${day}\u65e5`;
  }

  // Helper: Format quota refresh duration
  function formatQuotaDuration(durStr) {
    if (!durStr) return '';
    const res = durStr.trim().replace(/\.$/, '');
    let dm;
    if ((dm = res.match(/^(\d+)\s+days?,\s*(\d+)\s+hours?$/i))) {
      return `${dm[1]} \u5929 ${dm[2]} \u5c0f\u65f6`;
    }
    if ((dm = res.match(/^(\d+)\s+hours?,\s*(\d+)\s+minutes?$/i))) {
      return `${dm[1]} \u5c0f\u65f6 ${dm[2]} \u5206\u949f`;
    }
    if ((dm = res.match(/^(\d+)\s+days?$/i))) {
      return `${dm[1]} \u5929`;
    }
    if ((dm = res.match(/^(\d+)\s+hours?$/i))) {
      return `${dm[1]} \u5c0f\u65f6`;
    }
    if ((dm = res.match(/^(\d+)\s+minutes?$/i))) {
      return `${dm[1]} \u5206\u949f`;
    }
    if ((dm = res.match(/^(\d+)\s+seconds?$/i))) {
      return `${dm[1]} \u79d2`;
    }
    return formatCompactDuration(res) || res;
  }

  // Helper: Format compact/compound durations such as "1m 20s", "2d 5h 10m", "12s"
  function formatCompactDuration(durStr) {
    if (!durStr) return '';
    const s = durStr.trim();
    if (!/^\d+(?:\.\d+)?\s*(?:ms|[smhd]|days?|hours?|hrs?|minutes?|mins?|seconds?|secs?)(?:\s+\d+(?:\.\d+)?\s*(?:ms|[smhd]|days?|hours?|hrs?|minutes?|mins?|seconds?|secs?))*$/i.test(s)) {
      return '';
    }
    return s
      .replace(/(\d+(?:\.\d+)?)\s*days?\b/gi, '$1\u5929')
      .replace(/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?)\b/gi, '$1\u5c0f\u65f6')
      .replace(/(\d+(?:\.\d+)?)\s*(?:minutes?|mins?)\b/gi, '$1\u5206\u949f')
      .replace(/(\d+(?:\.\d+)?)\s*(?:seconds?|secs?)\b/gi, '$1\u79d2')
      .replace(/(\d+(?:\.\d+)?)\s*ms\b/gi, '$1\u6beb\u79d2')
      .replace(/(\d+(?:\.\d+)?)\s*d\b/gi, '$1\u5929')
      .replace(/(\d+(?:\.\d+)?)\s*h\b/gi, '$1\u5c0f\u65f6')
      .replace(/(\d+(?:\.\d+)?)\s*m\b/gi, '$1\u5206\u949f')
      .replace(/(\d+(?:\.\d+)?)\s*s\b/gi, '$1\u79d2');
  }

  // Helper: Normalize non-breaking spaces
  function normalize(str) {
    if (!str) return '';
    return str.replace(/\u00a0/g, ' ');
  }

  // Helper: Normalize smart punctuation (Unicode ellipsis / curly quotes) for dictionary & regex fallback
  function normalizePunctuation(str) {
    if (!str) return '';
    return str
      .replace(/\u2026/g, '...')
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201c\u201d]/g, '"');
  }

  // Helper: Format timer unit (ms vs s)
  function formatTimerUnit(unit) {
    if (!unit) return '\u79d2';
    return unit.toLowerCase().startsWith('ms') ? '\u6beb\u79d2' : '\u79d2';
  }

  // 5. Dynamic Pattern Matcher Pipeline
  function matchDynamicPatterns(trimmed) {
    let m;

    // Live Thinking Timer State (supports ASCII "..." and Unicode "\u2026")
    if ((m = trimmed.match(/^(?:Thinking|Thought)\s+for\s+(\d+(?:\.\d+)?)\s*(s|seconds?|ms)?$/i))) {
      return `\u601d\u8003\u4e2d (${m[1]}${formatTimerUnit(m[2])})`;
    }
    if ((m = trimmed.match(/^(?:Thinking|Thought)\s+for\s+(.+)$/i))) {
      const dur = formatCompactDuration(m[1]);
      if (dur) return `\u601d\u8003\u4e2d (${dur})`;
    }
    if ((m = trimmed.match(/^Thinking(?:\.\.\.|\u2026)?\s*\(?(\d+(?:\.\d+)?)\s*(s|seconds?|ms)?\)?(?:\.\.\.|\u2026)?$/i)) && m[1]) {
      if (trimmed.includes('\u2026') || /\)\.\.\.$/.test(trimmed)) {
        return `\u601d\u8003\u4e2d (${m[1]}${formatTimerUnit(m[2])})\u2026`;
      }
      if (/^Thinking\.\.\./i.test(trimmed)) {
        return `\u601d\u8003\u4e2d... (${m[1]}${formatTimerUnit(m[2])})`;
      }
      return `\u601d\u8003\u4e2d (${m[1]}${formatTimerUnit(m[2])})`;
    }
    if ((m = trimmed.match(/^(?:Thinking|Thought)\s*\((\d+(?:\.\d+)?)\s*(s|seconds?|ms)?\)$/i)) ||
        (m = trimmed.match(/^(?:Thinking|Thought)\s+(\d+(?:\.\d+)?)\s*(s|seconds?|ms)$/i))) {
      return `\u601d\u8003\u4e2d (${m[1]}${formatTimerUnit(m[2])})`;
    }
    if ((m = trimmed.match(/^Still\s+thinking,\s*(\d+)\s*seconds?$/i))) {
      return `\u4ecd\u5728\u601d\u8003\u4e2d\uff0c\u5df2\u8017\u65f6 ${m[1]} \u79d2`;
    }
    if (/^Using\s+browser\s*(?:\u00b7|\u2022)\s*Thinking(?:\.\.\.|\u2026)$/i.test(trimmed)) {
      return '\u6b63\u5728\u4f7f\u7528\u6d4f\u89c8\u5668 \u00b7 \u601d\u8003\u4e2d\u2026';
    }
    if ((m = trimmed.match(/^Using\s+browser\s*(?:\u00b7|\u2022)\s*Thinking\s*\((\d+(?:\.\d+)?)\s*(s|ms)?\)(?:\.\.\.|\u2026)?$/i))) {
      return `\u6b63\u5728\u4f7f\u7528\u6d4f\u89c8\u5668 \u00b7 \u601d\u8003\u4e2d (${m[1]}${formatTimerUnit(m[2])})\u2026`;
    }
    if ((m = trimmed.match(/^Using\s+browser\s*\((\d+(?:\.\d+)?)\s*(s|ms)?\)$/i))) {
      return `\u6b63\u5728\u4f7f\u7528\u6d4f\u89c8\u5668 (${m[1]}${formatTimerUnit(m[2])})`;
    }

    // Live Working Timer State
    if ((m = trimmed.match(/^(?:Working|Worked)\s+for\s+(\d+(?:\.\d+)?)\s*(s|seconds?|ms)?$/i))) {
      return `\u5904\u7406\u4e2d (${m[1]}${formatTimerUnit(m[2])})`;
    }
    if ((m = trimmed.match(/^(?:Working|Worked)\s+for\s+(.+)$/i))) {
      const dur = formatCompactDuration(m[1]);
      if (dur) return `\u5904\u7406\u8017\u65f6 ${dur}`;
    }
    if ((m = trimmed.match(/^Working(?:\.\.\.|\u2026)?\s*\(?(\d+(?:\.\d+)?)\s*(s|seconds?|ms)?\)?$/i))) {
      return `\u5904\u7406\u4e2d... (${m[1]}${formatTimerUnit(m[2])})`;
    }
    if ((m = trimmed.match(/^(?:Working|Worked)\s*\((\d+(?:\.\d+)?)\s*(s|seconds?|ms)?\)$/i)) ||
        (m = trimmed.match(/^(?:Working|Worked)\s+(\d+(?:\.\d+)?)\s*(s|seconds?|ms)$/i))) {
      return `\u5904\u7406\u4e2d (${m[1]}${formatTimerUnit(m[2])})`;
    }
    if ((m = trimmed.match(/^(.+?)\s*\u00b7\s*(\d+(?:\.\d+)?(?:ms|[smhd])(?:\s+\d+(?:\.\d+)?[smhd])*)$/i))) {
      const leftRaw = m[1].trim();
      const rightCn = formatCompactDuration(m[2]);
      if (rightCn) {
        const leftCn = dictionary[leftRaw] || matchDynamicPatterns(leftRaw) || leftRaw;
        return `${leftCn} \u00b7 ${rightCn}`;
      }
    }
    if ((m = trimmed.match(/^Running\s+for\s+(.+)$/i))) {
      const dur = formatCompactDuration(m[1]);
      if (dur) return `\u5df2\u8fd0\u884c ${dur}`;
    }

    // Completion & Execution Duration Timers
    if ((m = trimmed.match(/^(Completed|Finished|Done)\s+in\s+(\d+(?:\.\d+)?)\s*(s|seconds?|ms)?$/i))) {
      return `\u5df2\u5b8c\u6210 (\u8017\u65f6 ${m[2]}${formatTimerUnit(m[3])})`;
    }
    if ((m = trimmed.match(/^Timed\s+(\d+(?:\.\d+)?)\s*(s|seconds?|ms)?$/i))) {
      return `\u5df2\u8ba1\u65f6 ${m[1]}${formatTimerUnit(m[2])}`;
    }
    if ((m = trimmed.match(/^Elapsed\s+time:\s*(\d+(?:\.\d+)?)\s*(s|seconds?|ms)?$/i))) {
      return `\u8017\u65f6: ${m[1]}${formatTimerUnit(m[2])}`;
    }
    if ((m = trimmed.match(/^Total\s+duration:\s*(\d+(?:\.\d+)?)\s*(s|seconds?|ms)?$/i))) {
      return `\u603b\u8017\u65f6: ${m[1]}${formatTimerUnit(m[2])}`;
    }
    if ((m = trimmed.match(/^Execution\s+time:\s*(\d+(?:\.\d+)?)\s*(s|seconds?|ms)?$/i))) {
      return `\u6267\u884c\u8017\u65f6: ${m[1]}${formatTimerUnit(m[2])}`;
    }

    // Server-Delivered Model Deprecation, Recommendation & Upgrade Notices
    if ((m = trimmed.match(/^Use\s+(.+?)\s+for\s+better\s+quality\s+with\s+lower\s+quota\s+usage\.\s*Leaving\s+on\s+(.+?)\.?$/i))) {
      return `\u5efa\u8bae\u6539\u7528 ${m[1]}\uff0c\u6548\u679c\u66f4\u4f73\u4e14\u914d\u989d\u6d88\u8017\u66f4\u4f4e\u3002\u5f53\u524d\u6a21\u578b\u5c06\u4e8e ${formatEnglishDate(m[2])} \u4e0b\u7ebf\u3002`;
    }
    if ((m = trimmed.match(/^Use\s+(.+?)\s+for\s+better\s+quality\s+with\s+lower\s+quota\s+usage\.?$/i))) {
      return `\u5efa\u8bae\u6539\u7528 ${m[1]}\uff0c\u6548\u679c\u66f4\u4f73\u4e14\u914d\u989d\u6d88\u8017\u66f4\u4f4e\u3002`;
    }
    if ((m = trimmed.match(/^Use\s+(.+?)\s+for\s+(.+?)\.\s*Leaving\s+on\s+(.+?)\.?$/i))) {
      return `\u5efa\u8bae\u4f7f\u7528 ${m[1]}\uff08${m[2]}\uff09\u3002\u5f53\u524d\u6a21\u578b\u5c06\u4e8e ${formatEnglishDate(m[3])} \u4e0b\u7ebf\u3002`;
    }
    if ((m = trimmed.match(/^Use\s+(.+?)\s+instead\.\s*Leaving\s+on\s+(.+?)\.?$/i))) {
      return `\u8bf7\u6539\u7528 ${m[1]}\u3002\u5f53\u524d\u6a21\u578b\u5c06\u4e8e ${formatEnglishDate(m[2])} \u4e0b\u7ebf\u3002`;
    }
    if ((m = trimmed.match(/^Update\s+and\s+switch\s+to\s+(.+?)\s+for\s+even\s+better\s+performance\s+and\s+efficiency!?$/i))) {
      return `\u8bf7\u66f4\u65b0\u5e76\u5207\u6362\u81f3 ${m[1]}\uff0c\u4ee5\u83b7\u5f97\u66f4\u9ad8\u7684\u6027\u80fd\u4e0e\u6548\u7387\uff01`;
    }
    if ((m = trimmed.match(/^(.+?)\s+(?:is\s+)?leaving\s+on\s+(.+?)\.?$/i))) {
      return `${m[1]} \u5c06\u4e8e ${formatEnglishDate(m[2])} \u4e0b\u7ebf\u3002`;
    }
    if ((m = trimmed.match(/^Leaving\s+on\s+(.+?)\.?$/i))) {
      return `\u5c06\u4e8e ${formatEnglishDate(m[1])} \u4e0b\u7ebf`;
    }
    if (/^Leaving\s+soon\.?$/i.test(trimmed)) {
      return '\u5373\u5c06\u4e0b\u7ebf';
    }
    if ((m = trimmed.match(/^Deprecated\s+on\s+(.+?)\.?$/i))) {
      return `\u5df2\u4e8e ${formatEnglishDate(m[1])} \u5f03\u7528`;
    }
    if ((m = trimmed.match(/^Available\s+until\s+(.+?)\.?$/i))) {
      return `\u6709\u6548\u671f\u81f3 ${formatEnglishDate(m[1])}`;
    }
    if ((m = trimmed.match(/^Requires\s+(?:a\s+)?paid\s+(.+?)(?:\s+plan|\s+subscription)?\.?$/i))) {
      return `\u9700\u8981\u4ed8\u8d39\u8ba2\u9605 ${m[1]} \u5957\u9910`;
    }
    if ((m = trimmed.match(/^Available\s+on\s+paid\s+(.+?)(?:\s+plans?)?\.?$/i))) {
      return `\u4ec5\u9650\u4ed8\u8d39 ${m[1]} \u5957\u9910\u53ef\u7528`;
    }
    if ((m = trimmed.match(/^Upgrade\s+to\s+(.+?)\s+to\s+unlock\s+(.+?)\.?$/i))) {
      return `\u5347\u7ea7\u81f3 ${m[1]} \u5373\u53ef\u89e3\u9501 ${m[2]}\u3002`;
    }
    if ((m = trimmed.match(/^Upgrade\s+to\s+(.+?)\s+for\s+access\.?$/i))) {
      return `\u5347\u7ea7\u81f3 ${m[1]} \u5373\u53ef\u4f7f\u7528`;
    }
    if ((m = trimmed.match(/^For\s+speed\s+and\s+efficiency\s+in\s+(.+?)(\.)?$/i))) {
      const taskKey = m[1].trim();
      const taskMap = {
        'execution tasks': '\u6267\u884c\u4efb\u52a1',
        'fast tasks': '\u5feb\u901f\u4efb\u52a1',
        'everyday tasks': '\u65e5\u5e38\u4efb\u52a1',
        'coding tasks': '\u7f16\u7801\u4efb\u52a1',
        'simple tasks': '\u7b80\u5355\u4efb\u52a1',
        'complex tasks': '\u590d\u6742\u4efb\u52a1',
        'orchestration': '\u7f16\u6392\u4efb\u52a1'
      };
      const localizedTask = dictionary[taskKey] || taskMap[taskKey.toLowerCase()] || taskKey;
      return `\u5728${localizedTask}\u4e2d\u517c\u987e\u901f\u5ea6\u4e0e\u6548\u7387${m[2] ? '\u3002' : ''}`;
    }
    if ((m = trimmed.match(/^Ideal\s+for\s+(.+?)(\.)?$/i))) {
      const targetKey = m[1].trim();
      const localizedTarget = dictionary[targetKey] || targetKey;
      return `\u9002\u7528\u4e8e ${localizedTarget}${m[2] ? '\u3002' : ''}`;
    }
    if ((m = trimmed.match(/^Recommended\s+for\s+(.+?)(\.)?$/i))) {
      const targetKey = m[1].trim();
      const localizedTarget = dictionary[targetKey] || targetKey;
      return `\u63a8\u8350\u7528\u4e8e ${localizedTarget}${m[2] ? '\u3002' : ''}`;
    }
    if ((m = trimmed.match(/^(.{2,80}?)\s+\(experimental\)$/i))) {
      const label = m[1].trim();
      const localizedLabel = dictionary[label] || label;
      return `${localizedLabel}\uff08\u5b9e\u9a8c\u6027\uff09`;
    }
    if ((m = trimmed.match(/^This deletes (\d+) call recordings? \((.+?)\) from your machine\.\s*You can't undo this\.?$/i))) {
      return `\u6b64\u64cd\u4f5c\u5c06\u4ece\u60a8\u7684\u8bbe\u5907\u4e2d\u5220\u9664 ${m[1]} \u6761\u901a\u8bdd\u5f55\u97f3\uff08${m[2]}\uff09\u3002\u6b64\u64cd\u4f5c\u65e0\u6cd5\u64a4\u9500\u3002`;
    }
    if ((m = trimmed.match(/^Deleted (\d+) recordings? \((.+?)\)$/i))) {
      return `\u5df2\u5220\u9664 ${m[1]} \u6761\u5f55\u97f3\uff08${m[2]}\uff09`;
    }
    if ((m = trimmed.match(/^(\d+) calls? \u00b7 (.+)$/i))) {
      return `${m[1]} \u6b21\u901a\u8bdd \u00b7 ${m[2]}`;
    }
    if ((m = trimmed.match(/^Commit (\d+) file changes? to$/i))) {
      return `\u5c06 ${m[1]} \u4e2a\u6587\u4ef6\u66f4\u6539\u63d0\u4ea4\u81f3`;
    }
    if ((m = trimmed.match(/^(\d+)\+\s+matches?$/i))) {
      return `${m[1]}+ \u4e2a\u5339\u914d\u9879`;
    }
    if ((m = trimmed.match(/^(\d+)\s+MCP servers? failed to start$/i))) {
      return `${m[1]} \u4e2a MCP \u670d\u52a1\u5668\u542f\u52a8\u5931\u8d25`;
    }
    if ((m = trimmed.match(/^(\d+)\s+Match(?:es)?$/i))) {
      return `${m[1]} \u4e2a\u5339\u914d\u9879`;
    }
    if ((m = trimmed.match(/^No (messages matching|settings match|sites match)\s+[\u201c"](.+?)[\u201d"]$/i))) {
      const nounMap = {
        'messages matching': '\u6d88\u606f',
        'settings match': '\u8bbe\u7f6e',
        'sites match': '\u7f51\u7ad9'
      };
      const noun = nounMap[m[1].toLowerCase()] || '\u7ed3\u679c';
      return `\u6ca1\u6709\u5339\u914d\u201c${m[2]}\u201d\u7684${noun}`;
    }
    if (/^Your\s+plan:$/i.test(trimmed)) {
      return '\u60a8\u7684\u5957\u9910\uff1a';
    }

    // Relative Times
    if (/^just\s+now$/i.test(trimmed)) return '\u521a\u521a';
    if (/^a\s+few\s+seconds\s+ago$/i.test(trimmed)) return '\u51e0\u79d2\u524d';
    if (/^a\s+minute\s+ago$/i.test(trimmed)) return '1\u5206\u949f\u524d';
    if (/^an\s+hour\s+ago$/i.test(trimmed)) return '1\u5c0f\u65f6\u524d';
    if (/^a\s+day\s+ago$/i.test(trimmed)) return '1\u5929\u524d';
    if (/^today$/i.test(trimmed)) return '\u4eca\u5929';
    if (/^yesterday$/i.test(trimmed)) return '\u6628\u5929';
    if (/^tomorrow$/i.test(trimmed)) return '\u660e\u5929';

    if (trimmed.startsWith('Today ')) return trimmed.replace('Today ', '\u4eca\u5929 ');
    if (trimmed.startsWith('Yesterday ')) return trimmed.replace('Yesterday ', '\u6628\u5929 ');
    if (trimmed.startsWith('Tomorrow ')) return trimmed.replace('Tomorrow ', '\u660e\u5929 ');

    // Antigravity 2.36.0 Quota Countdown ("2d 5h 10m left", "5h 10m left", "30s left", "5h limit")
    if ((m = trimmed.match(/^(\d+d\s+\d+h\s+\d+m|\d+h\s+\d+m|\d+(?:mo|[dhms]))\s+left$/i))) {
      const durCn = formatCompactDuration(m[1]);
      if (durCn) return `\u5269\u4f59 ${durCn}`;
    }
    if ((m = trimmed.match(/^(\d+[smhd])\s+limit$/i))) {
      const durCn = formatCompactDuration(m[1]);
      if (durCn) return `${durCn}\u9650\u989d`;
    }

    // Compact Relative Timestamps: 10d, 5m, 1mo, 2h, 30s, 1y (with optional 'ago')
    if ((m = trimmed.match(/^(\d+)\s*(mo|[dmhsy])(?:\s+ago)?$/i))) {
      const unit = m[2].toLowerCase();
      const cn = UNIT_MAP_CN[unit];
      if (cn) return `${m[1]}${cn}`;
    }

    // Verbose Relative Timestamps: 5 minutes ago, 2 days ago, 1 month ago
    if ((m = trimmed.match(/^(\d+)\s*(months?|days?|hours?|hrs?|minutes?|mins?|seconds?|secs?|years?|yrs?)\s+ago$/i))) {
      const unit = m[2].toLowerCase();
      const cn = UNIT_MAP_CN[unit];
      if (cn) return `${m[1]}${cn}`;
    }

    // Dynamic Pane Badges & Workspace Counters
    if ((m = trimmed.match(/^(Subagents|Files Changed|Artifacts|Uploads|Background Tasks|MCP Servers|Skills|Terminals)\s+(\d+)$/i))) {
      const typeMap = {
        'subagents': '\u5b50\u667a\u80fd\u4f53',
        'files changed': '\u5df2\u4fee\u6539\u6587\u4ef6',
        'artifacts': '\u4ea7\u7269',
        'uploads': '\u5df2\u4e0a\u4f20\u6587\u4ef6',
        'background tasks': '\u540e\u53f0\u4efb\u52a1',
        'mcp servers': 'MCP \u670d\u52a1',
        'skills': '\u6280\u80fd',
        'terminals': '\u7ec8\u7aef'
      };
      const label = typeMap[m[1].toLowerCase()] || m[1];
      return `${label} ${m[2]}`;
    }

    // File change counters
    if ((m = trimmed.match(/^(\d+)\s+Files?\s+With\s+Changes$/))) return `${m[1]} \u4e2a\u6587\u4ef6\u6709\u66f4\u6539`;
    if ((m = trimmed.match(/^(\d+)\s+files?\s+changed$/i))) return `${m[1]} \u4e2a\u6587\u4ef6\u5df2\u4fee\u6539`;
    if ((m = trimmed.match(/^(\d+)\s+files?\s+modified$/i))) return `${m[1]} \u4e2a\u6587\u4ef6\u5df2\u4fee\u6539`;
    if ((m = trimmed.match(/^(\d+)\s+files?\s+added$/i))) return `${m[1]} \u4e2a\u6587\u4ef6\u5df2\u6dfb\u52a0`;
    if ((m = trimmed.match(/^(\d+)\s+files?\s+deleted$/i))) return `${m[1]} \u4e2a\u6587\u4ef6\u5df2\u5220\u9664`;
    if ((m = trimmed.match(/^(\d+)\s+files?$/i))) return `${m[1]} \u4e2a\u6587\u4ef6`;

    // Antigravity 2.36.0 Counters, Steps, Queues, Previews & Side Questions
    if ((m = trimmed.match(/^(\d+)\s+Side\s+Questions?$/i))) return `${m[1]} \u6761\u652f\u7ebf\u63d0\u95ee`;
    if ((m = trimmed.match(/^Plan,\s*(\d+)\s+of\s+(\d+)\s+steps?\s+done$/i))) return `\u8ba1\u5212\uff1a\u5df2\u5b8c\u6210 ${m[1]}/${m[2]} \u6b65`;
    if ((m = trimmed.match(/^(\d+)\s+of\s+(\d+)\s+steps?\s+done$/i))) return `\u5df2\u5b8c\u6210 ${m[1]}/${m[2]} \u6b65`;
    if ((m = trimmed.match(/^(\d+)\s*\/\s*(\d+)\s+steps?$/i))) return `${m[1]}/${m[2]} \u6b65`;
    if ((m = trimmed.match(/^Turn\s+(\d+)\s+of\s+(\d+)$/i))) return `\u7b2c ${m[1]}/${m[2]} \u8f6e`;
    if ((m = trimmed.match(/^Step\s+(\d+)\s+of\s+(\d+)$/i))) return `\u7b2c ${m[1]}/${m[2]} \u6b65`;
    if ((m = trimmed.match(/^Question\s+(\d+)\s+of\s+(\d+)$/i))) return `\u95ee\u9898 ${m[1]}/${m[2]}`;
    if ((m = trimmed.match(/^Go\s+to\s+turn\s+(\d+)\s+of\s+(\d+)$/i))) return `\u8df3\u8f6c\u5230\u7b2c ${m[1]}/${m[2]} \u8f6e`;
    if ((m = trimmed.match(/^Go\s+to\s+page\s+(\d+)$/i))) return `\u8df3\u8f6c\u5230\u7b2c ${m[1]} \u9875`;
    if ((m = trimmed.match(/^Go\s+to\s+slide\s+(\d+)$/i))) return `\u8df3\u8f6c\u5230\u7b2c ${m[1]} \u5f20\u5e7b\u706f\u7247`;
    if ((m = trimmed.match(/^Open\s+(video|image)\s+preview\s+(\d+)\s+of\s+(\d+)$/i))) {
      const kind = m[1].toLowerCase() === 'video' ? '\u89c6\u9891' : '\u56fe\u7247';
      return `\u6253\u5f00\u7b2c ${m[2]}/${m[3]} \u4e2a${kind}\u9884\u89c8`;
    }
    if ((m = trimmed.match(/^Open\s+image\s+(\d+)\s+of\s+(\d+)$/i))) {
      return `\u6253\u5f00\u7b2c ${m[1]}/${m[2]} \u5f20\u56fe\u7247`;
    }
    if ((m = trimmed.match(/^(Starting|Started)\s+(\d+)\s+subagents?$/i))) {
      return `${m[1].toLowerCase() === 'starting' ? '\u6b63\u5728\u542f\u52a8' : '\u5df2\u542f\u52a8'} ${m[2]} \u4e2a\u5b50\u667a\u80fd\u4f53`;
    }
    if ((m = trimmed.match(/^(\d+)\s+tasks?\s+running$/i))) return `${m[1]} \u4e2a\u4efb\u52a1\u8fd0\u884c\u4e2d`;
    if ((m = trimmed.match(/^(\d+)\s+subagents?\s+running$/i))) return `${m[1]} \u4e2a\u5b50\u667a\u80fd\u4f53\u8fd0\u884c\u4e2d`;
    if ((m = trimmed.match(/^(\d+)\s+subagents\/tasks\s+running$/i))) return `${m[1]} \u4e2a\u5b50\u667a\u80fd\u4f53/\u4efb\u52a1\u8fd0\u884c\u4e2d`;
    if ((m = trimmed.match(/^(\d+)\s+agents?\s+working(?:\.\.\.|\u2026)$/i))) return `${m[1]} \u4e2a\u667a\u80fd\u4f53\u6b63\u5728\u8fd0\u884c\u2026`;
    if ((m = trimmed.match(/^(\d+)\s+agents?\s+working,\s*live\s+preview\s+unavailable$/i))) return `${m[1]} \u4e2a\u667a\u80fd\u4f53\u8fd0\u884c\u4e2d\uff0c\u5b9e\u65f6\u9884\u89c8\u4e0d\u53ef\u7528`;
    if ((m = trimmed.match(/^(\d+)\s+agents?\s+(?:is|are)\s+working\s+quietly\s+in\s+the\s+background\b/i))) {
      return `${m[1]} \u4e2a\u667a\u80fd\u4f53\u6b63\u5728\u540e\u53f0\u9759\u9ed8\u8fd0\u884c\uff0c\u9700\u8981\u60a8\u786e\u8ba4\u7684\u4e8b\u9879\u4f1a\u663e\u793a\u5728\u6b64\u5904\u3002`;
    }
    if ((m = trimmed.match(/^(\d+)\s+subagents?\s+blocked$/i))) return `${m[1]} \u4e2a\u5b50\u667a\u80fd\u4f53\u5df2\u963b\u585e`;
    if ((m = trimmed.match(/^(\d+)\s+blocked$/i))) return `${m[1]} \u9879\u5df2\u963b\u585e`;
    if ((m = trimmed.match(/^(\d+)\s+waiting\s+on\s+you$/i))) return `${m[1]} \u9879\u7b49\u5f85\u60a8\u5904\u7406`;
    if ((m = trimmed.match(/^(\d+)\s+needing\s+your\s+input$/i))) return `${m[1]} \u9879\u9700\u8981\u60a8\u7684\u8f93\u5165`;
    if ((m = trimmed.match(/^(\d+)\s+unresolved$/i))) return `${m[1]} \u9879\u672a\u89e3\u51b3`;
    if ((m = trimmed.match(/^(\d+)\s+Queues\s+after\s+the\s+turn$/i))) return `${m[1]} \u6761\u5c06\u5728\u672c\u8f6e\u540e\u6392\u961f\u53d1\u9001`;
    if ((m = trimmed.match(/^(\d+)\s+Sends\s+immediately$/i))) return `${m[1]} \u6761\u5c06\u7acb\u5373\u53d1\u9001`;
    if ((m = trimmed.match(/^(\d+)\s+On\s+empty\s+prompt,\s*sends\s+next\s+in\s+queue$/i))) return `${m[1]} \u6761\u5c06\u5728\u7a7a\u8f93\u5165\u65f6\u53d1\u9001\u961f\u5217\u4e0b\u4e00\u6761`;
    if ((m = trimmed.match(/^(\d+)\s+(image|audio|video)\s+attachments?$/i))) {
      const kindMap = { image: '\u56fe\u7247', audio: '\u97f3\u9891', video: '\u89c6\u9891' };
      return `${m[1]} \u4e2a${kindMap[m[2].toLowerCase()] || ''}\u9644\u4ef6`;
    }
    if ((m = trimmed.match(/^(\d+)\s+attachments?(?:\(s\))?$/i))) return `${m[1]} \u4e2a\u9644\u4ef6`;
    if ((m = trimmed.match(/^(\d+)\s+comments?$/i))) return `${m[1]} \u6761\u8bc4\u8bba`;
    if ((m = trimmed.match(/^(\d+)\s+repl(?:y|ies)$/i))) return `${m[1]} \u6761\u56de\u590d`;
    if ((m = trimmed.match(/^(\d+)\s+turns?$/i))) return `${m[1]} \u8f6e\u5bf9\u8bdd`;
    if ((m = trimmed.match(/^(\d+)\s+pinned\s+conversations?$/i))) return `${m[1]} \u4e2a\u7f6e\u9876\u5bf9\u8bdd`;
    if ((m = trimmed.match(/^(\d+)\s+archived\s+conversations?$/i))) return `${m[1]} \u4e2a\u5df2\u5f52\u6863\u5bf9\u8bdd`;
    if ((m = trimmed.match(/^(\d+)\s+active\s+conversations?$/i))) return `${m[1]} \u4e2a\u6d3b\u8dc3\u5bf9\u8bdd`;
    if ((m = trimmed.match(/^(\d+)\s+background\s+tasks?$/i))) return `${m[1]} \u4e2a\u540e\u53f0\u4efb\u52a1`;
    if ((m = trimmed.match(/^(\d+)\s+browser\s+steps?$/i))) return `${m[1]} \u4e2a\u6d4f\u89c8\u5668\u6b65\u9aa4`;
    if ((m = trimmed.match(/^(\d+)\s+hidden\s+hosts?$/i))) return `${m[1]} \u4e2a\u5df2\u9690\u85cf\u4e3b\u673a`;
    if ((m = trimmed.match(/^(\d+)\s+tools?\s+enabled$/i))) return `\u5df2\u542f\u7528 ${m[1]} \u4e2a\u5de5\u5177`;
    if ((m = trimmed.match(/^(\d+)\s+tools?\s+disabled$/i))) return `\u5df2\u7981\u7528 ${m[1]} \u4e2a\u5de5\u5177`;
    if ((m = trimmed.match(/^(\d+)\s+tools?\s+excluded$/i))) return `\u5df2\u6392\u9664 ${m[1]} \u4e2a\u5de5\u5177`;
    if ((m = trimmed.match(/^(\d+)\s+tools?$/i))) return `${m[1]} \u4e2a\u5de5\u5177`;
    if ((m = trimmed.match(/^(\d+)\s+models?\s+selected$/i))) return `\u5df2\u9009 ${m[1]} \u4e2a\u6a21\u578b`;
    if ((m = trimmed.match(/^(\d+)\s+questions?$/i))) return `${m[1]} \u4e2a\u95ee\u9898`;
    if ((m = trimmed.match(/^(\d+)\s+chunks?$/i))) return `${m[1]} \u4e2a\u5206\u5757`;
    if ((m = trimmed.match(/^(\d+)\s+accounts?$/i))) return `${m[1]} \u4e2a\u8d26\u53f7`;
    if ((m = trimmed.match(/^See\s+all\s+\((\d+)\)$/i))) return `\u67e5\u770b\u5168\u90e8 (${m[1]})`;
    if ((m = trimmed.match(/^Show\s+all\s+\((\d+)\)$/i))) return `\u663e\u793a\u5168\u90e8 (${m[1]})`;
    if ((m = trimmed.match(/^Show\s+more\s+\((\d+)\)$/i))) return `\u663e\u793a\u66f4\u591a (${m[1]})`;
    if ((m = trimmed.match(/^Show\s+submitted\s+\((\d+)\)$/i))) return `\u663e\u793a\u5df2\u63d0\u4ea4 (${m[1]})`;
    if ((m = trimmed.match(/^(?:Show|See)\s+(\d+)\s+more$/i))) return `\u518d\u663e\u793a ${m[1]} \u9879`;
    if ((m = trimmed.match(/^Show\s+(\d+)\s+breakdowns?$/i))) return `\u663e\u793a ${m[1]} \u9879\u660e\u7ec6`;
    if ((m = trimmed.match(/^Show\s+(\d+)\s+earlier\s+steps?$/i))) return `\u663e\u793a\u66f4\u65e9\u7684 ${m[1]} \u4e2a\u6b65\u9aa4`;
    if ((m = trimmed.match(/^Show\s+(\d+)\s+more\s+subagents?$/i))) return `\u5c55\u5f00\u5176\u4f59 ${m[1]} \u4e2a\u5b50\u667a\u80fd\u4f53`;
    if ((m = trimmed.match(/^\+(\d+)\s+more(?:\s+\(Show all\))?$/i))) return `\u53e6\u6709 ${m[1]} \u9879`;
    if ((m = trimmed.match(/^Scroll\s+to\s+Bottom\s+\((\d+)\s+unread\)$/i))) return `\u6eda\u52a8\u5230\u5e95\u90e8\uff08${m[1]} \u6761\u672a\u8bfb\uff09`;
    if ((m = trimmed.match(/^Reset\s+(\d+)\s+overrides?$/i))) return `\u91cd\u7f6e ${m[1]} \u9879\u8986\u76d6\u8bbe\u7f6e`;
    if ((m = trimmed.match(/^Proceed\s+with\s+implementation\s+plan\s+and\s+(\d+)\s+comments?$/i))) {
      return `\u7ee7\u7eed\u6267\u884c\u5b9e\u73b0\u8ba1\u5212\u53ca ${m[1]} \u6761\u6279\u6ce8`;
    }
    if ((m = trimmed.match(/^Sort\s+and\s+filter\s+conversations\s+\((\d+)\s+active\)$/i))) {
      return `\u6392\u5e8f\u548c\u7b5b\u9009\u5bf9\u8bdd\uff08${m[1]} \u4e2a\u542f\u7528\u6761\u4ef6\uff09`;
    }
    if ((m = trimmed.match(/^View\s+(\d+)\s+help\s+items?\s+and\s+(\d+)\s+side\s+questions?$/i))) {
      return `\u67e5\u770b ${m[1]} \u6761\u5e2e\u52a9\u4e0e ${m[2]} \u6761\u652f\u7ebf\u63d0\u95ee`;
    }
    if ((m = trimmed.match(/^View\s+(\d+)\s+help\s+items?$/i))) return `\u67e5\u770b ${m[1]} \u6761\u5e2e\u52a9`;
    if ((m = trimmed.match(/^View\s+(\d+)\s+side\s+questions?$/i))) return `\u67e5\u770b ${m[1]} \u6761\u652f\u7ebf\u63d0\u95ee`;

    // Agent and Item Counters (Preserved Legacy Patterns)
    if ((m = trimmed.match(/^(\d+)\s+subagents?$/i))) return `${m[1]} \u4e2a\u5b50\u667a\u80fd\u4f53`;
    if ((m = trimmed.match(/^(\d+)\s+agents?\s+running$/i))) return `${m[1]} \u4e2a\u667a\u80fd\u4f53\u8fd0\u884c\u4e2d`;
    if (/^No\s+agents?\s+running$/i.test(trimmed)) return '0 \u4e2a\u667a\u80fd\u4f53\u8fd0\u884c\u4e2d';
    if (/^1\s+agent\s+running$/i.test(trimmed)) return '1 \u4e2a\u667a\u80fd\u4f53\u8fd0\u884c\u4e2d';
    if ((m = trimmed.match(/^(\d+)\s+items?\s+selected$/i))) return `\u5df2\u9009 ${m[1]} \u9879`;
    if ((m = trimmed.match(/^(\d+)\s+selected$/i))) return `\u5df2\u9009 ${m[1]} \u9879`;
    if ((m = trimmed.match(/^(\d+)\s+tasks?$/i))) return `${m[1]} \u4e2a\u4efb\u52a1`;
    if ((m = trimmed.match(/^(\d+)\s+artifacts?$/i))) return `${m[1]} \u4e2a\u4ea7\u7269`;
    if ((m = trimmed.match(/^(\d+)\s+changes?$/i))) return `${m[1]} \u5904\u66f4\u6539`;
    if ((m = trimmed.match(/^(\d+)\s+errors?$/i))) return `${m[1]} \u4e2a\u9519\u8bef`;
    if ((m = trimmed.match(/^(\d+)\s+warnings?$/i))) return `${m[1]} \u4e2a\u8b66\u544a`;
    if ((m = trimmed.match(/^(\d+)\s+results?$/i))) return `${m[1]} \u4e2a\u7ed3\u679c`;
    if ((m = trimmed.match(/^Stop\s+(\d+)\s+selected$/i))) return `\u505c\u6b62\u6240\u9009 ${m[1]} \u9879`;
    if ((m = trimmed.match(/^Send\s+all\s+\((\d+)\)$/i))) return `\u5168\u90e8\u53d1\u9001 (${m[1]})`;

    // Version, Zoom, Media, Greetings & Parameterized Step Labels
    if ((m = trimmed.match(/^Version\s+(v?[\d.A-Za-z-]+)$/i))) return `\u7248\u672c ${m[1]}`;
    if ((m = trimmed.match(/^Zoom\s+(\d+)%,\s*reset\s+to\s+fit$/i))) return `\u7f29\u653e ${m[1]}%\uff0c\u70b9\u51fb\u91cd\u7f6e\u4e3a\u9002\u5e94\u9875\u9762`;
    if ((m = trimmed.match(/^Playback\s+speed\s+([\d.]+)x$/i))) return `\u64ad\u653e\u901f\u5ea6 ${m[1]}x`;
    if ((m = trimmed.match(/^Downloads,\s*(\d+)%\s+complete$/i))) return `\u4e0b\u8f7d\u8fdb\u5ea6 ${m[1]}%`;
    if ((m = trimmed.match(/^Welcome back,\s*([^.?!]+)\.\s*Where should we pick up\?$/i))) {
      return `\u6b22\u8fce\u56de\u6765\uff0c${m[1]}\u3002\u4eca\u5929\u60f3\u4ece\u54ea\u91cc\u7ee7\u7eed\uff1f`;
    }
    if ((m = trimmed.match(/^Good to see you,\s*([^.?!]+)\.\s*What's next\?$/i))) {
      return `\u5f88\u9ad8\u5174\u89c1\u5230\u60a8\uff0c${m[1]}\u3002\u63a5\u4e0b\u6765\u51c6\u5907\u505a\u4ec0\u4e48\uff1f`;
    }
    if ((m = trimmed.match(/^Hey\s+([^,?!]+),\s*what should we build today\?$/i))) {
      return `\u4f60\u597d ${m[1]}\uff0c\u4eca\u5929\u60f3\u6784\u5efa\u70b9\u4ec0\u4e48\uff1f`;
    }
    if ((m = trimmed.match(/^Choose\s+(.+?)'s\s+Voice$/i))) return `\u9009\u62e9 ${m[1]} \u7684\u8bed\u97f3\u97f3\u8272`;
    if ((m = trimmed.match(/^Open Subagent:\s*(.+)$/i))) return `\u6253\u5f00\u5b50\u667a\u80fd\u4f53\uff1a${m[1]}`;
    if ((m = trimmed.match(/^Invoked subagent:\s*(.+)$/i))) return `\u5df2\u8c03\u7528\u5b50\u667a\u80fd\u4f53\uff1a${m[1]}`;
    if ((m = trimmed.match(/^Side Question:\s*(.+)$/i))) return `\u652f\u7ebf\u63d0\u95ee\uff1a${m[1]}`;
    if ((m = trimmed.match(/^Environment:\s*(.+)$/i))) return `\u8fd0\u884c\u73af\u5883\uff1a${m[1]}`;
    if ((m = trimmed.match(/^Project:\s*(.+)$/i))) return `\u9879\u76ee\uff1a${m[1]}`;
    if ((m = trimmed.match(/^Command:\s*(.+)$/i))) return `\u547d\u4ee4\uff1a${m[1]}`;
    if ((m = trimmed.match(/^View Diff for\s+(.+)$/i))) return `\u67e5\u770b\u5dee\u5f02\uff1a${m[1]}`;
    if ((m = trimmed.match(/^Select model,\s*current:\s*(.+)$/i))) return `\u9009\u62e9\u6a21\u578b\uff0c\u5f53\u524d\uff1a${m[1]}`;
    if ((m = trimmed.match(/^Move to Group:\s*(.+)$/i))) return `\u79fb\u52a8\u5230\u5206\u7ec4\uff1a${m[1]}`;
    if ((m = trimmed.match(/^SSH:\s*(.+)$/i))) return `SSH\uff1a${m[1]}`;
    if ((m = trimmed.match(/^WSL:\s*(.+)$/i))) return `WSL\uff1a${m[1]}`;

    // Parameterized Agent Steps, Git Actions, Search Empty States & Notifications
    if ((m = trimmed.match(/^Used MCP tool:\s*(.+)$/i))) return `\u5df2\u4f7f\u7528 MCP \u5de5\u5177\uff1a${m[1]}`;
    if ((m = trimmed.match(/^Used tool:\s*(.+)$/i))) return `\u5df2\u4f7f\u7528\u5de5\u5177\uff1a${m[1]}`;
    if ((m = trimmed.match(/^Read URL:\s*(.+)$/i))) return `\u5df2\u8bfb\u53d6\u94fe\u63a5\uff1a${m[1]}`;
    if ((m = trimmed.match(/^Opened browser:\s*(.+)$/i))) return `\u5df2\u6253\u5f00\u6d4f\u89c8\u5668\uff1a${m[1]}`;
    if ((m = trimmed.match(/^Browser task:\s*"(.+)"$/i))) return `\u6d4f\u89c8\u5668\u4efb\u52a1\uff1a"${m[1]}"`;
    if ((m = trimmed.match(/^Internal search:\s*"(.+)"$/i))) return `\u5185\u90e8\u641c\u7d22\uff1a"${m[1]}"`;
    if ((m = trimmed.match(/^Code search:\s*"(.+)"$/i))) return `\u4ee3\u7801\u641c\u7d22\uff1a"${m[1]}"`;
    if ((m = trimmed.match(/^Searched for:\s*"(.+)"$/i))) return `\u5df2\u641c\u7d22\uff1a"${m[1]}"`;
    if ((m = trimmed.match(/^Searched web:\s*"(.+)"$/i))) return `\u5df2\u641c\u7d22\u7f51\u9875\uff1a"${m[1]}"`;
    if ((m = trimmed.match(/^Searched for files:\s*(.+)$/i))) return `\u5df2\u641c\u7d22\u6587\u4ef6\uff1a${m[1]}`;
    if ((m = trimmed.match(/^Generated image:\s*"(.+)"$/i))) return `\u5df2\u751f\u6210\u56fe\u7247\uff1a"${m[1]}"`;
    if ((m = trimmed.match(/^Explored\s+(.+)$/i))) {
      const unitMap = {
        file: '\u4e2a\u6587\u4ef6', files: '\u4e2a\u6587\u4ef6',
        folder: '\u4e2a\u6587\u4ef6\u5939', folders: '\u4e2a\u6587\u4ef6\u5939',
        directory: '\u4e2a\u76ee\u5f55', directories: '\u4e2a\u76ee\u5f55',
        search: '\u6b21\u641c\u7d22', searches: '\u6b21\u641c\u7d22',
        task: '\u4e2a\u4efb\u52a1', tasks: '\u4e2a\u4efb\u52a1',
        command: '\u6761\u547d\u4ee4', commands: '\u6761\u547d\u4ee4',
        symbol: '\u4e2a\u7b26\u53f7', symbols: '\u4e2a\u7b26\u53f7',
        definition: '\u4e2a\u5b9a\u4e49', definitions: '\u4e2a\u5b9a\u4e49',
        reference: '\u5904\u5f15\u7528', references: '\u5904\u5f15\u7528',
        match: '\u5904\u5339\u914d', matches: '\u5904\u5339\u914d',
        edit: '\u5904\u7f16\u8f91', edits: '\u5904\u7f16\u8f91',
        tool: '\u4e2a\u5de5\u5177', tools: '\u4e2a\u5de5\u5177',
        result: '\u6761\u7ed3\u679c', results: '\u6761\u7ed3\u679c',
        item: '\u9879', items: '\u9879'
      };
      const rawBody = m[1].trim();
      const segs = rawBody.split(/\s*,\s*/);
      if (segs.length > 0 && segs.every((s) => /^(\d+)\s+([a-z]+)$/i.test(s) && unitMap[s.replace(/^\d+\s+/, '').toLowerCase()])) {
        const cnSegs = segs.map((s) => {
          const sm = s.match(/^(\d+)\s+([a-z]+)$/i);
          return `${sm[1]} ${unitMap[sm[2].toLowerCase()]}`;
        });
        return `\u5df2\u63a2\u7d22 ${cnSegs.join('\u3001')}`;
      }
      const replaced = rawBody.replace(/\b(\d+)\s+(files?|folders?|directories|directory|searches|search|tasks?|commands?|symbols?|definitions?|references?|matches|match|edits?|tools?|results?|items?)\b/gi, (_, n, u) => `${n} ${unitMap[u.toLowerCase()] || u}`);
      return `\u5df2\u63a2\u7d22 ${replaced}`;
    }
    if ((m = trimmed.match(/^Listed directory\s+(.+)$/i))) return `\u5df2\u5217\u51fa\u76ee\u5f55 ${m[1]}`;
    if ((m = trimmed.match(/^Waiting for command completion \(up to (\d+) seconds?\)$/i))) {
      return `\u7b49\u5f85\u547d\u4ee4\u6267\u884c\u5b8c\u6210\uff08\u6700\u591a ${m[1]} \u79d2\uff09`;
    }
    if ((m = trimmed.match(/^(?:Process\s+)?Exited with code (\d+)\.?$/i))) {
      return `\u8fdb\u7a0b\u5df2\u9000\u51fa\uff0c\u9000\u51fa\u7801 ${m[1]}\u3002`;
    }
    if ((m = trimmed.match(/^Model unavailable,\s*retrying in (\d+)s(?:\.\.\.|\u2026)?$/i))) {
      return `\u6a21\u578b\u6682\u4e0d\u53ef\u7528\uff0c${m[1]}\u79d2\u540e\u91cd\u8bd5\u2026`;
    }
    if (/^Model unavailable,\s*retrying(?:\.\.\.|\u2026)?$/i.test(trimmed)) {
      return '\u6a21\u578b\u6682\u4e0d\u53ef\u7528\uff0c\u6b63\u5728\u91cd\u8bd5\u2026';
    }
    if ((m = trimmed.match(/^Credentials expire in (.+?)\.\s*Refresh credentials to keep this automation running\.?$/i))) {
      return `\u51ed\u636e\u5c06\u5728 ${m[1]} \u540e\u8fc7\u671f\u3002\u8bf7\u5237\u65b0\u51ed\u636e\u4ee5\u4fdd\u6301\u6b64\u81ea\u52a8\u5316\u4efb\u52a1\u8fd0\u884c`;
    }
    if ((m = trimmed.match(/^No (MCP servers|apps|plugins) found for "(.+?)"\.?$/i))) {
      const nounMap = { 'mcp servers': 'MCP \u670d\u52a1\u5668', apps: '\u5e94\u7528', plugins: '\u63d2\u4ef6' };
      return `\u672a\u627e\u5230\u4e0e "${m[2]}" \u5339\u914d\u7684${nounMap[m[1].toLowerCase()] || m[1]}`;
    }
    if ((m = trimmed.match(/^No matching languages for "(.+?)"$/i))) {
      return `\u672a\u627e\u5230\u5339\u914d "${m[1]}" \u7684\u8bed\u8a00`;
    }
    if ((m = trimmed.match(/^(Deleted|Enabled|Restarted|Started)\s+"(.+?)"\.?$/i))) {
      const actMap = { deleted: '\u5df2\u5220\u9664', enabled: '\u5df2\u542f\u7528', restarted: '\u5df2\u91cd\u542f', started: '\u5df2\u542f\u52a8' };
      return `${actMap[m[1].toLowerCase()]} "${m[2]}"\u3002`;
    }
    if ((m = trimmed.match(/^Created automation "(.+?)"\.?$/i))) {
      return `\u5df2\u521b\u5efa\u81ea\u52a8\u5316\u4efb\u52a1 "${m[1]}"\u3002`;
    }
    if ((m = trimmed.match(/^Push\s+(\d+)\s+commits?\s+to\s+(.+)$/i))) {
      return `\u63a8\u9001 ${m[1]} \u4e2a\u63d0\u4ea4\u81f3 ${m[2]}`;
    }
    if ((m = trimmed.match(/^Pushed\s+(\d+)\s+commits?\s+to\s+(.+?)\.?$/i))) {
      return `\u5df2\u63a8\u9001 ${m[1]} \u4e2a\u63d0\u4ea4\u81f3 ${m[2]}\u3002`;
    }
    if ((m = trimmed.match(/^Pushed\s+to\s+(.+?)\.?$/i))) {
      return `\u5df2\u63a8\u9001\u81f3 ${m[1]}\u3002`;
    }
    if ((m = trimmed.match(/^Publish\s+(.+?)\s+to\s+origin$/i))) {
      return `\u53d1\u5e03 ${m[1]} \u5230 origin`;
    }
    if ((m = trimmed.match(/^Published\s+(.+?)\s+to\s+origin\.?$/i))) {
      return `\u5df2\u53d1\u5e03 ${m[1]} \u5230 origin\u3002`;
    }
    if ((m = trimmed.match(/^Allow\s+(.+?)\s+to\s+(.+?)\?$/i))) {
      return `\u5141\u8bb8 ${m[1]} ${m[2]}\uff1f`;
    }
    if ((m = trimmed.match(/^Allow\s+(viewing|reading|editing|writing|running|executing|deleting|creating|modifying|searching|accessing|opening|listing|updating)\s+(.+?)\?$/i))) {
      const verbMap = {
        viewing: '\u67e5\u770b', reading: '\u8bfb\u53d6', editing: '\u7f16\u8f91', writing: '\u5199\u5165',
        running: '\u8fd0\u884c', executing: '\u8fd0\u884c', deleting: '\u5220\u9664', creating: '\u521b\u5efa',
        modifying: '\u4fee\u6539', searching: '\u641c\u7d22', accessing: '\u8bbf\u95ee', opening: '\u6253\u5f00',
        listing: '\u5217\u51fa', updating: '\u66f4\u65b0'
      };
      const v = verbMap[m[1].toLowerCase()] || m[1];
      return `\u5141\u8bb8${v} ${m[2]}\uff1f`;
    }
    if ((m = trimmed.match(/^Save rule to always allow (.+?)\?$/i))) {
      return `\u4fdd\u5b58\u89c4\u5219\u4ee5\u59cb\u7ec8\u5141\u8bb8 ${m[1]}\uff1f`;
    }
    if ((m = trimmed.match(/^Yes,\s+and\s+always\s+allow\s+'(.+?)'\s+in\s+this\s+(conversation|project|workspace)$/i))) {
      const scopeMap = { conversation: '\u5bf9\u8bdd', project: '\u9879\u76ee', workspace: '\u5de5\u4f5c\u533a' };
      const sc = scopeMap[m[2].toLowerCase()] || m[2];
      return `\u662f\uff0c\u4e14\u5728\u6b64${sc}\u4e2d\u59cb\u7ec8\u5141\u8bb8 '${m[1]}'`;
    }
    if ((m = trimmed.match(/^Yes,\s+and\s+always\s+allow\s+'(.+?)'$/i))) {
      return `\u662f\uff0c\u4e14\u59cb\u7ec8\u5141\u8bb8 '${m[1]}'`;
    }
    if ((m = trimmed.match(/^Yes,\s+save\s+rule\s+for\s+'(.+?)'$/i))) {
      return `\u662f\uff0c\u4e3a '${m[1]}' \u4fdd\u5b58\u89c4\u5219`;
    }
    if ((m = trimmed.match(/^Run\s+(.+?)\s+finished$/i))) {
      return `\u8fd0\u884c ${m[1]} \u5df2\u5b8c\u6210`;
    }
    if ((m = trimmed.match(/^Run\s+(.+?)\?$/i))) {
      return `\u8fd0\u884c ${m[1]}\uff1f`;
    }
    if ((m = trimmed.match(/^Ran\s+(.+)$/i))) {
      return `\u5df2\u8fd0\u884c ${m[1]}`;
    }
    if ((m = trimmed.match(/^You need (at least [\d,.]+|more) AI Credits to send messages\.\s*To continue using (.+?) now,\s*purchase more AI Credits\.?$/i))) {
      const amt = m[1].toLowerCase() === 'more' ? '\u66f4\u591a' : `\u81f3\u5c11 ${m[1].replace(/^at least\s+/i, '')}`;
      return `\u60a8\u9700\u8981${amt} AI \u70b9\u6570\u624d\u80fd\u53d1\u9001\u6d88\u606f\u3002\u5982\u9700\u7acb\u5373\u7ee7\u7eed\u4f7f\u7528 ${m[2]}\uff0c\u8bf7\u8d2d\u4e70\u66f4\u591a AI \u70b9\u6570\u3002`;
    }

    // Dynamic Templates
    for (let i = 0; i < DYNAMIC_TEMPLATES.length; i++) {
      const tmpl = DYNAMIC_TEMPLATES[i];
      if ((m = trimmed.match(tmpl.regex))) {
        return tmpl.format(m);
      }
    }

    // Rule 19: Quota Limit Refresh Timer (Full, Truncated & Model-Specific)
    if ((m = trimmed.match(/^You have (?:used\s+(some|all)|reached)\s+(?:of\s+)?your\s+(weekly|5-hour|daily)\s+limit,\s*it will fully refresh in\s+(.+?)\.?$/i))) {
      const usageType = (m[1] && m[1].toLowerCase() === 'all') ? '\u5168\u90e8' : '\u90e8\u5206';
      const limitMap = { 'weekly': '\u6bcf\u5468', '5-hour': '5\u5c0f\u65f6', 'daily': '\u6bcf\u65e5' };
      const limitName = limitMap[m[2].toLowerCase()] || m[2];
      const dur = formatQuotaDuration(m[3]);
      return `\u5df2\u4f7f\u7528${usageType}${limitName}\u989d\u5ea6\uff0c\u5c06\u5728 ${dur} \u540e\u5b8c\u5168\u91cd\u7f6e\u3002`;
    }
    if ((m = trimmed.match(/^it will fully refresh in\s+(.+?)\.?$/i))) {
      const dur = formatQuotaDuration(m[1]);
      return `\u5c06\u5728 ${dur} \u540e\u5b8c\u5168\u91cd\u7f6e`;
    }
    if ((m = trimmed.match(/^You have (?:used\s+(some|all)|reached)\s+(?:of\s+)?your\s+(weekly|5-hour|daily)\s+limit\.?$/i))) {
      const usageType = (m[1] && m[1].toLowerCase() === 'all') ? '\u5168\u90e8' : '\u90e8\u5206';
      const limitMap = { 'weekly': '\u6bcf\u5468', '5-hour': '5\u5c0f\u65f6', 'daily': '\u6bcf\u65e5' };
      const limitName = limitMap[m[2].toLowerCase()] || m[2];
      return `\u5df2\u4f7f\u7528${usageType}${limitName}\u989d\u5ea6`;
    }
    if ((m = trimmed.match(/^Your quota for (.+?) resets (.+?)\.?$/i))) {
      return `\u60a8\u7684 ${m[1]} \u914d\u989d\u5c06\u4e8e ${m[2]} \u91cd\u7f6e\u3002`;
    }
    if ((m = trimmed.match(/^Your quota for (.+?) will reset on (.+?)\.\s*Switch to another available model to continue\.?$/i))) {
      return `\u60a8\u7684 ${m[1]} \u914d\u989d\u5c06\u4e8e ${m[2]} \u91cd\u7f6e\u3002\u8bf7\u5207\u6362\u5176\u4ed6\u53ef\u7528\u6a21\u578b\u4ee5\u7ee7\u7eed\u3002`;
    }
    if ((m = trimmed.match(/^Your quota for (.+?) has been reached\.\s*Switch to another available model to continue\.?$/i))) {
      return `\u60a8\u7684 ${m[1]} \u914d\u989d\u5df2\u7528\u5c3d\u3002\u8bf7\u5207\u6362\u5176\u4ed6\u53ef\u7528\u6a21\u578b\u4ee5\u7ee7\u7eed\u3002`;
    }
    if ((m = trimmed.match(/^Your quota for (.+?) has been reached\.?$/i))) {
      return `\u60a8\u7684 ${m[1]} \u914d\u989d\u5df2\u7528\u5c3d\u3002`;
    }
    if ((m = trimmed.match(/^Resets in\s+<\s*1m$/i))) {
      return '<1\u5206\u949f\u540e\u91cd\u7f6e';
    }
    if ((m = trimmed.match(/^Resets in\s+(.+)$/i))) {
      const rawDur = m[1].trim();
      const dur = /^<\s*1\s*m$/i.test(rawDur) ? '<1\u5206\u949f' : (formatCompactDuration(rawDur) || rawDur);
      return `${dur} \u540e\u91cd\u7f6e`;
    }
    if ((m = trimmed.match(/^Available AI credits:\s*(.+)$/i))) {
      return `\u53ef\u7528 AI \u70b9\u6570\uff1a${m[1]}`;
    }
    if ((m = trimmed.match(/^(.+?) is no longer available\.\s*Runs use (.+?) instead\.?$/i))) {
      return `${m[1]} \u5df2\u4e0d\u53ef\u7528\uff0c\u8fd0\u884c\u5c06\u81ea\u52a8\u6539\u7528 ${m[2]}\u3002`;
    }
    if ((m = trimmed.match(/^(.+?) is no longer available\.\s*Runs will fail until you pick another model\.?$/i))) {
      return `${m[1]} \u5df2\u4e0d\u53ef\u7528\uff0c\u8bf7\u5148\u9009\u62e9\u5176\u4ed6\u6a21\u578b\uff0c\u5426\u5219\u8fd0\u884c\u5c06\u5931\u8d25\u3002`;
    }

    // Rule 20: Plan descriptions
    if ((m = trimmed.match(/^Your Plan:\s*(.+)$/i))) {
      return `\u5f53\u524d\u5957\u9910\uff1a${m[1].trim()}`;
    }

    // Rule 21: Settings Modified in N projects & Learn more
    if ((m = trimmed.match(/^Controls the actions the agent can take\.\s*Modified in\s+(\d+)\s+projects?$/i))) {
      return `\u63a7\u5236\u667a\u80fd\u4f53\u53ef\u6267\u884c\u7684\u64cd\u4f5c\u3002\u5df2\u5728 ${m[1]} \u4e2a\u9879\u76ee\u4e2d\u4fee\u6539`;
    }
    if ((m = trimmed.match(/^Whether the agent asks you to review its documents\.\s*Modified in\s+(\d+)\s+projects?$/i))) {
      return `\u667a\u80fd\u4f53\u662f\u5426\u8981\u6c42\u60a8\u5ba1\u6838\u5176\u751f\u6210\u7684\u4ea7\u7269\u6587\u6863\u3002\u5df2\u5728 ${m[1]} \u4e2a\u9879\u76ee\u4e2d\u4fee\u6539`;
    }
    if ((m = trimmed.match(/^Modified in\s+(\d+)\s+projects?$/i))) {
      return `\u5df2\u5728 ${m[1]} \u4e2a\u9879\u76ee\u4e2d\u4fee\u6539`;
    }
    if ((m = trimmed.match(/^Learn\s+more\s+about\s+(.+)$/i))) {
      return `\u4e86\u89e3\u66f4\u591a\u5173\u4e8e ${m[1]}`;
    }

    return null;
  }

  // 6. Master Text Translation Dispatcher
  function translateText(text) {
    if (!text || typeof text !== 'string') return null;
    const normalized = normalize(text);
    const trimmed = normalized.trim();
    if (!trimmed) return null;

    // Fast O(1) bailout for already-translated Chinese / numeric / punctuation strings
    if (!/[A-Za-z]/.test(trimmed)) return null;

    // Protect bare AI model names (e.g. "Gemini 4 Hydrogen", "Claude Sonnet 4.6 (Thinking)", "GPT-OSS 120B (Medium)")
    if (isPureModelName(trimmed)) return null;

    // 1. Direct dictionary match
    if (dictionary[trimmed]) {
      return normalized.replace(trimmed, dictionary[trimmed]);
    }
    if (dictionary[normalized]) {
      return dictionary[normalized];
    }

    // 1b. Canonical punctuation fallback (Unicode ellipsis / smart quotes)
    const canon = normalizePunctuation(trimmed);
    if (canon !== trimmed && dictionary[canon]) {
      let hit = dictionary[canon];
      if (trimmed.endsWith('\u2026') && hit.endsWith('...')) {
        hit = hit.slice(0, -3) + '\u2026';
      }
      return normalized.replace(trimmed, hit);
    }

    // 2. Dynamic regex & template matchers
    const dynamicMatch = matchDynamicPatterns(trimmed);
    if (dynamicMatch !== null) {
      return normalized.replace(trimmed, dynamicMatch);
    }
    if (canon !== trimmed) {
      const canonMatch = matchDynamicPatterns(canon);
      if (canonMatch !== null) {
        return normalized.replace(trimmed, canonMatch);
      }
    }

    return null;
  }

  // 7. Safety Bypass Checks
  function isBypassedElement(el) {
    if (!el || el.nodeType !== 1) return false;
    if (IGNORE_TAGS.has(el.tagName)) return true;
    if (el.isContentEditable) return true;
    if (el.getAttribute) {
      if (el.getAttribute('contenteditable') === 'true') return true;
      const testId = el.getAttribute('data-testid');
      if (testId === 'user-message-content' || testId === 'model-selector-effort-group') {
        return true;
      }
      if (el.hasAttribute('data-model-base') && testId !== 'orchestrator-picker-row') {
        return true;
      }
      if (testId === 'model-selector-orchestrator-model') {
        const txt = (el.textContent || '').trim();
        if (txt !== 'Default (Gemini Pro)' && txt !== "The Orchestrator's own planner") {
          return true;
        }
      }
    }

    // Protect workspace file/folder names rendered alongside file-tree icons
    try {
      const prev = el.previousElementSibling;
      if (prev && prev.getAttribute && prev.getAttribute('data-testid') === 'file-tree-node-icon') {
        return true;
      }
    } catch (e) {}

    // Protect exact model name span inside model-selector / orchestrator-picker rows while leaving effort & badge pills translatable
    try {
      if (el.tagName === 'SPAN' &&
          el.previousElementSibling === null &&
          el.classList && el.classList.contains('truncate') &&
          el.closest) {
        const row = el.closest(
          '[data-testid="model-selector-item"][data-model-label], ' +
          '[data-testid="model-selector-plan-locked-item"][data-model-label], ' +
          '[data-testid="orchestrator-picker-row"][data-model-base], ' +
          '[data-testid="orchestrator-picker-row"][data-model-label]'
        );
        if (row) {
          const tt = el.closest('[data-tooltip-id]');
          const insideBadgeTooltip = tt && tt !== row && row.contains(tt);
          const insideSecondary = el.parentElement && /\bbg-secondary\b/.test(el.parentElement.className || '');
          if (!insideBadgeTooltip && !insideSecondary) {
            return true;
          }
        }
      }
    } catch (e) {}

    if (el.matches && el.matches(BYPASS_ANCESTOR_SELECTOR)) return true;
    if (el.closest && el.closest(BYPASS_ANCESTOR_SELECTOR)) return true;

    // Exact CSS class token match (prevents false positives on Tailwind group/terminal-card etc.)
    if (el.classList && typeof el.classList.contains === 'function') {
      for (const cls of BYPASS_CLASS_TOKENS) {
        if (el.classList.contains(cls)) return true;
      }
    } else {
      const className = (typeof el.className === 'string') ? el.className : (el.getAttribute ? (el.getAttribute('class') || '') : '');
      if (className) {
        const tokens = className.trim().split(/\s+/);
        for (let i = 0; i < tokens.length; i++) {
          if (BYPASS_CLASS_TOKENS.has(tokens[i])) return true;
        }
      }
    }
    return false;
  }

  function isBypassedNode(node) {
    if (!node) return false;
    if (node.nodeType === 3) {
      const parent = node.parentElement || node.parentNode;
      // Protect bare model-name first Text node inside [data-testid="model-selector-trigger"]
      try {
        if (parent && parent.parentElement && parent.parentElement.getAttribute &&
            parent.parentElement.getAttribute('data-testid') === 'model-selector-trigger' &&
            parent.firstChild === node) {
          const t = (node.nodeValue || '').trim();
          if (t && t !== 'Default (Gemini Pro)' && t !== "The Orchestrator's own planner" && t !== 'Orchestrator') {
            return true;
          }
        }
      } catch (e) {}
      return isBypassedElement(parent);
    }
    if (node.nodeType === 1) {
      return isBypassedElement(node);
    }
    return false;
  }

  function translateAttributes(el, attrs) {
    if (!el || !el.getAttribute) return;
    for (let i = 0; i < attrs.length; i++) {
      const attr = attrs[i];
      if (el.hasAttribute && el.hasAttribute(attr)) {
        const val = el.getAttribute(attr);
        if (val && typeof val === 'string') {
          const trans = translateText(val);
          if (trans !== null && trans !== val) {
            el.setAttribute(attr, trans);
          }
        }
      }
    }
  }

  // Safely translate multi-Text-node React inline fragments in-place without altering child nodes
  function tryTranslateSplitTextChildren(el) {
    const child = el.firstChild;
    if (!child || !child.nextSibling) return false;
    const textNodes = [];
    let cur = child;
    while (cur) {
      if (cur.nodeType !== 3) return false;
      textNodes.push(cur);
      if (textNodes.length > 5) return false;
      cur = cur.nextSibling;
    }
    const combined = textNodes.map(n => n.nodeValue || '').join('');
    if (combined.length > 180 || !/[A-Za-z]/.test(combined)) return false;

    if (textNodes.length === 2 || textNodes.length === 3) {
      const a = textNodes[0].nodeValue || '';
      const b = textNodes[1].nodeValue || '';
      const c = textNodes.length === 3 ? (textNodes[2].nodeValue || '') : '';
      if (/^(?:Thought|Thinking)\s+for\s+$/i.test(a) && /^\d+(?:\.\d+)?$/.test(b.trim()) && /^(?:s|seconds?|ms)?$/i.test(c.trim())) {
        textNodes[0].nodeValue = '\u601d\u8003\u4e2d (';
        if (textNodes.length === 3) {
          textNodes[2].nodeValue = `${formatTimerUnit(c.trim())})`;
        } else {
          textNodes[1].nodeValue = `${b}\u79d2)`;
        }
        return true;
      }
      if (/^(?:Working|Worked)\s+for\s+$/i.test(a) && /^\d+(?:\.\d+)?$/.test(b.trim()) && /^(?:s|seconds?|ms)?$/i.test(c.trim())) {
        textNodes[0].nodeValue = '\u5904\u7406\u4e2d (';
        if (textNodes.length === 3) {
          textNodes[2].nodeValue = `${formatTimerUnit(c.trim())})`;
        } else {
          textNodes[1].nodeValue = `${b}\u79d2)`;
        }
        return true;
      }
      if (textNodes.length === 2 && /^\s*\d+\s*$/.test(a)) {
        const suffixTrans = translateText('1 ' + b.trim());
        if (suffixTrans && suffixTrans.startsWith('1')) {
          const translatedUnit = suffixTrans.slice(1);
          if (translatedUnit) {
            textNodes[1].nodeValue = translatedUnit;
            return true;
          }
        }
      }
      if (textNodes.length === 2 && /^(?:Working\s+directory:|Working\s+Directory:|Version|Your\s+plan:)\s*$/i.test(a.trim())) {
        const isYourPlan = /^Your\s+plan:/i.test(a.trim());
        const prefixTrans = translateText(a.trim()) || (isYourPlan ? '\u60a8\u7684\u5957\u9910\uff1a' : null);
        if (prefixTrans) {
          textNodes[0].nodeValue = prefixTrans + (a.endsWith(' ') ? ' ' : '');
          if (isYourPlan && b.trim()) {
            const tierTrans = translateText(b);
            if (tierTrans !== null && tierTrans !== b) {
              textNodes[1].nodeValue = tierTrans;
            }
          }
          return true;
        }
      }
      if (textNodes.length === 3 && /^No (messages matching|settings match|sites match)\s+[\u201c"]$/i.test(a.trim()) && /^[\u201d"]$/.test(c.trim())) {
        const nounMap = {
          'messages matching': '\u6d88\u606f',
          'settings match': '\u8bbe\u7f6e',
          'sites match': '\u7f51\u7ad9'
        };
        const mPrefix = a.trim().match(/^No (messages matching|settings match|sites match)/i);
        const noun = (mPrefix && nounMap[mPrefix[1].toLowerCase()]) || '\u7ed3\u679c';
        textNodes[0].nodeValue = '\u6ca1\u6709\u5339\u914d\u201c';
        textNodes[2].nodeValue = `\u201d\u7684${noun}`;
        return true;
      }
    }
    return false;
  }

  // 8. Recursive DOM and Shadow DOM Walker
  function walk(node) {
    if (!node) return;

    // Text Node (Type 3)
    if (node.nodeType === 3) {
      if (isBypassedNode(node)) return;
      const text = node.nodeValue;
      if (text && typeof text === 'string') {
        if (skippedTextCache && skippedTextCache.get(node) === text) return;
        const trans = translateText(text);
        if (trans !== null && trans !== text) {
          node.nodeValue = trans;
          if (skippedTextCache) skippedTextCache.set(node, trans);
        } else if (skippedTextCache) {
          skippedTextCache.set(node, text);
        }
      }
      return;
    }

    // DocumentFragment / ShadowRoot (Type 11)
    if (node.nodeType === 11) {
      for (let child = node.firstChild; child; child = child.nextSibling) {
        walk(child);
      }
      return;
    }

    // Element Node (Type 1)
    if (node.nodeType === 1) {
      const tag = node.tagName ? node.tagName.toUpperCase() : '';

      // Ignore script, style, svg, canvas, etc.
      if (IGNORE_TAGS.has(tag)) return;

      // Textarea: translate safe attributes only
      if (tag === 'TEXTAREA') {
        translateAttributes(node, SAFE_ATTRS);
        return;
      }

      // Input elements
      if (tag === 'INPUT') {
        const itype = (node.getAttribute('type') || 'text').toLowerCase();
        if (BUTTON_INPUT_TYPES.has(itype)) {
          translateAttributes(node, [...SAFE_ATTRS, 'value']);
        } else {
          translateAttributes(node, SAFE_ATTRS);
        }
        return;
      }

      // Protected Containers & Code Blocks: prune subtree
      const isSelfBypassed = (
        CODE_OR_INPUT_TAGS.has(tag) ||
        (node.matches && node.matches(BYPASS_ANCESTOR_SELECTOR)) ||
        isBypassedElement(node)
      );

      if (isSelfBypassed) {
        translateAttributes(node, SAFE_ATTRS);
        return;
      }

      // Normal Element: Translate safe attributes
      translateAttributes(node, SAFE_ATTRS);

      // Traverse Open Shadow DOM
      if (node.shadowRoot) {
        observeRoot(node.shadowRoot);
        walk(node.shadowRoot);
      }

      // Handle React split Text nodes safely before walking individual children
      if (tryTranslateSplitTextChildren(node)) {
        return;
      }

      // Traverse Child Nodes
      for (let child = node.firstChild; child; child = child.nextSibling) {
        walk(child);
      }
    }
  }

  // 9. MutationObserver Setup & Lifecycle
  let observer = null;
  const observedRoots = new WeakSet();
  const observerConfig = {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['placeholder', 'title', 'aria-label', 'value']
  };

  function observeRoot(root) {
    if (!root || !observer || observedRoots.has(root)) return;
    try {
      observedRoots.add(root);
      observer.observe(root, observerConfig);
    } catch (e) {
      // Fail-safe
    }
  }

  function startObserver() {
    if (observer) return;
    if (typeof MutationObserver === 'undefined') return;

    observer = new MutationObserver(mutations => {
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === 'childList') {
          for (let j = 0; j < m.addedNodes.length; j++) {
            const added = m.addedNodes[j];
            if (added.nodeType === 1 && added.shadowRoot) {
              observeRoot(added.shadowRoot);
            }
            walk(added);
          }
          if (m.target && m.target.nodeType === 1 && !isBypassedElement(m.target)) {
            tryTranslateSplitTextChildren(m.target);
          }
        } else if (m.type === 'characterData') {
          const node = m.target;
          if (!isBypassedNode(node)) {
            const val = node.nodeValue;
            if (!skippedTextCache || skippedTextCache.get(node) !== val) {
              const trans = translateText(val);
              if (trans !== null && trans !== val) {
                node.nodeValue = trans;
                if (skippedTextCache) skippedTextCache.set(node, trans);
              } else {
                if (skippedTextCache) skippedTextCache.set(node, val);
                if (node.parentNode && node.parentNode.nodeType === 1 && !isBypassedElement(node.parentNode)) {
                  tryTranslateSplitTextChildren(node.parentNode);
                }
              }
            }
          }
        } else if (m.type === 'attributes') {
          const el = m.target;
          if (el.nodeType === 1 && !isBypassedElement(el)) {
            if (el.tagName && el.tagName.toUpperCase() === 'INPUT') {
              const itype = (el.getAttribute('type') || 'text').toLowerCase();
              translateAttributes(el, BUTTON_INPUT_TYPES.has(itype) ? [...SAFE_ATTRS, 'value'] : SAFE_ATTRS);
            } else {
              translateAttributes(el, SAFE_ATTRS);
            }
          }
        }
      }
    });

    // Observe documentElement to catch all roots, portals, and body changes
    if (typeof document !== 'undefined') {
      if (document.documentElement) observeRoot(document.documentElement);
      if (document.body) observeRoot(document.body);
    }
  }

  // 10. Intercept Element.prototype.attachShadow for dynamic Web Components
  if (typeof Element !== 'undefined' && Element.prototype && Element.prototype.attachShadow) {
    const origAttachShadow = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function(init) {
      const shadowRoot = origAttachShadow.apply(this, arguments);
      try {
        if (shadowRoot) {
          observeRoot(shadowRoot);
          walk(shadowRoot);
        }
      } catch (e) {
        // Fail-safe
      }
      return shadowRoot;
    };
  }

  // 11. Periodic Background Micro-Sweep (Guarantees zero-reversion on React state updates)
  function startPeriodicSweep() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const sweep = () => {
      try {
        if (document.documentElement) {
          walk(document.documentElement);
        }
      } catch (e) {}
    };

    // Fast sweep on user interactions & tab focus
    window.addEventListener('focus', sweep, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') sweep();
    }, { passive: true });
    window.addEventListener('popstate', sweep, { passive: true });
    window.addEventListener('hashchange', sweep, { passive: true });

    // Idle-aware heartbeat: only run when the main thread has spare cycles
    if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
      const scheduleIdle = () => {
        window.requestIdleCallback(() => {
          sweep();
          setTimeout(scheduleIdle, 5000);
        }, { timeout: 2000 });
      };
      setTimeout(scheduleIdle, 5000);
    } else {
      setInterval(sweep, 5000);
    }
  }

  // 12. Hook DOM Ready State
  if (typeof document !== 'undefined') {
    const init = () => {
      walk(document.documentElement || document.body);
      startObserver();
      startPeriodicSweep();
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  // 13. Global CommonJS Exports for testing
  const exportedApi = {
    dictionary,
    DYNAMIC_TEMPLATES,
    UNIT_MAP_CN,
    MONTH_MAP_CN,
    isPureModelName,
    formatEnglishDate,
    normalize,
    normalizePunctuation,
    formatCompactDuration,
    formatTimerUnit,
    matchDynamicPatterns,
    translateText,
    isBypassedElement,
    isBypassedNode,
    walk,
    startObserver
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exportedApi;
  }
  if (typeof window !== 'undefined') {
    window.__AntigravityChinesePatch__ = exportedApi;
  }
})();
