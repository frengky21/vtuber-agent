# PRD — vtuber-agent

## Visi
Aplikasi desktop VTuber bergaya **PNGTuber pixel-art** yang bisa berjalan dalam dua mode:
- **Manual**: tanpa AI. Mic dan hotkey pengguna menggerakkan avatar.
- **Agent**: avatar terhubung ke LLM (via 9Router, endpoint OpenAI-compatible) dan bisa memakai tool.

Proyek portofolio/belajar, publik, orisinal, berbasis open-source.

## Platform
Windows desktop (Electron, installer `.exe`). Web menyusul (UI yang sama).

## Alur pengguna
1. Buka aplikasi, avatar tampil (redup saat diam).
2. Mode Manual: bicara ke mic, avatar terang dan mulut bergerak. Tekan hotkey untuk ganti mood atau aksi.
3. Mode Agent: bicara, STT, LLM membalas dengan tag `[mood:x]` `[action:y]`, TTS, avatar bereaksi.
4. Pengaturan: mic, hotkey, alamat 9Router + API key, matikan AI.

## Fitur
**MVP (Manual):** avatar pixel, redup/terang mengikuti level audio, kedip otomatis, mood (netral, senang, malu, kaget, sedih, berpikir), aksi kaku stop-motion (melambai, menunjuk layar, tutup mata), hotkey, jendela transparan untuk OBS.
**Lanjutan:** mode Agent (STT, LLM, TTS), tool/MCP, memori, chat Twitch/YouTube, mode web.

## Definition of Done MVP
- Avatar bereaksi terhadap mic dengan latensi < 150 ms.
- 6 mood dan 3 aksi berjalan dengan animasi `steps()`.
- Mode AI dapat dimatikan penuh dan aplikasi tetap berfungsi.
- Installer `.exe` terbuat dan jalan di PC lain.
- `prefers-reduced-motion` dihormati.

## Non-goal
Rigging Live2D, model 3D, voice cloning (untuk MVP).

## Data dan histori
- Sesi chat dan memori: soft delete (`deleted_at`) dengan Restore.
- Audio sementara: hard delete.
- Audit log pemanggilan tool (tool, argumen, hasil, waktu).

## Keamanan
API key di pengaturan lokal terenkripsi/`.env`, tidak masuk Git. Tool agent memakai allowlist; aksi berisiko butuh konfirmasi. Input chat live dianggap tidak tepercaya (prompt injection).
