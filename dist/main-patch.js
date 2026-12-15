// Antigravity Chinese Localization Main-Process Patch
(function() {
  'use strict';
  if (global.__agyMainLocalized) return;
  global.__agyMainLocalized = true;

  const MAIN_DICT = {
  "File": "\u6587\u4ef6",
  "Edit": "\u7f16\u8f91",
  "View": "\u89c6\u56fe",
  "Window": "\u7a97\u53e3",
  "Help": "\u5e2e\u52a9",
  "Services": "\u670d\u52a1",
  "Hide Others": "\u9690\u85cf\u5176\u4ed6\u5e94\u7528",
  "Show All": "\u5168\u90e8\u663e\u793a",
  "Quit": "\u9000\u51fa",
  "Exit": "\u9000\u51fa",
  "Undo": "\u64a4\u9500",
  "Redo": "\u91cd\u505a",
  "Cut": "\u526a\u5207",
  "Copy": "\u590d\u5236",
  "Paste": "\u7c98\u8d34",
  "Paste and Match Style": "\u7c98\u8d34\u5e76\u5339\u914d\u6837\u5f0f",
  "Delete": "\u5220\u9664",
  "Select All": "\u5168\u9009",
  "Speech": "\u8bed\u97f3\u6717\u8bfb",
  "Start Speaking": "\u5f00\u59cb\u6717\u8bfb",
  "Stop Speaking": "\u505c\u6b62\u6717\u8bfb",
  "Reload": "\u91cd\u65b0\u52a0\u8f7d",
  "Force Reload": "\u5f3a\u5236\u91cd\u65b0\u52a0\u8f7d",
  "Toggle Developer Tools": "\u5207\u6362\u5f00\u53d1\u8005\u5de5\u5177",
  "Actual Size": "\u5b9e\u9645\u5927\u5c0f",
  "Zoom In": "\u653e\u5927",
  "Zoom Out": "\u7f29\u5c0f",
  "Reset Zoom": "\u91cd\u7f6e\u7f29\u653e",
  "Toggle Full Screen": "\u5207\u6362\u5168\u5c4f",
  "Minimize": "\u6700\u5c0f\u5316",
  "Maximize": "\u6700\u5927\u5316",
  "Zoom": "\u7f29\u653e",
  "Close": "\u5173\u95ed",
  "Bring All to Front": "\u524d\u7f6e\u5168\u90e8\u7a97\u53e3",
  "New Window": "\u65b0\u5efa\u7a97\u53e3",
  "Docs": "\u5b98\u65b9\u6587\u6863",
  "Connect to WSL": "\u8fde\u63a5\u5230 WSL",
  "Reopen Locally": "\u5728\u672c\u5730\u91cd\u65b0\u6253\u5f00",
  "Debug Console": "\u8c03\u8bd5\u63a7\u5236\u53f0",
  "Toggle Debug Console": "\u5207\u6362\u8c03\u8bd5\u63a7\u5236\u53f0",
  "Check for Updates": "\u68c0\u67e5\u66f4\u65b0",
  "Check for Updates...": "\u68c0\u67e5\u66f4\u65b0...",
  "Checking for Updates": "\u6b63\u5728\u68c0\u67e5\u66f4\u65b0",
  "Checking for Updates...": "\u6b63\u5728\u68c0\u67e5\u66f4\u65b0...",
  "Downloading Update": "\u6b63\u5728\u4e0b\u8f7d\u66f4\u65b0",
  "Downloading Update...": "\u6b63\u5728\u4e0b\u8f7d\u66f4\u65b0...",
  "Restart to Update": "\u91cd\u542f\u5e76\u66f4\u65b0",
  "No updates available": "\u5f53\u524d\u5df2\u662f\u6700\u65b0\u7248\u672c",
  "No agents running": "\u6682\u65e0\u8fd0\u884c\u4e2d\u7684\u667a\u80fd\u4f53",
  "1 agent running": "1 \u4e2a\u667a\u80fd\u4f53\u8fd0\u884c\u4e2d",
  "OK": "\u786e\u5b9a",
  "Cancel": "\u53d6\u6d88",
  "Yes": "\u662f",
  "No": "\u5426",
  "Confirm Quit": "\u786e\u8ba4\u9000\u51fa",
  "Are you sure you want to quit?": "\u786e\u5b9a\u8981\u9000\u51fa\u5417\uff1f",
  "There may be agents or background tasks running.": "\u5f53\u524d\u53ef\u80fd\u4ecd\u6709\u667a\u80fd\u4f53\u6216\u540e\u53f0\u4efb\u52a1\u6b63\u5728\u8fd0\u884c\u3002",
  "Open workspace": "\u6253\u5f00\u5de5\u4f5c\u533a",
  "Open workspaces": "\u6253\u5f00\u5de5\u4f5c\u533a",
  "Select Download Folder": "\u9009\u62e9\u4e0b\u8f7d\u6587\u4ef6\u5939",
  "Cannot open folder": "\u65e0\u6cd5\u6253\u5f00\u6587\u4ef6\u5939",
  "Folder is on the Windows filesystem": "\u8be5\u6587\u4ef6\u5939\u4f4d\u4e8e Windows \u6587\u4ef6\u7cfb\u7edf\u4e2d",
  "WSL distro not found": "\u672a\u627e\u5230 WSL \u53d1\u884c\u7248",
  "Antigravity opened on Windows instead.": "Antigravity \u5df2\u6539\u4e3a\u5728 Windows \u4e0a\u6253\u5f00\u3002",
  "WSL setup failed": "WSL \u521d\u59cb\u5316\u5931\u8d25",
  "Binary not found": "\u672a\u627e\u5230\u53ef\u6267\u884c\u6587\u4ef6",
  "Startup failed": "\u542f\u52a8\u5931\u8d25",
  "Connection info": "\u8fde\u63a5\u4fe1\u606f",
  "Connection info\u2026": "\u8fde\u63a5\u4fe1\u606f\u2026",
  "Choose a Passkey": "\u9009\u62e9\u901a\u884c\u5bc6\u94a5",
  "Select a passkey account to continue:": "\u8bf7\u9009\u62e9\u4e00\u4e2a\u901a\u884c\u5bc6\u94a5\u8d26\u6237\u4ee5\u7ee7\u7eed\uff1a",
  "Connect a device": "\u8fde\u63a5\u8bbe\u5907",
  "Choose an SSH config file": "\u9009\u62e9 SSH \u914d\u7f6e\u6587\u4ef6",
  "Choose another SSH config file": "\u9009\u62e9\u5176\u4ed6 SSH \u914d\u7f6e\u6587\u4ef6",
  "SSH connection failed": "SSH \u8fde\u63a5\u5931\u8d25",
  "Could not restart the SSH server": "\u65e0\u6cd5\u91cd\u542f SSH \u670d\u52a1\u5668",
  "Stop SSH server": "\u505c\u6b62 SSH \u670d\u52a1\u5668",
  "Restart SSH server": "\u91cd\u542f SSH \u670d\u52a1\u5668",
  "Agents running on this host will stop and its window will close.": "\u6b64\u4e3b\u673a\u4e0a\u8fd0\u884c\u7684\u667a\u80fd\u4f53\u5c06\u505c\u6b62\uff0c\u4e14\u76f8\u5173\u7a97\u53e3\u5c06\u88ab\u5173\u95ed\u3002",
  "Reconnect first, then stop its server.": "\u8bf7\u5148\u91cd\u65b0\u8fde\u63a5\uff0c\u7136\u540e\u518d\u505c\u6b62\u5176\u670d\u52a1\u5668\u3002",
  "Microphone access": "\u9ea6\u514b\u98ce\u6743\u9650",
  "Continue only if you just chose to sign in with your organization": "\u4ec5\u5f53\u60a8\u521a\u9009\u62e9\u901a\u8fc7\u6240\u5c5e\u7ec4\u7ec7\u767b\u5f55\u65f6\u624d\u7ee7\u7eed",
  "Sign in": "\u767b\u5f55",
  "Shared home directory": "\u5171\u4eab\u4e3b\u76ee\u5f55",
  "New Conversation": "\u65b0\u5efa\u5bf9\u8bdd",
  "New Conversation in Project": "\u5728\u9879\u76ee\u4e2d\u65b0\u5efa\u5bf9\u8bdd",
  "New Conversation in Workspace": "\u5728\u5de5\u4f5c\u533a\u4e2d\u65b0\u5efa\u5bf9\u8bdd",
  "Rename This Conversation": "\u91cd\u547d\u540d\u6b64\u5bf9\u8bdd",
  "Edit Conversation Title": "\u7f16\u8f91\u5bf9\u8bdd\u6807\u9898",
  "Pin": "\u7f6e\u9876",
  "Unpin": "\u53d6\u6d88\u7f6e\u9876",
  "Pin This Conversation": "\u7f6e\u9876\u6b64\u5bf9\u8bdd",
  "Unpin This Conversation": "\u53d6\u6d88\u7f6e\u9876\u6b64\u5bf9\u8bdd",
  "Pin / Unpin Conversation": "\u7f6e\u9876/\u53d6\u6d88\u7f6e\u9876\u5bf9\u8bdd",
  "Mark Read": "\u6807\u4e3a\u5df2\u8bfb",
  "Mark Unread": "\u6807\u4e3a\u672a\u8bfb",
  "Mark This Conversation as Read": "\u5c06\u6b64\u5bf9\u8bdd\u6807\u4e3a\u5df2\u8bfb",
  "Mark This Conversation as Unread": "\u5c06\u6b64\u5bf9\u8bdd\u6807\u4e3a\u672a\u8bfb",
  "Mark All as Read": "\u5168\u90e8\u6807\u4e3a\u5df2\u8bfb",
  "Archive": "\u5f52\u6863",
  "Unarchive": "\u53d6\u6d88\u5f52\u6863",
  "Archive Conversation": "\u5f52\u6863\u5bf9\u8bdd",
  "Archive This Conversation": "\u5f52\u6863\u6b64\u5bf9\u8bdd",
  "Restore Conversation": "\u6062\u590d\u5bf9\u8bdd",
  "Move to Group": "\u79fb\u52a8\u5230\u5206\u7ec4",
  "Move to New Group": "\u79fb\u52a8\u5230\u65b0\u5efa\u5206\u7ec4",
  "Remove from Group": "\u4ece\u5206\u7ec4\u4e2d\u79fb\u9664",
  "Move Conversation Up": "\u4e0a\u79fb\u5bf9\u8bdd",
  "Move Conversation Down": "\u4e0b\u79fb\u5bf9\u8bdd",
  "Rename Group": "\u91cd\u547d\u540d\u5206\u7ec4",
  "Fork Conversation": "\u5206\u652f\u5bf9\u8bdd",
  "Fork in Current Folder": "\u5728\u5f53\u524d\u6587\u4ef6\u5939\u4e2d\u5206\u652f",
  "Fork in New Git Worktree": "\u5728\u65b0\u7684 Git Worktree \u4e2d\u5206\u652f",
  "Fork in New Workspace": "\u5728\u65b0\u5efa\u5de5\u4f5c\u533a\u4e2d\u5206\u652f",
  "Open Conversation in New Tab": "\u5728\u65b0\u9009\u9879\u5361\u4e2d\u6253\u5f00\u5bf9\u8bdd",
  "Open in New Tab": "\u5728\u65b0\u9009\u9879\u5361\u4e2d\u6253\u5f00",
  "Open in New Window": "\u5728\u65b0\u7a97\u53e3\u4e2d\u6253\u5f00",
  "Open in Built-in Browser": "\u5728\u5185\u7f6e\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00",
  "Open in External Browser": "\u5728\u5916\u90e8\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00",
  "Open Link in New Tab": "\u5728\u65b0\u9009\u9879\u5361\u4e2d\u6253\u5f00\u94fe\u63a5",
  "Open Link in External Browser": "\u5728\u5916\u90e8\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00\u94fe\u63a5",
  "Open Image in New Tab": "\u5728\u65b0\u9009\u9879\u5361\u4e2d\u6253\u5f00\u56fe\u7247",
  "Copy Command": "\u590d\u5236\u547d\u4ee4",
  "Copy Content": "\u590d\u5236\u5185\u5bb9",
  "Copy Conversation ID": "\u590d\u5236\u5bf9\u8bdd ID",
  "Copy Conversation Markdown": "\u590d\u5236\u5bf9\u8bdd\u4e3a Markdown",
  "Copy Trajectory ID": "\u590d\u5236\u8f68\u8ff9 ID",
  "Copy File Name": "\u590d\u5236\u6587\u4ef6\u540d",
  "Copy File Path": "\u590d\u5236\u6587\u4ef6\u8def\u5f84",
  "Copy Config File Path": "\u590d\u5236\u914d\u7f6e\u6587\u4ef6\u8def\u5f84",
  "Copy Image": "\u590d\u5236\u56fe\u7247",
  "Copy Image Address": "\u590d\u5236\u56fe\u7247\u5730\u5740",
  "Copy Link Address": "\u590d\u5236\u94fe\u63a5\u5730\u5740",
  "Copy Message": "\u590d\u5236\u6d88\u606f",
  "Copy as Markdown": "\u590d\u5236\u4e3a Markdown",
  "Save Image": "\u4fdd\u5b58\u56fe\u7247",
  "Save Video": "\u4fdd\u5b58\u89c6\u9891",
  "Inspect": "\u68c0\u67e5\u5143\u7d20",
  "Reload Window": "\u91cd\u65b0\u52a0\u8f7d\u7a97\u53e3",
  "Add to Chat": "\u6dfb\u52a0\u5230\u5bf9\u8bdd",
  "Quote Selection": "\u5f15\u7528\u9009\u4e2d\u5185\u5bb9",
  "Side Question Selection": "\u5c06\u9009\u4e2d\u5185\u5bb9\u52a0\u5165\u652f\u7ebf\u63d0\u95ee",
  "Comment on Selection": "\u5bf9\u9009\u4e2d\u5185\u5bb9\u53d1\u8868\u8bc4\u8bba",
  "Open in Code Search": "\u5728 Code Search \u4e2d\u6253\u5f00",
  "Focus Input": "\u805a\u7126\u8f93\u5165\u6846",
  "Find in Pane": "\u5728\u7a97\u683c\u4e2d\u67e5\u627e",
  "Go Back": "\u540e\u9000",
  "Go Forward": "\u524d\u8fdb",
  "Show in folder": "\u5728\u6587\u4ef6\u5939\u4e2d\u6253\u5f00",
  "Open in IDE": "\u5728 IDE \u4e2d\u6253\u5f00",
  "Open Antigravity IDE": "\u6253\u5f00 Antigravity IDE",
  "Open in Cider": "\u5728 Cider \u4e2d\u6253\u5f00",
  "Split Down": "\u5411\u4e0b\u5206\u680f",
  "Split Right": "\u5411\u53f3\u5206\u680f",
  "Remove from Split": "\u4ece\u5206\u680f\u79fb\u9664",
  "Remove From Split": "\u79fb\u51fa\u5206\u680f",
  "Close Other Tabs": "\u5173\u95ed\u5176\u4ed6\u9009\u9879\u5361",
  "Close Tabs to the Left": "\u5173\u95ed\u5de6\u4fa7\u9009\u9879\u5361",
  "Close Tabs to the Right": "\u5173\u95ed\u53f3\u4fa7\u9009\u9879\u5361",
  "Pin Tab": "\u56fa\u5b9a\u9009\u9879\u5361",
  "Unpin Tab": "\u53d6\u6d88\u56fa\u5b9a\u9009\u9879\u5361",
  "Kill Terminal": "\u7ec8\u6b62\u7ec8\u7aef",
  "New Terminal": "\u65b0\u5efa\u7ec8\u7aef",
  "Split Terminal": "\u62c6\u5206\u7ec8\u7aef",
  "Insert in Terminal": "\u63d2\u5165\u5230\u7ec8\u7aef",
  "Terminal: Add to Chat": "\u7ec8\u7aef\uff1a\u6dfb\u52a0\u5230\u5bf9\u8bdd",
  "Terminal: Select All": "\u7ec8\u7aef\uff1a\u5168\u9009\u5185\u5bb9",
  "Delete Permanently": "\u6c38\u4e45\u5220\u9664",
  "Remove": "\u79fb\u9664",
  "Remove from list": "\u4ece\u5217\u8868\u79fb\u9664",
  "Remove from Recent": "\u4ece\u6700\u8fd1\u5217\u8868\u4e2d\u79fb\u9664",
  "Delete Task": "\u5220\u9664\u4efb\u52a1",
  "Delete Skill": "\u5220\u9664\u6280\u80fd",
  "Delete Side Question": "\u5220\u9664\u652f\u7ebf\u63d0\u95ee",
  "Send Now": "\u7acb\u5373\u53d1\u9001",
  "Stop": "\u505c\u6b62",
  "Agent": "\u667a\u80fd\u4f53",
  "Review in Hub": "\u5728\u4e2d\u5fc3\u67e5\u770b",
  "Stop all desktop agents": "\u505c\u6b62\u6240\u6709\u684c\u9762\u667a\u80fd\u4f53"
};

  const ORIG_LABEL_MAP = new WeakMap();
  const PATCHED_ARRAYS = new WeakSet();
  const TRANSLATING_FLAG = Symbol('agyTranslating');

  function translateMainLabel(raw) {
    if (!raw || typeof raw !== 'string') return raw;
    const trimmed = raw.trim();
    if (!trimmed || !/[A-Za-z]/.test(trimmed)) return raw;

    // Strip Windows/Linux accelerator mnemonic '&' for lookup if present
    const noAmp = trimmed.replace(/&([A-Za-z])/g, '$1');
    if (MAIN_DICT[trimmed]) return MAIN_DICT[trimmed];
    if (MAIN_DICT[noAmp]) return MAIN_DICT[noAmp];

    const canon = trimmed.replace(/\u2026/g, '...');
    if (canon !== trimmed && MAIN_DICT[canon]) {
      let hit = MAIN_DICT[canon];
      if (trimmed.endsWith('\u2026') && hit.endsWith('...')) hit = hit.slice(0, -3) + '\u2026';
      return hit;
    }

    let m;
    if ((m = trimmed.match(/^(\d+)\s+agents?\s+running$/i))) {
      return `${m[1]} \u4e2a\u667a\u80fd\u4f53\u8fd0\u884c\u4e2d`;
    }
    if (/^No\s+agents?\s+running$/i.test(trimmed)) {
      return '\u6682\u65e0\u8fd0\u884c\u4e2d\u7684\u667a\u80fd\u4f53';
    }
    if ((m = trimmed.match(/^Open\s+(.+)$/))) {
      return MAIN_DICT[trimmed] || `\u6253\u5f00 ${m[1]}`;
    }
    if ((m = trimmed.match(/^About\s+(.+)$/))) {
      return `\u5173\u4e8e ${m[1]}`;
    }
    if ((m = trimmed.match(/^Hide\s+(.+)$/)) && m[1] !== 'Others') {
      return `\u9690\u85cf ${m[1]}`;
    }
    if ((m = trimmed.match(/^Quit\s+(.+)$/))) {
      return `\u9000\u51fa ${m[1]}`;
    }
    if ((m = trimmed.match(/^SSH:\s*(.+)$/))) {
      return `SSH\uff1a${m[1]}`;
    }
    if ((m = trimmed.match(/^The WSL distro "(.+?)" is no longer installed\.?$/))) {
      return `WSL \u53d1\u884c\u7248 "${m[1]}" \u5df2\u4e0d\u518d\u5b89\u88c5\u3002`;
    }
    if ((m = trimmed.match(/^Version\s+(v?[\d.A-Za-z-]+)$/i))) {
      return `\u7248\u672c ${m[1]}`;
    }
    if ((m = trimmed.match(/^Move to Group:\s*(.+)$/))) {
      return `\u79fb\u52a8\u5230\u5206\u7ec4\uff1a${m[1]}`;
    }
    if ((m = trimmed.match(/^Open Subagent:\s*(.+)$/))) {
      return `\u6253\u5f00\u5b50\u667a\u80fd\u4f53\uff1a${m[1]}`;
    }
    return raw;
  }

  function translateTemplate(template) {
    if (!Array.isArray(template)) return template;
    return template.map((entry) => {
      if (!entry || typeof entry !== 'object') return entry;
      const clone = Object.assign({}, entry);
      if (typeof clone.label === 'string') {
        clone.label = translateMainLabel(clone.label);
      }
      if (Array.isArray(clone.submenu)) {
        clone.submenu = translateTemplate(clone.submenu);
      }
      return clone;
    });
  }

  function wrapMenuItemsFind(items) {
    if (!Array.isArray(items) || PATCHED_ARRAYS.has(items)) return;
    PATCHED_ARRAYS.add(items);
    const origFind = items.find;
    try {
      Object.defineProperty(items, 'find', {
        configurable: true,
        writable: true,
        value: function(pred, thisArg) {
          if (typeof pred !== 'function') return origFind.apply(this, arguments);
          return origFind.call(this, function(it, idx, arr) {
            if (pred.call(thisArg, it, idx, arr)) return true;
            const orig = ORIG_LABEL_MAP.get(it);
            if (orig && it && it.label !== orig) {
              const proxy = Object.create(it, { label: { value: orig, enumerable: true } });
              return pred.call(thisArg, proxy, idx, arr);
            }
            return false;
          }, thisArg);
        }
      });
    } catch (_) {}
  }

  function hookCheckForUpdatesItem(item) {
    if (!item || item.id !== 'check-for-updates' || item.__agyUpdateHooked) return;
    item.__agyUpdateHooked = true;
    try {
      const ownDesc = Object.getOwnPropertyDescriptor(item, 'label');
      let protoDesc = null;
      let cur = Object.getPrototypeOf(item);
      while (!protoDesc && cur) {
        protoDesc = Object.getOwnPropertyDescriptor(cur, 'label');
        cur = Object.getPrototypeOf(cur);
      }
      const desc = (protoDesc && protoDesc.set && protoDesc.get) ? protoDesc : ownDesc;
      if (desc && desc.set && desc.get) {
        Object.defineProperty(item, 'label', {
          configurable: true,
          enumerable: true,
          get() { return desc.get.call(this); },
          set(v) {
            const cn = typeof v === 'string' ? translateMainLabel(v) : v;
            desc.set.call(this, cn);
          }
        });
      } else if (ownDesc && 'value' in ownDesc && ownDesc.configurable !== false) {
        let curVal = ownDesc.value;
        Object.defineProperty(item, 'label', {
          configurable: true,
          enumerable: true,
          get() { return curVal; },
          set(v) { curVal = typeof v === 'string' ? translateMainLabel(v) : v; }
        });
      }
    } catch (_) {}
  }

  function translateMenuInPlace(menu) {
    if (!menu || !Array.isArray(menu.items)) return menu;
    wrapMenuItemsFind(menu.items);
    for (let i = 0; i < menu.items.length; i++) {
      const item = menu.items[i];
      if (!item) continue;
      hookCheckForUpdatesItem(item);
      const curLabel = item.label;
      if (typeof curLabel === 'string' && curLabel.length > 0) {
        if (!ORIG_LABEL_MAP.has(item) && /[A-Za-z]/.test(curLabel)) {
          ORIG_LABEL_MAP.set(item, curLabel);
        }
        const trans = translateMainLabel(curLabel);
        if (trans && trans !== curLabel) {
          try {
            item[TRANSLATING_FLAG] = true;
            item.label = trans;
          } catch (_) {} finally {
            item[TRANSLATING_FLAG] = false;
          }
        }
      }
      if (item.submenu) {
        translateMenuInPlace(item.submenu);
      }
    }
    return menu;
  }

  function translateDialogOptions(opts) {
    if (!opts || typeof opts !== 'object') return opts;
    const out = Object.assign({}, opts);
    if (typeof out.title === 'string') out.title = translateMainLabel(out.title);
    if (typeof out.message === 'string') out.message = translateMainLabel(out.message);
    if (typeof out.detail === 'string') out.detail = translateMainLabel(out.detail);
    if (typeof out.checkboxLabel === 'string') out.checkboxLabel = translateMainLabel(out.checkboxLabel);
    if (Array.isArray(out.buttons)) {
      out.buttons = out.buttons.map((b) => (typeof b === 'string' ? translateMainLabel(b) : b));
    }
    return out;
  }

  function installElectronHooks(electron) {
    if (!electron || electron.__agyHooksInstalled) return;
    electron.__agyHooksInstalled = true;

    // 1. Register Chinese aliases for updater action lookup map if present
    try {
      const updater = require('./updater');
      if (updater && updater.updateActions) {
        for (const key of Object.keys(updater.updateActions)) {
          const cn = translateMainLabel(key);
          if (cn && !(cn in updater.updateActions)) {
            updater.updateActions[cn] = updater.updateActions[key];
          }
        }
      }
    } catch (_) {}

    const Menu = electron.Menu;
    if (Menu) {
      const origBuildFromTemplate = Menu.buildFromTemplate;
      if (typeof origBuildFromTemplate === 'function') {
        Menu.buildFromTemplate = function(template) {
          return origBuildFromTemplate.call(this, translateTemplate(template));
        };
      }

      const origSetApplicationMenu = Menu.setApplicationMenu;
      if (typeof origSetApplicationMenu === 'function') {
        Menu.setApplicationMenu = function(menu) {
          if (menu) translateMenuInPlace(menu);
          return origSetApplicationMenu.call(this, menu);
        };
      }

      if (Menu.prototype) {
        const origInsert = Menu.prototype.insert;
        if (typeof origInsert === 'function') {
          Menu.prototype.insert = function(pos, menuItem) {
            if (menuItem) {
              if (typeof menuItem.label === 'string') {
                if (!ORIG_LABEL_MAP.has(menuItem) && /[A-Za-z]/.test(menuItem.label)) {
                  ORIG_LABEL_MAP.set(menuItem, menuItem.label);
                }
                const cn = translateMainLabel(menuItem.label);
                if (cn && cn !== menuItem.label) {
                  try { menuItem.label = cn; } catch (_) {}
                }
              }
              if (menuItem.submenu) translateMenuInPlace(menuItem.submenu);
            }
            return origInsert.call(this, pos, menuItem);
          };
        }

        const origAppend = Menu.prototype.append;
        if (typeof origAppend === 'function') {
          Menu.prototype.append = function(menuItem) {
            if (menuItem) {
              if (typeof menuItem.label === 'string') {
                if (!ORIG_LABEL_MAP.has(menuItem) && /[A-Za-z]/.test(menuItem.label)) {
                  ORIG_LABEL_MAP.set(menuItem, menuItem.label);
                }
                const cn = translateMainLabel(menuItem.label);
                if (cn && cn !== menuItem.label) {
                  try { menuItem.label = cn; } catch (_) {}
                }
              }
              if (menuItem.submenu) translateMenuInPlace(menuItem.submenu);
            }
            return origAppend.call(this, menuItem);
          };
        }
      }
    }

    const Tray = electron.Tray;
    if (Tray && Tray.prototype) {
      const origSetContextMenu = Tray.prototype.setContextMenu;
      if (typeof origSetContextMenu === 'function') {
        Tray.prototype.setContextMenu = function(menu) {
          if (menu) translateMenuInPlace(menu);
          return origSetContextMenu.call(this, menu);
        };
      }
    }

    const dialog = electron.dialog;
    if (dialog) {
      const origShowMessageBox = dialog.showMessageBox;
      if (typeof origShowMessageBox === 'function') {
        dialog.showMessageBox = function(winOrOpts, maybeOpts) {
          if (maybeOpts !== undefined) {
            return origShowMessageBox.call(this, winOrOpts, translateDialogOptions(maybeOpts));
          }
          return origShowMessageBox.call(this, translateDialogOptions(winOrOpts));
        };
      }
      const origShowMessageBoxSync = dialog.showMessageBoxSync;
      if (typeof origShowMessageBoxSync === 'function') {
        dialog.showMessageBoxSync = function(winOrOpts, maybeOpts) {
          if (maybeOpts !== undefined) {
            return origShowMessageBoxSync.call(this, winOrOpts, translateDialogOptions(maybeOpts));
          }
          return origShowMessageBoxSync.call(this, translateDialogOptions(winOrOpts));
        };
      }
      const origShowErrorBox = dialog.showErrorBox;
      if (typeof origShowErrorBox === 'function') {
        dialog.showErrorBox = function(title, content) {
          return origShowErrorBox.call(this, translateMainLabel(title), translateMainLabel(content));
        };
      }
      for (const fnName of ['showOpenDialog', 'showOpenDialogSync', 'showSaveDialog', 'showSaveDialogSync']) {
        const origFn = dialog[fnName];
        if (typeof origFn === 'function') {
          dialog[fnName] = function(winOrOpts, maybeOpts) {
            if (maybeOpts !== undefined) {
              return origFn.call(this, winOrOpts, translateDialogOptions(maybeOpts));
            }
            return origFn.call(this, translateDialogOptions(winOrOpts));
          };
        }
      }
    }
  }

  try {
    const electron = require('electron');
    installElectronHooks(electron);
  } catch (_) {}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports.__agyMainPatchTest = {
      MAIN_DICT,
      translateMainLabel,
      translateTemplate,
      translateMenuInPlace,
      translateDialogOptions,
      installElectronHooks
    };
  }
})();
