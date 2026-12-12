#!/usr/bin/env bash
# install.sh
# macOS / Linux Universal Installer & Daemon Manager for Antigravity-Chinese-Patch
# Features: Zero Process Disruption + In-Place ASAR Hot Patch + Offline Cache + launchd / systemd Auto-Heal Daemon

set -e

# 1. Parse Command Line Arguments
ACTION="install"
QUIET=false
JSON_OUT=false
CUSTOM_PATH=""
DAEMON_ACTION=""

while [[ $# -gt 0 ]]; do
    case "$1" in
        --install|-i)
            ACTION="install"
            shift
            ;;
        --uninstall|-u)
            ACTION="uninstall"
            shift
            ;;
        --check|-c)
            ACTION="check"
            shift
            ;;
        --restore|-r)
            ACTION="restore"
            shift
            ;;
        --daemon)
            ACTION="daemon"
            DAEMON_ACTION="$2"
            shift 2
            ;;
        --daemon-on)
            ACTION="daemon"
            DAEMON_ACTION="enable"
            shift
            ;;
        --daemon-off)
            ACTION="daemon"
            DAEMON_ACTION="disable"
            shift
            ;;
        --daemon-status)
            ACTION="daemon"
            DAEMON_ACTION="status"
            shift
            ;;
        --quiet|-q|--silent)
            QUIET=true
            shift
            ;;
        --json)
            JSON_OUT=true
            shift
            ;;
        --path|-p)
            CUSTOM_PATH="$2"
            shift 2
            ;;
        *)
            shift
            ;;
    esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CACHE_DIR="$HOME/.antigravity-chinese-patch"
CACHED_PRELOAD="$CACHE_DIR/preload.js"
CACHED_MAIN_PATCH="$CACHE_DIR/main-patch.js"
CACHED_AUTOHEAL="$CACHE_DIR/auto_heal.sh"
PATCH_MARKER="// Antigravity Chinese Localization Patch"
MAIN_PATCH_MARKER="// Antigravity Chinese Localization Main-Process Patch"
REPO_OWNER="good9527"
REPO_NAME="Antigravity-Chinese-Patch"

log() {
    if [ "$QUIET" = false ] && [ "$JSON_OUT" = false ]; then
        echo "$@"
    fi
}

# 2. Smart Path Resolver
find_asar_path() {
    if [ -n "$CUSTOM_PATH" ]; then
        if [ -f "$CUSTOM_PATH/resources/app.asar" ]; then
            echo "$CUSTOM_PATH/resources/app.asar"
            return
        elif [ -f "$CUSTOM_PATH/Contents/Resources/app.asar" ]; then
            echo "$CUSTOM_PATH/Contents/Resources/app.asar"
            return
        elif [ -f "$CUSTOM_PATH" ]; then
            echo "$CUSTOM_PATH"
            return
        fi
    fi

    if [[ "$OSTYPE" == "darwin"* ]]; then
        if [ -f "/Applications/Antigravity.app/Contents/Resources/app.asar" ]; then
            echo "/Applications/Antigravity.app/Contents/Resources/app.asar"
            return
        elif [ -f "$HOME/Applications/Antigravity.app/Contents/Resources/app.asar" ]; then
            echo "$HOME/Applications/Antigravity.app/Contents/Resources/app.asar"
            return
        fi
        # Variant installs the two fixed paths above miss (Antigravity 2.x also
        # ships "Antigravity IDE.app", and bundles are often left in Downloads,
        # on the Desktop, or installed via Homebrew Caskroom). Glob discovery
        # keeps --check and the auto-heal daemon pointed at the real bundle
        # instead of silently reporting "not found" after an official update.
        local cand
        for cand in "/Applications"/Antigravity*.app/Contents/Resources/app.asar \
                    "$HOME/Applications"/Antigravity*.app/Contents/Resources/app.asar \
                    "$HOME/Downloads"/Antigravity*.app/Contents/Resources/app.asar \
                    "$HOME/Desktop"/Antigravity*.app/Contents/Resources/app.asar \
                    /opt/homebrew/Caskroom/antigravity/*/*/Contents/Resources/app.asar \
                    /usr/local/Caskroom/antigravity/*/*/Contents/Resources/app.asar; do
            if [ -f "$cand" ]; then
                echo "$cand"
                return
            fi
        done
    else
        # Linux standard paths
        if [ -f "/opt/Antigravity/resources/app.asar" ]; then
            echo "/opt/Antigravity/resources/app.asar"
            return
        elif [ -f "/usr/lib/antigravity/resources/app.asar" ]; then
            echo "/usr/lib/antigravity/resources/app.asar"
            return
        elif [ -f "$HOME/.local/share/antigravity/resources/app.asar" ]; then
            echo "$HOME/.local/share/antigravity/resources/app.asar"
            return
        fi
    fi
    echo ""
}

