# CADENCE — Windows desktop preview (v0.1.0)

**Your music. Your constellation. Your story.**

This is the first test build of CADENCE, an Electron desktop music player. It is intentionally a local-library-first preview so the core experience can be tested before adding account and streaming-service integrations.

## Run it on Windows

1. Install **Node.js LTS** from https://nodejs.org/ (the installer includes npm).
2. Extract this folder somewhere convenient.
3. Open the extracted `cadence` folder in File Explorer.
4. Click the address bar, type `cmd`, and press Enter.
5. Run:

   ```bash
   npm install
   npm start
   ```

CADENCE will open as a desktop app. Use **Library → Add files** or **Scan folder** to import audio from your PC.

## Build a Windows installer

On a Windows PC, from this folder run:

```bash
npm install
npm run dist
```

The installer will be created in `release/` as a Windows setup executable. This source package has not been code-signed.

## What works in this preview

- CADENCE dark, midnight-blue desktop interface
- Import individual local audio files or scan a folder (including subfolders)
- Basic playback, seek, volume, previous/next, shuffle and repeat
- Search and sort the library by title, artist, album or date added
- Favourite tracks and a basic manual queue
- Create playlist containers
- Account Centre preview with local library/favourite/playlist counts and listening-time counter
- Color Vision Mode toggle
- Local browser storage for the preview's library records and preferences
- In-app notices only; no Windows toast notifications are implemented

## Not implemented yet (clearly marked in the app)

Google sign-in and constellation questionnaire; Spotify and YouTube Music account connections; cloud sync and backups; friends/social features; synchronized lyrics providers and lyrics import; full playlist track assignment/editing; Windows media keys/system tray/startup integration; automatic updates; advanced audio output/device controls; album-art metadata extraction and colour-adaptive theming.

## Notes

- CADENCE stores preview library records in local app storage. Imported songs remain in their original folders; CADENCE does not copy or modify the audio files.
- Supported playback formats depend on the codecs available in the Chromium/Electron runtime on the test PC. MP3, WAV, and common AAC/M4A files are the best initial test cases. FLAC/OGG/Opus/WMA/AIFF support can vary.
- Spotify and YouTube Music are not bundled or scraped. Integrations will use supported official mechanisms and service limitations.
- This is an early preview, not a finished release. Please report crashes, layout issues, unsupported formats, and the behaviour you want changed.
