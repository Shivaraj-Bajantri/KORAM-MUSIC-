# KORAM MUSIC — mobile-first web + Android starter

This project is a responsive music-app frontend that can be installed as a PWA and packaged as an Android APK using a cloud build.

## Features in this starter
- Responsive dark KORAM MUSIC interface
- Home, Search, Library and Artist Studio views
- Demo catalogue with Mr_Koram_Official tracks
- Player controls and HTML audio playback integration
- PWA manifest and service worker
- Capacitor configuration and GitHub Actions workflow for a debug APK

## Mobile-only website setup
1. On your Android phone, open https://github.com and create an account.
2. Create a new public repository named `koram-music`.
3. Upload all files and folders from this project ZIP. Keep folder paths exactly as shown.
4. Open https://vercel.com/ and sign in with GitHub.
5. Import the `koram-music` repository. Vercel should detect Vite. Use build command `npm run build` and output directory `dist`.
6. Deploy. Open the generated HTTPS website in Chrome.
7. Chrome menu (⋮) → Add to Home screen / Install app.

## Mobile-only Android APK build
1. Push the project to GitHub on the `main` branch.
2. Open repository → Actions.
3. Select `Build KORAM MUSIC Android APK`.
4. Tap `Run workflow` if it has not run automatically.
5. When complete, open the workflow run and download the `koram-music-debug-apk` artifact.
6. Extract the downloaded artifact ZIP and install `app-debug.apk` on your Android phone. Allow installs from that source if Android asks.

The workflow creates a debug APK for testing. A production Play Store release needs a signed release build, app privacy disclosures, store listing, and developer registration. iOS App Store packaging/signing requires Apple tooling/account and is not produced by this Android workflow.

## Enable audio
In `src.js`, each track has a `url` field. Replace the empty string with an HTTPS URL to an audio file you own or are licensed to stream. Example:
`url: "https://your-domain.example/audio/song.mp3"`
Do not paste private storage keys into frontend code. Use signed URLs or a secure backend.

## Important production work still required
This is an MVP frontend scaffold, not a complete Spotify-scale service. It has no backend accounts, persistent likes/playlists, secure artist upload pipeline, moderation, search index, subscriptions, ads, royalty reporting or licensing system. Obtain explicit streaming rights for third-party music before making it available.