ASAR_PATH="$(find_asar_path)"
RESOURCES_DIR=""
BACKUP_ASAR=""

if [ -n "$ASAR_PATH" ]; then
    RESOURCES_DIR="$(dirname "$ASAR_PATH")"
    BACKUP_ASAR="$RESOURCES_DIR/app.asar.bak"
fi

# 3. Offline Cache Synchronizer
sync_offline_cache() {
    mkdir -p "$CACHE_DIR"
    local source_preload="$1"
    local source_main="${2:-}"
    local source_autoheal="${3:-}"
    if [ -n "$source_preload" ] && [ -f "$source_preload" ] && [ "$source_preload" != "$CACHED_PRELOAD" ]; then
        cp "$source_preload" "$CACHED_PRELOAD"
    fi

    if [ -z "$source_main" ] && [ -f "$SCRIPT_DIR/dist/main-patch.js" ]; then
        source_main="$SCRIPT_DIR/dist/main-patch.js"
    fi
    if [ -n "$source_main" ] && [ -f "$source_main" ] && [ "$source_main" != "$CACHED_MAIN_PATCH" ]; then
        cp "$source_main" "$CACHED_MAIN_PATCH"
    fi

    # Sync watcher scripts
    if [ -z "$source_autoheal" ]; then
        if [ -f "$SCRIPT_DIR/watcher/auto_heal.sh" ]; then
            source_autoheal="$SCRIPT_DIR/watcher/auto_heal.sh"
        elif [ -f "$SCRIPT_DIR/auto_heal.sh" ]; then
            source_autoheal="$SCRIPT_DIR/auto_heal.sh"
        fi
    fi
    if [ -n "$source_autoheal" ] && [ -f "$source_autoheal" ] && [ "$source_autoheal" != "$CACHED_AUTOHEAL" ]; then
        cp "$source_autoheal" "$CACHED_AUTOHEAL"
        chmod +x "$CACHED_AUTOHEAL"
    fi
}

# 4. Multi-Mirror CDN Waterfall Downloader
download_cdn_file() {
    local rel_path="$1"
    local dest="$2"
    local timestamp=$(date +%s%N 2>/dev/null || date +%s)
    local mirrors=(
        "https://fastly.jsdelivr.net/gh/$REPO_OWNER/$REPO_NAME@main/$rel_path?t=$timestamp"
        "https://testingcf.jsdelivr.net/gh/$REPO_OWNER/$REPO_NAME@main/$rel_path?t=$timestamp"
        "https://ghfast.top/https://raw.githubusercontent.com/$REPO_OWNER/$REPO_NAME/main/$rel_path?t=$timestamp"
        "https://cdn.jsdelivr.net/gh/$REPO_OWNER/$REPO_NAME@main/$rel_path?t=$timestamp"
        "https://raw.githubusercontent.com/$REPO_OWNER/$REPO_NAME/main/$rel_path?t=$timestamp"
    )

    for url in "${mirrors[@]}"; do
        log "Connecting to mirror: $url ..."
        if curl -fsSL "$url" -o "$dest" --connect-timeout 5 2>/dev/null; then
            if [ -s "$dest" ] && [ $(wc -c < "$dest") -gt 50 ]; then
                log "Successfully downloaded $rel_path from mirror!"
                return 0
            fi
        fi
    done
    return 1
}

download_patch_cdn() {
    download_cdn_file "dist/preload.js" "$1"
}

