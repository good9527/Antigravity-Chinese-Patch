#!/usr/bin/env bash
# auto_heal.sh - macOS / Linux background auto-healing script for Antigravity-Chinese-Patch
# Zero session disruption (no killall/pkill), 100% offline using local cache

set -e

PATCH_DIR="$HOME/.antigravity-chinese-patch"
LOG_FILE="/tmp/antigravity_patch_autoheal.log"
MARKER="// Antigravity Chinese Localization Patch"
MAIN_MARKER="// Antigravity Chinese Localization Main-Process Patch"

log() {
    local msg="[$(date '+%Y-%m-%d %H:%M:%S')] [AutoHeal] $*"
    echo "$msg" >> "$LOG_FILE" 2>/dev/null || true
    echo "$msg"
}

# 1. Locate app.asar across standard platforms and paths
ASAR_PATH=""
if [[ "$OSTYPE" == "darwin"* ]]; then
    if [ -f "/Applications/Antigravity.app/Contents/Resources/app.asar" ]; then
        ASAR_PATH="/Applications/Antigravity.app/Contents/Resources/app.asar"
    elif [ -f "$HOME/Applications/Antigravity.app/Contents/Resources/app.asar" ]; then
        ASAR_PATH="$HOME/Applications/Antigravity.app/Contents/Resources/app.asar"
    fi
    # Variant installs (Antigravity IDE.app from the 2.x split, bundles left in
    # Downloads/Desktop, Homebrew Caskroom) must not make the daemon exit with
    # "not found" forever while the official updated app stays unpatched.
    if [ -z "$ASAR_PATH" ]; then
        for cand in "/Applications"/Antigravity*.app/Contents/Resources/app.asar \
                    "$HOME/Applications"/Antigravity*.app/Contents/Resources/app.asar \
                    "$HOME/Downloads"/Antigravity*.app/Contents/Resources/app.asar \
                    "$HOME/Desktop"/Antigravity*.app/Contents/Resources/app.asar \
                    /opt/homebrew/Caskroom/antigravity/*/*/Contents/Resources/app.asar \
                    /usr/local/Caskroom/antigravity/*/*/Contents/Resources/app.asar; do
            if [ -f "$cand" ]; then
                ASAR_PATH="$cand"
                break
            fi
        done
    fi
else
    # Linux standard paths
    if [ -f "/opt/Antigravity/resources/app.asar" ]; then
        ASAR_PATH="/opt/Antigravity/resources/app.asar"
    elif [ -f "/usr/lib/antigravity/resources/app.asar" ]; then
        ASAR_PATH="/usr/lib/antigravity/resources/app.asar"
    elif [ -f "$HOME/.local/share/antigravity/resources/app.asar" ]; then
        ASAR_PATH="$HOME/.local/share/antigravity/resources/app.asar"
    fi
fi

if [ -z "$ASAR_PATH" ] || [ ! -f "$ASAR_PATH" ]; then
    log "Antigravity app.asar not found. Exiting."
    exit 0
fi

# 2. Resolve cached patch files & check if both markers are present
PRELOAD_PATCH="$PATCH_DIR/preload.js"
MAIN_PATCH="$PATCH_DIR/main-patch.js"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [ ! -f "$PRELOAD_PATCH" ] && [ -f "$SCRIPT_DIR/../dist/preload.js" ]; then
    PRELOAD_PATCH="$SCRIPT_DIR/../dist/preload.js"
fi
if [ ! -f "$MAIN_PATCH" ] && [ -f "$SCRIPT_DIR/../dist/main-patch.js" ]; then
    MAIN_PATCH="$SCRIPT_DIR/../dist/main-patch.js"
fi

HAS_PRELOAD=false
HAS_MAIN=true
grep -q "$MARKER" "$ASAR_PATH" 2>/dev/null && HAS_PRELOAD=true
if [ -f "$MAIN_PATCH" ]; then
    HAS_MAIN=false
    grep -q "$MAIN_MARKER" "$ASAR_PATH" 2>/dev/null && HAS_MAIN=true
fi

if [ "$HAS_PRELOAD" = true ] && [ "$HAS_MAIN" = true ]; then
    log "app.asar is already patched. Nothing to do."
    exit 0
fi

log "Unpatched or partial official Google update detected at $ASAR_PATH! Re-applying Chinese patch..."

# 3. Validate cached patch code
if [ ! -f "$PRELOAD_PATCH" ]; then
    log "Error: Cached patch file not found ($PRELOAD_PATCH)."
    exit 1
fi

# 4. In-Place Python 3 ASAR Injection (Zero Process Disruption, Atomic Swap, Retry Loop)
python3 - "$ASAR_PATH" "$PRELOAD_PATCH" "$MAIN_PATCH" << 'EOF'
import sys, os, json, struct, time

