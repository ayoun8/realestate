// Optional passcode lock for this device.
// When a passcode is set, everything Fieldwork saves in this browser (progress,
// contacts, calculator) is encrypted with a key made from the passcode
// (PBKDF2 + AES-GCM). Without the passcode the saved data cannot be read, and
// it cannot be recovered if the passcode is forgotten. The course content
// itself is public information and is not locked.
(() => {
    const STORE = 'fieldwork-v1', LOCK = 'fieldwork-lock';
    let key = null;
    const enc = new TextEncoder(), dec = new TextDecoder();
    const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
    const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    const read = k => { try { return localStorage.getItem(k); } catch { return null; } };
    const write = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); return true; } catch { return false; } };

    async function deriveKey(passcode, salt) {
        const base = await crypto.subtle.importKey('raw', enc.encode(passcode), 'PBKDF2', false, ['deriveKey']);
        return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 250000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    }
    async function seal(obj, salt) {
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(obj)));
        write(LOCK, JSON.stringify({ v: 1, salt: b64(salt), iv: b64(iv), data: b64(data) }));
        write(STORE, null);
    }

    window.fieldworkLock = {
        enabled: () => !!read(LOCK),
        async persist(obj) {
            const box = JSON.parse(read(LOCK));
            if (key && box) await seal(obj, unb64(box.salt));
        },
        async set(passcode, obj) {
            const salt = crypto.getRandomValues(new Uint8Array(16));
            key = await deriveKey(passcode, salt);
            await seal(obj, salt);
        },
        remove(obj) {
            key = null;
            write(LOCK, null);
            write(STORE, JSON.stringify(obj));
        },
        lockNow() { location.reload(); }
    };

    function loadApp() {
        // In the password-protected single-file build, the app code is embedded.
        const embedded = ['bundle-app', 'bundle-tour'].map(id => document.getElementById(id));
        if (embedded[0]) {
            for (const el of embedded) {
                const s = document.createElement('script');
                s.textContent = el.textContent;
                document.body.append(s);
            }
            return;
        }
        for (const src of ['app.js', 'tour.js']) {
            const s = document.createElement('script');
            s.src = src;
            s.async = false;
            document.body.append(s);
        }
    }

    function showLock() {
        const box = JSON.parse(read(LOCK));
        const screen = document.createElement('section');
        screen.className = 'lockscreen';
        screen.setAttribute('role', 'dialog');
        screen.setAttribute('aria-labelledby', 'lockTitle');
        screen.innerHTML = '<div class="lockcard"><h1 id="lockTitle" data-i18n>Enter your passcode</h1>' +
            '<p data-i18n>Your saved progress and contacts on this device are locked.</p>' +
            '<form id="unlockForm"><label class="field"><span data-i18n>Passcode</span><input id="unlockCode" type="password" autocomplete="current-password" required></label>' +
            '<button class="primary" data-i18n>Unlock</button></form><p class="meta" id="unlockMsg" aria-live="polite"></p>' +
            '<details class="moretools"><summary data-i18n>Forgot the passcode?</summary><p data-i18n>The saved data is encrypted and cannot be recovered without the passcode. If you have a backup, you can start over and restore it.</p>' +
            '<button class="secondary" type="button" id="startOver" data-i18n>Erase saved data on this device and start over</button></details></div>';
        document.body.append(screen);
        document.getElementById('app').hidden = true;
        const input = document.getElementById('unlockCode');
        input.focus();
        document.getElementById('unlockForm').onsubmit = async e => {
            e.preventDefault();
            const msg = document.getElementById('unlockMsg');
            msg.textContent = '…';
            try {
                key = await deriveKey(input.value, unb64(box.salt));
                const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(box.iv) }, key, unb64(box.data));
                window.__fieldworkState = dec.decode(plain);
                screen.remove();
                document.getElementById('app').hidden = false;
                loadApp();
            } catch {
                key = null;
                msg.textContent = document.documentElement.lang === 'ko' ? '비밀번호가 맞지 않습니다. 다시 입력해 주십시오.' : 'That passcode didn’t match. Please try again.';
                input.select();
            }
        };
        document.getElementById('startOver').onclick = e => {
            if (e.target.dataset.sure) {
                write(LOCK, null);
                write(STORE, null);
                location.reload();
            } else {
                e.target.dataset.sure = '1';
                e.target.textContent = document.documentElement.lang === 'ko' ? '정말 지우시겠습니까? 다시 누르면 지워집니다' : 'Are you sure? Press again to erase';
            }
        };
        window.fieldworkI18n?.apply(screen);
    }

    if (read(LOCK)) showLock();
    else loadApp();
})();
