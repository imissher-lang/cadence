# CADENCE 0.4.0 — Tauri + Rust migration preview

This build keeps the existing CADENCE HTML/CSS/JavaScript interface and replaces the Electron desktop shell with Tauri 2 and a Rust backend.

## Before you start (Windows)

Install these prerequisites:

1. **Rust stable** using rustup: https://www.rust-lang.org/tools/install
2. **Microsoft C++ Build Tools** (Visual Studio Build Tools) with the *Desktop development with C++* workload.
3. **WebView2 Runtime**: https://developer.microsoft.com/microsoft-edge/webview2/
4. **Node.js LTS**: https://nodejs.org/

Restart the terminal after installing Rust and Build Tools. Check the tools:

```powershell
rustc --version
cargo --version
node --version
npm --version
```

## Run CADENCE

Open this folder in PowerShell and run:

```powershell
npm install
npm run tauri dev
```

The first Rust build can take several minutes because Cargo downloads and compiles dependencies.

## Build a Windows installer

```powershell
npm run tauri build
```

The installer will be generated under `src-tauri/target/release/bundle/nsis/`.

## What's migrated in this preview

- Tauri 2 desktop window replaces Electron's BrowserWindow.
- Native file selection uses the Tauri dialog plugin.
- Recursive folder scanning runs in Rust.
- The existing frontend, localStorage library, playlists, and HTML audio playback are retained.
- Original Electron `main.js`, `preload.js`, and `package.json` are preserved in `electron-backup/`.

## Important preview limitations

This is the first migration scaffold, not a completed native audio-engine rewrite. Playback still uses the WebView's HTML audio element and the existing browser-supported codecs. The Rust audio engine, Windows media-key integration, output-device selection, native metadata scanning, and service integrations have not been migrated yet.

If you want to return to the old Electron preview, the original Electron entry files are in `electron-backup/`. The app source itself is kept in `src/`.