asar_path = sys.argv[1]
patch_path = sys.argv[2]
main_patch_path = sys.argv[3] if len(sys.argv) > 3 else ""
marker = "// Antigravity Chinese Localization Patch"
main_marker = "// Antigravity Chinese Localization Main-Process Patch"

try:
    with open(patch_path, 'r', encoding='utf-8') as pf:
        patch_full = pf.read()

    if marker in patch_full:
        patch_code = patch_full[patch_full.index(marker):]
    else:
        patch_code = patch_full

    main_patch_code = ""
    if main_patch_path and os.path.exists(main_patch_path):
        with open(main_patch_path, 'r', encoding='utf-8') as mf:
            m_full = mf.read()
        main_patch_code = m_full[m_full.index(main_marker):] if main_marker in m_full else m_full
except Exception as e:
    print(f"Error reading patch code: {e}", file=sys.stderr)
    sys.exit(1)

def patch_entry(f, data_start, entry, m_str, code_str):
    f.seek(data_start + entry['offset'])
    old_txt = f.read(entry['size']).decode('utf-8', errors='ignore')
    if m_str in old_txt:
        old_txt = old_txt.split(m_str)[0].rstrip()
    new_bytes = (old_txt + '\n\n' + code_str).encode('utf-8')
    entry['new_data'] = new_bytes
    entry['node']['size'] = len(new_bytes)
    entry['node'].pop('integrity', None)

max_retries = 5
success = False

for attempt in range(max_retries):
    try:
        with open(asar_path, 'rb') as f:
            header_bytes = f.read(16)
            if len(header_bytes) < 16:
                raise ValueError("ASAR header truncated")
            magic, u2, u3, json_size = struct.unpack('<IIII', header_bytes)
            if magic != 4:
                raise ValueError(f"Invalid ASAR magic: {magic}")

            header_json = f.read(json_size).decode('utf-8')
            header = json.loads(header_json)
            data_start = 8 + u2

            entries = []
            def collect(node, path=''):
                if 'files' in node:
                    for k, v in node['files'].items():
                        collect(v, f'{path}/{k}' if path else k)
                else:
                    is_unpacked = node.get('unpacked', False)
                    offset = int(node.get('offset', 0))
                    size = int(node.get('size', 0))
                    entries.append({
                        'path': path,
                        'node': node,
                        'offset': offset,
                        'size': size,
                        'unpacked': is_unpacked
                    })

            collect(header)
            preload_entry = next((e for e in entries if e['path'].endswith('dist/preload.js') or e['path'].endswith('dist\\preload.js')), None)
            if not preload_entry:
                print("Error: dist/preload.js not found in ASAR", file=sys.stderr)
                sys.exit(1)

            patch_entry(f, data_start, preload_entry, marker, patch_code)

            if main_patch_code:
                main_entry = next((e for e in entries if e['path'] in ('dist/main.js', 'dist\\main.js') or e['path'].endswith('/dist/main.js')), None)
                if main_entry:
                    patch_entry(f, data_start, main_entry, main_marker, main_patch_code)

            entries.sort(key=lambda e: e['offset'])
            cur_offset = 0
            for e in entries:
                if e['unpacked']:
                    continue
                e['node']['offset'] = str(cur_offset)
                cur_offset += len(e.get('new_data', b'')) if 'new_data' in e else e['size']

            new_json_bytes = json.dumps(header, separators=(',', ':')).encode('utf-8')
            new_json_size = len(new_json_bytes)
            padding = (4 - (new_json_size % 4)) % 4
            header_payload = new_json_size + padding

            tmp_out = asar_path + '.autoheal.tmp'
            with open(tmp_out, 'wb') as out:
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

        os.replace(tmp_out, asar_path)
        success = True
        break
    except Exception as ex:
        if attempt == max_retries - 1:
            print(f"Auto-heal patch injection failed: {ex}", file=sys.stderr)
            sys.exit(1)
        time.sleep(0.5)

if success:
    print("Auto-heal in-place injection successful.")
EOF

# macOS: same best-effort quarantine cleanup as install.sh. A bundle swapped
# in by the official updater is signed and quarantined; after app.asar is
# re-patched its seal no longer matches, so clear the attribute (no re-sign).
if [[ "$OSTYPE" == "darwin"* ]]; then
    app_bundle="$(dirname "$(dirname "$(dirname "$ASAR_PATH")")")"
    case "$app_bundle" in
        *.app) xattr -dr com.apple.quarantine "$app_bundle" 2>/dev/null || true ;;
    esac
fi

log "Auto-healing routine finished successfully."
