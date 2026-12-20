# AGENTS.md — aturan proyek vtuber-agent

## Stack
Electron + Vite + React + TypeScript (strict). pnpm. Avatar: Canvas/CSS (`image-rendering: pixelated`).
LLM: klien OpenAI-compatible, `LLM_BASE_URL` (default `http://localhost:20128/v1` = 9Router) dan `LLM_API_KEY`.

## Struktur
```
src/main/       proses utama Electron (jendela, hotkey global, IPC)
src/renderer/   UI React, avatar, pengaturan
src/core/       logika murni: mood engine, animasi, audio level (tanpa dependensi Electron)
src/agent/      modul AI opsional (STT, LLM, TTS, tools) — boleh dimatikan penuh
assets/         sprite pixel (PNG) dan manifest karakter
docs/
```

## Aturan arsitektur
- `src/core` dan mode Manual TIDAK boleh bergantung pada `src/agent`. AI = plugin opsional.
- Karakter didefinisikan lewat `assets/character.json` (mood, frame, aksi) agar avatar mudah diganti.
- Semua loop/timer/retry dibatasi (max attempts + backoff); cegah render/effect loop.
- Bersihkan `URL.revokeObjectURL`, listener, dan AudioContext saat unmount.

## UI
- Dilarang `alert/confirm/prompt` native dan kontrol bawaan browser mentah; pakai komponen kustom.
- Ada skeleton, empty state, dan error state yang manusiawi. Dukung Light/Dark, WCAG AA, `prefers-reduced-motion`.
- Ikon: `lucide-react`. Tanpa emoji acak.

## Keamanan
- Jangan commit `.env*`, kunci, atau token. Tool agent: allowlist + konfirmasi aksi berisiko.
- Electron: `contextIsolation: true`, `nodeIntegration: false`, preload sempit, CSP ketat.

## Git
- Commit Bahasa Indonesia, Conventional Commits: `feat(avatar): tambah animasi melambai`.
- Commit kecil per fitur setelah build/test lulus; push berkala.
- Urutan verifikasi: `pnpm test` → `pnpm build`, satu per satu.
