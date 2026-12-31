# Aperture

Official public hub for the **Aperture** YouTube browser extension — hosting the [User Guide & Benchmarks](https://6h4n3m.github.io/Aperture-YT/), issue tracker, and prebuilt **Download Companion** binaries.

## User Guide & Support

- **User Guide & Benchmarks:** [6h4n3m.github.io/Aperture-YT](https://6h4n3m.github.io/Aperture-YT/)
- **Bug Reports & Feature Requests:** [GitHub Issues](https://github.com/6h4n3m/Aperture-YT/issues)

## Optional Download Companion

The Download Companion is an **optional** lightweight binary (~750 KB) that bridges Aperture's **Download** popover on Watch and Shorts pages to your local [`yt-dlp`](https://github.com/yt-dlp/yt-dlp) and [`ffmpeg`](https://ffmpeg.org/) installations over standard browser Native Messaging (`stdin`/`stdout`, no open network ports, no telemetry).

Grab the latest build for your platform from the [Releases](https://github.com/6h4n3m/Aperture-YT/releases/latest) page:

| Platform | Architecture | Archive |
| --- | --- | --- |
| Linux | x86_64 (`amd64`) | [`aperture-companion-linux-amd64.tar.gz`](https://github.com/6h4n3m/Aperture-YT/releases/latest/download/aperture-companion-linux-amd64.tar.gz) |
| Linux | ARM64 (`arm64`) | [`aperture-companion-linux-arm64.tar.gz`](https://github.com/6h4n3m/Aperture-YT/releases/latest/download/aperture-companion-linux-arm64.tar.gz) |
| macOS | Apple Silicon (`arm64`) | [`aperture-companion-macos-arm64.tar.gz`](https://github.com/6h4n3m/Aperture-YT/releases/latest/download/aperture-companion-macos-arm64.tar.gz) |
| macOS | Intel (`amd64`) | [`aperture-companion-macos-amd64.tar.gz`](https://github.com/6h4n3m/Aperture-YT/releases/latest/download/aperture-companion-macos-amd64.tar.gz) |
| Windows | x64 (`amd64`) | [`aperture-companion-windows-amd64.zip`](https://github.com/6h4n3m/Aperture-YT/releases/latest/download/aperture-companion-windows-amd64.zip) |

Verify integrity against [`SHA256SUMS.txt`](https://github.com/6h4n3m/Aperture-YT/releases/latest/download/SHA256SUMS.txt).

## Setup

### 1. Prerequisites
Ensure [`yt-dlp`](https://github.com/yt-dlp/yt-dlp) and [`ffmpeg`](https://ffmpeg.org/) are installed and available on your `PATH`.

### 2. Grant Optional Native Messaging Access
In Aperture, click **Download** on any video and follow the prompt to open the **Companion Setup** page, then click **Grant Companion Access**.

### 3. Extract & Register the Native Messaging Manifest
Extract the archive into a permanent folder (do not leave it in a temporary directory), then run the installer command once:

#### Linux / macOS
```bash
# Move to a permanent folder, e.g. ~/.local/bin/
chmod +x aperture-companion
./aperture-companion install
```

#### Windows (PowerShell)
```powershell
# Move to a permanent folder, e.g. %LOCALAPPDATA%\Aperture\
.\aperture-companion.exe install
```

> **Using Chrome, Brave, or Edge?** Copy the exact command from Aperture's **Companion Setup** page — it automatically includes `--chrome-id <your-extension-id>` to register Chromium-based browsers alongside Firefox.

### 4. Verify Connection
Return to Aperture's **Companion Setup** page and click **Check Connection**.

## License

Official compiled binaries distributed here are governed by [EULA.md](EULA.md) (`Copyright (c) 2026 Ahmed Ghanem. All Rights Reserved.`).