# 5. Daemon Controller (launchd on macOS, systemd on Linux)
manage_daemon() {
    local cmd="$1"
    mkdir -p "$CACHE_DIR"
    sync_offline_cache "$CACHED_PRELOAD"

    if [[ "$OSTYPE" == "darwin"* ]]; then
        local plist_dir="$HOME/Library/LaunchAgents"
        local plist_file="$plist_dir/com.antigravity.chinese.patch.plist"

        if [ "$cmd" = "enable" ]; then
            # The LaunchAgent execs the cached copy of auto_heal.sh. On the
            # curl | bash path that copy only exists if the CDN download of
            # watcher/auto_heal.sh succeeded; registering an agent that points
            # at a missing file fails silently on every trigger, so verify the
            # cache (sync local copy, else download) before writing the plist.
            if [ ! -f "$CACHED_AUTOHEAL" ]; then
                download_cdn_file "watcher/auto_heal.sh" "$CACHED_AUTOHEAL" || true
            fi
            if [ ! -f "$CACHED_AUTOHEAL" ]; then
                echo "Error: auto_heal.sh is missing from the patch cache ($CACHED_AUTOHEAL); refusing to register a LaunchAgent that can never run." >&2
                return 1
            fi
            chmod +x "$CACHED_AUTOHEAL"

            # Watch the bundle that was actually discovered, not only the two
            # standard locations, and also watch the .app directory itself:
            # Squirrel.Mac replaces the whole bundle via atomic rename, which
            # can detach a kqueue watch on the old Resources inode and lose the
            # WatchPaths trigger entirely. The StartInterval poll below is the
            # backstop for any trigger that is still missed (same role as the
            # 10s heartbeat loop in watcher.ps1 on Windows).
            local watch_paths=""
            if [ -n "$ASAR_PATH" ]; then
                local watch_bundle="$(dirname "$(dirname "$(dirname "$ASAR_PATH")")")"
                watch_paths="        <string>$ASAR_PATH</string>
        <string>$RESOURCES_DIR</string>
        <string>$watch_bundle</string>
"
            fi
            mkdir -p "$plist_dir"
            cat > "$plist_file" << EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.antigravity.chinese.patch</string>
    <key>ProgramArguments</key>
    <array>
        <string>/bin/bash</string>
        <string>-c</string>
        <string>[ -f "$HOME/.antigravity-chinese-patch/auto_heal.sh" ] &amp;&amp; /bin/bash "$HOME/.antigravity-chinese-patch/auto_heal.sh"</string>
    </array>
    <key>WatchPaths</key>
    <array>
${watch_paths}        <string>/Applications/Antigravity.app/Contents/Resources/app.asar</string>
        <string>/Applications/Antigravity.app/Contents/Resources</string>
        <string>$HOME/Applications/Antigravity.app/Contents/Resources/app.asar</string>
        <string>$HOME/Applications/Antigravity.app/Contents/Resources</string>
    </array>
    <key>RunAtLoad</key>
    <true/>
    <key>StartInterval</key>
    <integer>120</integer>
    <key>StandardOutPath</key>
    <string>/tmp/antigravity_patch_autoheal.log</string>
    <key>StandardErrorPath</key>
    <string>/tmp/antigravity_patch_autoheal.err</string>
</dict>
</plist>
EOF
            # launchctl load/unload are deprecated since macOS 10.10 and their
            # failures were previously swallowed with "|| true", so a failed
            # registration still logged "enabled" and no healing ever ran.
            # Use the modern gui-domain bootstrap/bootout, fall back to the
            # legacy commands, and report failure instead of false success.
            local uid="$(id -u)"
            local label="com.antigravity.chinese.patch"
            launchctl bootout "gui/$uid/$label" 2>/dev/null || true
            if launchctl bootstrap "gui/$uid" "$plist_file" 2>/dev/null; then
                launchctl enable "gui/$uid/$label" 2>/dev/null || true
            elif ! launchctl load -w "$plist_file" 2>/dev/null; then
                echo "Error: failed to load LaunchAgent ($plist_file). The patch is applied now, but auto-healing after official updates is NOT active. Re-run with --daemon enable after fixing launchd." >&2
                return 1
            fi
            log "Auto-healing LaunchAgent enabled on macOS (WatchPaths + 120s polling)."
            return 0
        elif [ "$cmd" = "disable" ]; then
            local uid="$(id -u)"
            local label="com.antigravity.chinese.patch"
            launchctl bootout "gui/$uid/$label" 2>/dev/null || launchctl unload "$plist_file" 2>/dev/null || true
            rm -f "$plist_file"
            log "Auto-healing LaunchAgent disabled."
            return 0
        elif [ "$cmd" = "status" ]; then
            local is_loaded=false
            local uid="$(id -u)"
            if launchctl print "gui/$uid/com.antigravity.chinese.patch" >/dev/null 2>&1; then
                is_loaded=true
            elif launchctl list 2>/dev/null | grep -q "com.antigravity.chinese.patch"; then
                is_loaded=true
            elif [ -f "$plist_file" ]; then
                is_loaded=true
            fi
            log "Daemon Status: $(if [ "$is_loaded" = true ]; then echo "ENABLED"; else echo "DISABLED"; fi)"
            [ "$is_loaded" = true ] && return 0 || return 1
        fi
    else
        # Linux systemd user units
        local systemd_dir="$HOME/.config/systemd/user"
        local path_file="$systemd_dir/antigravity-patch.path"
        local service_file="$systemd_dir/antigravity-patch.service"

        if [ "$cmd" = "enable" ]; then
            mkdir -p "$systemd_dir"
            cat > "$path_file" << EOF
[Unit]
Description=Watch Antigravity app.asar for updates

[Path]
PathModified=$HOME/.local/share/antigravity/resources/app.asar
PathModified=/opt/Antigravity/resources/app.asar
PathModified=/usr/lib/antigravity/resources/app.asar
Unit=antigravity-patch.service

[Install]
WantedBy=paths.target
EOF
            cat > "$service_file" << EOF
[Unit]
Description=Antigravity Chinese Patch Auto-Healing Service
After=antigravity-patch.path

[Service]
Type=oneshot
ExecStart=/bin/bash %h/.antigravity-chinese-patch/auto_heal.sh
EOF
            systemctl --user daemon-reload 2>/dev/null || true
            systemctl --user enable --now antigravity-patch.path 2>/dev/null || true
            log "Auto-healing systemd unit enabled on Linux."
            return 0
        elif [ "$cmd" = "disable" ]; then
            systemctl --user disable --now antigravity-patch.path 2>/dev/null || true
            rm -f "$path_file" "$service_file"
            systemctl --user daemon-reload 2>/dev/null || true
            log "Auto-healing systemd unit disabled."
            return 0
        elif [ "$cmd" = "status" ]; then
            local is_active=false
            if systemctl --user is-active --quiet antigravity-patch.path 2>/dev/null; then
                is_active=true
            elif [ -f "$path_file" ]; then
                is_active=true
            fi
            log "Daemon Status: $(if [ "$is_active" = true ]; then echo "ENABLED"; else echo "DISABLED"; fi)"
            [ "$is_active" = true ] && return 0 || return 1
        fi
    fi
}

