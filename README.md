# CrossSave

CrossSave is a cross-platform desktop app for keeping game saves in sync between devices, starting with Windows and Linux. Google Drive is the planned cloud storage provider.

> **Beta:** The current app is a UI prototype with sample data. Syncing, Google Drive sign-in, save-folder discovery, and device management are not connected yet. The interface's sync and connection controls are simulated.

## Stack

- **Desktop app:** Tauri 2
- **Backend:** Rust
- **Frontend:** React, TypeScript, and Vite
- **Package manager:** pnpm
- **Development environment:** Nix flake (Linux)

## Development setup

### NixOS

Enter the project's development shell:

```bash
nix develop
```

Then install the frontend dependencies and start the desktop app:

```bash
pnpm install
pnpm tauri dev
```

The dev shell provides Rust, Node.js, pnpm, and the Linux libraries needed by Tauri, including WebKitGTK and GTK.

### Other Linux distributions

Install Rust, Node.js, pnpm, and the Tauri Linux prerequisites for your distribution, then run:

```bash
pnpm install
pnpm tauri dev
```

See the [Tauri prerequisites guide](https://tauri.app/start/prerequisites/) for the required system packages.

### Windows

Install Rust, Node.js, pnpm, and the Windows prerequisites from the [Tauri prerequisites guide](https://tauri.app/start/prerequisites/), then run:

```powershell
pnpm install
pnpm tauri dev
```

## Useful commands

```bash
pnpm dev          # Run the frontend in a browser
pnpm build        # Type-check and build the frontend
pnpm tauri dev    # Run the desktop app in development
pnpm tauri build  # Build a desktop release
```

## Project layout

```text
src/              React frontend and styles
src-tauri/        Rust application and Tauri configuration
flake.nix         Nix development shell
```

## Current prototype

The UI currently includes a mock game library, simulated sync status, device cards, and an add-game dialog. Save locations, cloud sync, and Google Drive authentication will be implemented in later steps.
