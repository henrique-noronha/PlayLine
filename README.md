<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo-playline.png">
  <img src="docs/logo-playline-light.png" alt="PlayLine" width="320">
</picture>

### Free and open-source TV playout automation

Schedules, plays and manages a broadcast station's programming continuously and automatically.

[![Release](https://img.shields.io/github/v/release/henrique-noronha/PlayLine?color=08c973)](https://github.com/henrique-noronha/PlayLine/releases/latest)
[![Tests](https://github.com/henrique-noronha/PlayLine/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/henrique-noronha/PlayLine/actions/workflows/tests.yml)
[![License: GPLv3](https://img.shields.io/badge/license-GPLv3-blue)](LICENSE)
[![Windows 10/11](https://img.shields.io/badge/Windows-10%20%7C%2011-0078d4)](#getting-started)
[![Python 3.13](https://img.shields.io/badge/Python-3.13-3776ab)](#development)

**[Website](https://playlinetv.com.br/)** · **[Live demo](https://playlinetv.com.br/demo/)** · **[Download](https://playlinetv.com.br/#download)** · **[Português](README.pt-BR.md)**

</div>

![PlayLine interface: control panel, playlist with calculated start times, and media library](docs/InterfacePlayLine.png)

## Why PlayLine

Small public, community and legislative TV stations must stay on air around the clock, yet rarely can afford a commercial playout system or a dedicated engineering team. PlayLine fills that gap:

- **Free and open source.** No license fees, no subscription, auditable by anyone.
- **Built for operators.** Journalists and staff run the station from the interface: Play, Pause, Next and a playlist showing each item's scheduled start time. No command line involved.
- **The signal does not depend on the UI.** The video engine, the server and the interface run as separate processes. If the interface closes or the server restarts, the video stays on air.

PlayLine is in daily production use at a legislative TV station in Brazil.

## Highlights

| Area | What it does |
|---|---|
| **Playlist** | Drag-and-drop scheduling, per-clip in and out points, live start-time calculation, saved playlists and loop mode |
| **Transitions** | CUT or FTB (fade to black), global or per clip, with the next item preloaded for gapless switching |
| **Live sources** | YouTube videos and live streams without downloading, capture cards and HDMI cameras, with automatic reconnection |
| **Graphics** | Up to 2 logos per clip that show and hide automatically, plus a clock, temperature and city overlay |
| **Monitoring** | Real-time program preview, audio meter in dBFS and a volume fader calibrated in dB |
| **Unattended operation** | Resumes after a power outage, reopens the clip if the engine crashes, stalled-clip watchdog, starts with Windows |
| **Remote access** | Operate from any machine on the network through a browser or PlayLine-Client, and upload media with PlayIngest |
| **As-run log** | Every playback recorded, with a most-played ranking and total hours on air |

The interface is available in English, Portuguese and Spanish.

<details>
<summary><b>Full feature list</b></summary>

### Media library
- Automatic thumbnail generation
- Thumbnails and durations are loaded in a queue and cached, with a progress indicator, so the library stays responsive on modest hardware
- Real-time search by name
- Supports MP4, MKV, MXF, MTS, AVI, MOV and more
- Organized by subfolders (Commercials, Programs, Bumpers…)

### Playlist
- Build the schedule by dragging clips from the library, with auto-scroll near the top or bottom of the list
- Reorder, remove and control each item precisely
- **In and out points** per clip without editing the source file
- Live calculation of start time, time remaining and the next clip's expected start
- **Transitions:** CUT or FTB (fade to black), set globally from the playlist header or per clip from the ⚙ menu, with adjustable duration
- The next clip is preloaded in MPV's queue, so switching never shows a black frame
- **Saved playlists:** save, load and duplicate schedules, with **loop** mode for repeating playlists
- Automatic recovery from failed or stalled clips: playback advances with no operator action

### YouTube
- Add YouTube videos or live streams directly to the playlist
- Stream URL resolved automatically with yt-dlp: no download, direct playback
- HLS live streams supported, with automatic reconnection on failure
- The URL is resolved and the stream preloaded while the previous clip plays, so the live stream starts with no wait

### Video input
- Live capture from any connected device: webcam, capture card, HDMI camera
- Automatic device detection through DirectShow
- The device becomes a live item in the playlist, reconnecting automatically if the signal drops
- Preview panel next to the playlist to check the camera or YouTube stream before going on air

### Logo overlays
- Up to 2 logos at once, at the image file's native size
- Independent overlay settings for each playlist item
- Logos turn on and off automatically with each clip, with no manual action

### Clock and weather
- Time, temperature and city overlaid on the video in real time
- **Operator-defined city list** in Settings: search any Brazilian city by name and keep up to 30
- Each city stores its coordinates, so homonymous cities in other states never get mixed up
- Manual temperature for stations with their own weather service
- OpenWeatherMap API integration, with automatic fallback to wttr.in

### Playout log and statistics
- Every playback is logged automatically with date, time and duration
- **Log** tab: chronological list filterable by date
- **Statistics** tab: full most-played ranking, total hours on air and daily playback history

### Real-time preview
- Monitor the program output directly in the interface
- Audio meter in dBFS with peak hold and clip indicator
- Volume fader calibrated in dB (−20 dB to +6 dB)

### Remote access
- Operate from any machine on the network through a browser (`http://<IP>:18000`)
- Or use **PlayLine-Client.exe**, a lightweight app that does not require the server
- Outside the station network, use a VPN (Tailscale, WireGuard, etc.): the server never needs to be exposed to the internet

### PlayIngest
- Separate app (`PlayIngest.exe`) to upload media to the library from any machine on the network
- Enter the server IP, sign in with the same credentials, drag the files and pick the destination subfolder
- Checks free disk space and write permissions before saving

### Languages
- English, Portuguese and Spanish, chosen on first launch and changeable in **Settings > Language**
- English terminology follows the international playout automation standard (Playlist, On Air, Playout Log)
- The chosen language is also the default for other browsers on the network and for the login page

### Settings and security
- **First-run setup wizard:** language, username and password, and library folder. For safety, it can only be completed on the PlayLine machine itself
- Username and password protection (factory default `playline`/`playline`, which the wizard offers to change), also required for WebSocket connections and the companion apps
- Change credentials from the interface after confirming the current ones; the password is stored only as a salted hash (PBKDF2-SHA256)
- Configurable library folder: any folder on the computer, including external drives, with the native Windows folder picker
- Fade-to-black duration between clips
- 8-hour sessions; changing the password signs out every other session

### Unattended operation
- Resumes from where it stopped after a power outage or unexpected restart (continuous checkpoint)
- Reopens the current item automatically if MPV exits mid-playback
- Watchdog for stalled clips and dead live streams, advancing or reconnecting with no operator action
- Server supervisor in the native window
- `install_autostart.bat` in the PlayLine folder: run once as administrator to start PlayLine with Windows

</details>

## Getting started

1. Download the latest `.zip` from [playlinetv.com.br](https://playlinetv.com.br/#download) and extract it to any folder. PlayLine is portable: the database, settings and library live next to `PlayLine.exe`.
2. Copy your videos to the `Biblioteca` folder, or choose another folder in the first-run wizard (you can change it later in **Settings > Library**).
3. Ideally before launching, connect the second monitor or output card: the program output goes there automatically.
4. Run `PlayLine.exe`. On first launch, a wizard asks for the language, a username and password, and the library folder. When it finishes, the control panel opens already signed in.

**Requirements:** Windows 10 or 11 (64-bit), the [Visual C++ Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe) and the [WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/). Both are free and usually already installed.

Want to try it first? The [live demo](https://playlinetv.com.br/demo/) runs the real interface in your browser with sample videos.

## Architecture

PlayLine uses an event-driven architecture with three isolated processes, so a failure in the interface or the server never takes the signal off air.

```mermaid
flowchart LR
    UI["Interface<br/>HTML · CSS · JS"] <-- "WebSocket + HTTP REST" --> SRV["Server<br/>FastAPI · SQLite"]
    SRV <-- "TCP 127.0.0.1:6600<br/>JSON" --> DMN["MPV Daemon<br/>video engine"]
    DMN -- "video output" --> TX(["Broadcast"])
    ING["PlayIngest<br/>optional"] -. "authenticated HTTP" .-> SRV
```

| Process | Role |
|---|---|
| **MPV Daemon** | Owns the video player. A separate process that survives server crashes and restarts |
| **Server** | Playlist engine, authentication, playout log and API. Talks to the daemon over local TCP and to the interface over WebSocket |
| **Interface** | The operator's control panel, opened in a native window (`PlayLine.exe`), a browser (`http://<IP>:18000`) or `PlayLine-Client.exe` |
| **PlayIngest** | An optional, independent fourth process that uploads media through the authenticated API |

**Typical flow:** the operator clicks Next, the interface sends the command over WebSocket, and the playlist engine advances and instructs the daemon over TCP. Since the next clip is already preloaded in MPV, the switch is immediate (CUT) or goes through black (FTB), and every connected interface receives the new state in real time.

**Fault tolerance:**

| Failure | Response |
|---|---|
| Corrupt or missing clip | MPV reports an error and playback skips to the next item |
| Server crash | The daemon keeps playing; the server is relaunched and reconnects |
| MPV exits mid-clip | The current item is reopened automatically |
| Live stream or capture loses signal | Automatic reconnection |
| Power outage | On restart, playout resumes from the checkpoint |

## Development

Prerequisites: Windows, Python 3.13 and `libmpv-2.dll` placed in `backend/`. `ffmpeg.exe` in `backend/` is optional (used for thumbnails, durations and capture). Neither binary is tracked in the repository.

```bash
git clone https://github.com/henrique-noronha/PlayLine.git
cd PlayLine
pip install -r requirements.txt

cd backend
python main.py                              # server + native window (port 18000)
python main.py --server-only --port 18000   # server only; open http://localhost:18000
pytest                                      # run the test suite
```

The interface (`frontend/`) is plain HTML, CSS and JavaScript served as static files: there is no build step and no Node.js. To build the distributable executables (daemon, server, client and PlayIngest), run `build.bat` from the repository root; the output goes to `backend/dist/PlayLine/`.

| Layer | Technology |
|---|---|
| Video engine | MPV + python-mpv |
| Backend | Python 3.13 + FastAPI |
| Persistence | SQLite in WAL mode (playlist, checkpoint, playout log, saved playlists) and `config.json` (credentials, library, transitions, cities, language) |
| Real time | WebSocket, session-authenticated |
| YouTube | yt-dlp, stream resolution without downloading |
| Overlays | Pillow → BGRA → MPV `overlay-add`; FTB through `osd-overlay` (ASS) |
| Authentication | HttpOnly session cookie; passwords hashed with PBKDF2-HMAC-SHA256 |
| Native window | pywebview (WebView2) |
| Distribution | PyInstaller, no Python installation required |

## Academic context

PlayLine was developed as an undergraduate thesis (TCC) in **Computer Science** at the **Federal University of Tocantins (UFT)**, Palmas campus, Brazil, in 2026.

- **Author:** Henrique Noronha Fernandes
- **Advisor:** Prof. Dr. Edeilson Milhomem

Its goal is to make broadcast infrastructure accessible to small TV stations, in regions where free-to-air television is still the main source of information for a large part of the population.

## Contributing

Contributions are welcome through pull requests. Every change is reviewed by the author before it is merged. See [CONTRIBUTING.md](CONTRIBUTING.md) for the guidelines.

Found a security vulnerability? Please do not open a public issue; email **playline.suporte@gmail.com** instead.

## Support

- 📧 **playline.suporte@gmail.com**
- 🌐 **[playlinetv.com.br](https://playlinetv.com.br/)**, including an FAQ
- 🐛 **[GitHub Issues](https://github.com/henrique-noronha/PlayLine/issues)**

## License and trademark

Licensed under the **GNU GPLv3**. See [LICENSE](LICENSE).

The "PlayLine" name and logo are reserved for this project. Forks and derivative works must use their own name and visual identity.

---

<div align="center">

*"The signal must stay on air."*

</div>