# 6. Action: Check Diagnostics
invoke_check() {
    local asar_exists=false
    local is_patched=false
    local bak_exists=false
    local daemon_enabled=false
    local version="Unknown"

    if [ -n "$ASAR_PATH" ] && [ -f "$ASAR_PATH" ]; then
        asar_exists=true
        if grep -q "$PATCH_MARKER" "$ASAR_PATH" 2>/dev/null; then
            is_patched=true
        fi
        version=$(python3 -c "
import json, struct, sys
try:
    with open('$ASAR_PATH', 'rb') as f:
        magic, u2, u3, json_size = struct.unpack('<IIII', f.read(16))
        header = json.loads(f.read(json_size).decode('utf-8'))
        pkg_node = header['files']['package.json']
        f.seek(8 + u2 + int(pkg_node['offset']))
        pkg = json.loads(f.read(int(pkg_node['size'])).decode('utf-8'))
        print(pkg.get('version', 'Unknown'))
except:
    print('Unknown')
" 2>/dev/null || echo "Unknown")
    fi

    if [ -n "$BACKUP_ASAR" ] && [ -f "$BACKUP_ASAR" ]; then
        bak_exists=true
    fi

    if [[ "$OSTYPE" == "darwin"* ]]; then
        if [ -f "$HOME/Library/LaunchAgents/com.antigravity.chinese.patch.plist" ]; then
            daemon_enabled=true
        fi
    else
        if [ -f "$HOME/.config/systemd/user/antigravity-patch.path" ]; then
            daemon_enabled=true
        fi
    fi

    local healthy=false
    if [ "$asar_exists" = true ] && [ "$is_patched" = true ] && [ "$bak_exists" = true ]; then
        healthy=true
    fi

    if [ "$JSON_OUT" = true ]; then
        # Bash booleans ("true"/"false") are not Python literals; interpolating
        # them verbatim made --json die with a NameError and empty stdout.
        local py_asar_exists=False py_is_patched=False py_bak_exists=False py_daemon_enabled=False py_healthy=False
        if [ "$asar_exists" = true ]; then py_asar_exists=True; fi
        if [ "$is_patched" = true ]; then py_is_patched=True; fi
        if [ "$bak_exists" = true ]; then py_bak_exists=True; fi
        if [ "$daemon_enabled" = true ]; then py_daemon_enabled=True; fi
        if [ "$healthy" = true ]; then py_healthy=True; fi
        python3 -c "
import json
out = {
    'path': '$ASAR_PATH',
    'asar_exists': $py_asar_exists,
    'version': '$version',
    'is_patched': $py_is_patched,
    'backup_exists': $py_bak_exists,
    'daemon_enabled': $py_daemon_enabled,
    'healthy': $py_healthy
}
print(json.dumps(out))
"
        [ "$healthy" = true ] && exit 0 || exit 1
    fi

    echo "=========================================================="
    echo "     Antigravity Chinese Patch Health Diagnostics         "
    echo "=========================================================="
    echo "  Installation Directory : $(if [ -n "$ASAR_PATH" ]; then echo "$(dirname "$RESOURCES_DIR")"; else echo "NOT FOUND"; fi)"
    echo "  Client Version         : $version"
    echo "  Active ASAR Status     : $(if [ "$is_patched" = true ]; then echo "PATCHED [OK]"; else echo "UNPATCHED / MISSING"; fi)"
    echo "  Original Clean Backup  : $(if [ "$bak_exists" = true ]; then echo "PRESENT [OK]"; else echo "NOT FOUND"; fi)"
    echo "  Auto-Healing Daemon    : $(if [ "$daemon_enabled" = true ]; then echo "ENABLED [OK]"; else echo "DISABLED"; fi)"
    echo "=========================================================="
    echo "  Verdict: $(if [ "$healthy" = true ]; then echo "HEALTHY (100% Operational)"; else echo "ATTENTION REQUIRED"; fi)"
    echo "=========================================================="

    [ "$healthy" = true ] && exit 0 || exit 1
}

# 7. Action: Restore Backup
asar_patch_helper() {
    local mode="$1"
    local asar_in="$2"
    local asar_out="$3"
    local preload_file="${4:-}"
    local main_file="${5:-}"
    python3 - "$mode" "$asar_in" "$asar_out" "$preload_file" "$main_file" << 'EOF'
import sys, os, json, struct, time

mode, asar_in, asar_out, preload_path, main_path = sys.argv[1:6]
preload_marker = "// Antigravity Chinese Localization Patch"
main_marker = "// Antigravity Chinese Localization Main-Process Patch"

preload_code = ""
main_code = ""
if mode != "strip":
    with open(preload_path, 'r', encoding='utf-8') as pf:
        p_full = pf.read()
    preload_code = p_full[p_full.index(preload_marker):] if preload_marker in p_full else p_full
    if main_path and os.path.exists(main_path):
        with open(main_path, 'r', encoding='utf-8') as mf:
            m_full = mf.read()
        main_code = m_full[m_full.index(main_marker):] if main_marker in m_full else m_full

def patch_entry(f, data_start, entry, marker, code, strip_only):
    f.seek(data_start + entry['offset'])
    old_txt = f.read(entry['size']).decode('utf-8', errors='ignore')
    if marker in old_txt:
        old_txt = old_txt.split(marker)[0].rstrip()
    new_txt = old_txt if strip_only else (old_txt + '\n\n' + code)
    new_bytes = new_txt.encode('utf-8')
    entry['new_data'] = new_bytes
    entry['node']['size'] = len(new_bytes)
    entry['node'].pop('integrity', None)

max_retries = 5
patched = False
for attempt in range(max_retries):
    try:
        with open(asar_in, 'rb') as f:
            magic, u2, u3, json_size = struct.unpack('<IIII', f.read(16))
            if magic != 4:
                raise ValueError(f"Invalid ASAR magic: {magic}")
            header = json.loads(f.read(json_size).decode('utf-8'))
            data_start = 8 + u2

            entries = []
            def collect(node, path=''):
                if 'files' in node:
                    for k, v in node['files'].items():
                        collect(v, f'{path}/{k}' if path else k)
                else:
                    entries.append({
                        'path': path,
                        'node': node,
                        'offset': int(node.get('offset', 0)),
                        'size': int(node.get('size', 0)),
                        'unpacked': node.get('unpacked', False)
                    })

            collect(header)
            preload_entry = next((e for e in entries if e['path'].endswith('dist/preload.js') or e['path'].endswith('dist\\preload.js')), None)
            if not preload_entry:
                sys.exit(1)

            strip_only = (mode == "strip")
            patch_entry(f, data_start, preload_entry, preload_marker, preload_code, strip_only)

            if strip_only or main_code:
                main_entry = next((e for e in entries if e['path'] in ('dist/main.js', 'dist\\main.js') or e['path'].endswith('/dist/main.js')), None)
                if main_entry:
                    patch_entry(f, data_start, main_entry, main_marker, main_code, strip_only)

            entries.sort(key=lambda e: e['offset'])
            cur_offset = 0
            for e in entries:
                if e['unpacked']:
                    continue
                e['node']['offset'] = str(cur_offset)
                cur_offset += len(e['new_data']) if 'new_data' in e else e['size']

            new_json_bytes = json.dumps(header, separators=(',', ':')).encode('utf-8')
            new_json_size = len(new_json_bytes)
            padding = (4 - (new_json_size % 4)) % 4
            header_payload = new_json_size + padding

            tmp_asar = asar_out + '.patched.tmp'
            with open(tmp_asar, 'wb') as out:
                out.write(struct.pack('<IIII', 4, header_payload + 8, header_payload + 4, new_json_size))
                out.write(new_json_bytes)
                if padding > 0:
                    out.write(b'\x00' * padding)
                for e in entries:
                    if e['unpacked']:
                        continue
                    if 'new_data' in e:
                        out.write(e['new_data'])
                    else:
                        f.seek(data_start + e['offset'])
                        out.write(f.read(e['size']))

        os.replace(tmp_asar, asar_out)
        patched = True
        break
    except Exception as ex:
        if attempt == max_retries - 1:
            print(f"Error during patching: {ex}", file=sys.stderr)
            sys.exit(1)
        time.sleep(0.5)

if not patched:
    sys.exit(1)
EOF
}

invoke_restore() {
    if [ -n "$ASAR_PATH" ] && [ -n "$BACKUP_ASAR" ] && [ -f "$BACKUP_ASAR" ]; then
        log "Restoring original pristine client binary from backup..."
        cp "$BACKUP_ASAR" "$ASAR_PATH"
        log "Successfully restored original client!"
    elif [ -n "$ASAR_PATH" ] && [ -f "$ASAR_PATH" ]; then
        log "Backup not found; cleanly stripping injected localization markers..."
        asar_patch_helper "strip" "$ASAR_PATH" "$ASAR_PATH"
        log "Successfully stripped localization patches from client!"
    else
        echo "Error: Backup app.asar.bak and active app.asar not found. Cannot restore."
        exit 1
    fi
}

# 8. Action: Uninstall
invoke_uninstall() {
    invoke_restore
    manage_daemon "disable"
    rm -rf "$CACHE_DIR"
    log "Antigravity Chinese Patch completely uninstalled."
}

# 9. Action: Install (In-Place ASAR Hot Patch, Zero Disruption)
invoke_install() {
    log "=========================================================="
    log "   Antigravity Chinese Patch macOS/Linux Universal Tool   "
    log "   (Zero Disruption Hot Patch + Auto-Healing Daemon)      "
    log "=========================================================="
    log ""

    if [ -z "$ASAR_PATH" ]; then
        if [ "$QUIET" = false ]; then
            echo "Antigravity installation not found automatically."
            read -p "Please enter the full path to app.asar: " ASAR_PATH
            RESOURCES_DIR="$(dirname "$ASAR_PATH")"
            BACKUP_ASAR="$RESOURCES_DIR/app.asar.bak"
        fi
    fi

    if [ -z "$ASAR_PATH" ] || [ ! -f "$ASAR_PATH" ]; then
        echo "Error: app.asar not found at '$ASAR_PATH'."
        exit 1
    fi

    log "Target Antigravity ASAR: $ASAR_PATH"

    # Step 1: Backup (strip clean backup if currently patched without .bak)
    local is_patched=false
    if grep -q "$PATCH_MARKER" "$ASAR_PATH" 2>/dev/null; then
        is_patched=true
    fi

    if [ "$is_patched" = false ]; then
        log "Creating pristine backup to app.asar.bak..."
        cp "$ASAR_PATH" "$BACKUP_ASAR"
    else
        if [ ! -f "$BACKUP_ASAR" ]; then
            log "Extracting pristine unpatched backup to app.asar.bak..."
            asar_patch_helper "strip" "$ASAR_PATH" "$BACKUP_ASAR"
        else
            log "Backup app.asar.bak verified."
        fi
    fi

    # Step 2: Obtain patch code (Local package -> Latest CDN -> Offline Cache Fallback)
    local patch_file=""
    local main_patch_file=""
    if [ -f "$SCRIPT_DIR/dist/preload.js" ]; then
        patch_file="$SCRIPT_DIR/dist/preload.js"
        [ -f "$SCRIPT_DIR/dist/main-patch.js" ] && main_patch_file="$SCRIPT_DIR/dist/main-patch.js"
        sync_offline_cache "$patch_file" "$main_patch_file" ""
    else
        local temp_dir=$(mktemp -d 2>/dev/null || mktemp -d -t 'antigravity_patch')
        local dl_preload="$temp_dir/preload.js"
        local dl_main="$temp_dir/main-patch.js"
        local dl_autoheal="$temp_dir/auto_heal.sh"
        log "Downloading latest localization patch from CDN mirrors..."
        if download_patch_cdn "$dl_preload"; then
            local dl_main_ok=""
            local dl_heal_ok=""
            download_cdn_file "dist/main-patch.js" "$dl_main" && dl_main_ok="$dl_main"
            download_cdn_file "watcher/auto_heal.sh" "$dl_autoheal" && dl_heal_ok="$dl_autoheal"
            sync_offline_cache "$dl_preload" "$dl_main_ok" "$dl_heal_ok"
            patch_file="$CACHED_PRELOAD"
            [ -f "$CACHED_MAIN_PATCH" ] && main_patch_file="$CACHED_MAIN_PATCH"
        elif [ -f "$CACHED_PRELOAD" ]; then
            log "CDN unreachable. Falling back to offline cache..."
            patch_file="$CACHED_PRELOAD"
            [ -f "$CACHED_MAIN_PATCH" ] && main_patch_file="$CACHED_MAIN_PATCH"
        fi
        rm -rf "$temp_dir"
    fi

    if [ -z "$patch_file" ] || [ ! -f "$patch_file" ]; then
        echo "Error: Failed to obtain localization patch file."
        exit 1
    fi

    # Step 3: Native In-Place Python ASAR Injection (Zero Process Killing)
    log "Applying zero-disruption in-place ASAR injection..."
    local source_asar="$ASAR_PATH"
    [ -f "$BACKUP_ASAR" ] && source_asar="$BACKUP_ASAR"
    asar_patch_helper "inject" "$source_asar" "$ASAR_PATH" "$patch_file" "$main_patch_file"

    log "In-place ASAR hot patch applied successfully!"

    # macOS: a freshly updated bundle arrives signed and quarantined. On Apple
    # Silicon Gatekeeper can refuse to launch a bundle whose sealed resources
    # (app.asar) changed, which looks like "the patch broke the app". Clearing
    # the quarantine attribute is best-effort and does not re-sign the bundle.
    if [[ "$OSTYPE" == "darwin"* ]]; then
        local app_bundle="$(dirname "$(dirname "$(dirname "$ASAR_PATH")")")"
        case "$app_bundle" in
            *.app) xattr -dr com.apple.quarantine "$app_bundle" 2>/dev/null || true ;;
        esac
    fi

    # Step 4: Enable auto-healing daemon
    manage_daemon "enable" || log "Warning: auto-healing daemon was not enabled (see error above). Re-run: bash install.sh --daemon enable"

    log ""
    log "=========================================================="
    log "   [+] Patch successfully applied! Enjoy Antigravity!     "
    log "   [*] Auto-healing daemon enabled for background updates."
    log "=========================================================="
}

# 10. Main Router
case "$ACTION" in
    check)
        invoke_check
        ;;
    restore)
        invoke_restore
        ;;
    uninstall)
        invoke_uninstall
        ;;
    daemon)
        manage_daemon "$DAEMON_ACTION"
        ;;
    install|*)
        invoke_install
        ;;
esac
