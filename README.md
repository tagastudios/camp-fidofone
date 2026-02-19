# FidoFone®

A real-time peer-to-peer video call application for Camp Canine — enabling pet owners to connect with their dogs remotely. *Don't cage them up, let them run free!*

## Goal

FidoFone enables pet owners to join virtual "rooms" and have live video conversations with staff at Camp Canine, or to simply check on their pets in real time. The core value proposition is **direct peer-to-peer communication** between clients and the facility, powered by WebRTC — no recorded playback, no intermediaries; just live streams between Agora-connected participants.

## Technologies

| Area | Stack |
|------|-------|
| **Frontend** | React 16, Create React App |
| **Real-time** | Agora Web RTC SDK (WebRTC-based P2P video/audio) |
| **Routing** | React Router (HashRouter) |
| **Styling** | Bulma CSS |
| **State / Data** | js-cookie (session/channel), lodash (utilities) |

## Strategy & Architecture

### Room-based model

- Users enter a **channel name** (room identifier) on the home page.
- On join, the channel is stored in cookies and the user is routed to the meeting view.
- All participants sharing the same channel join the same Agora room and see each other in real time.

### Peer-to-peer via Agora

- Video and audio are exchanged **peer-to-peer** between Agora clients using WebRTC under the hood.
- Agora handles signaling, NAT traversal, and media routing.
- Supports multiple participants (grid layout) with controls for mute, video toggle, and display mode.

### Flow

1. **Home** → Enter room name → Join  
2. **Meeting** → Connect to Agora channel → Publish local stream, subscribe to remote streams  
3. **Controls** → Mute/unmute audio, enable/disable video, switch layout, exit

### Demo mode

For portfolio demos and testing without Agora credentials, the room code `test` loads a read-only public video feed instead of joining an Agora call. This is a separate path and does not use the core P2P logic.

## Project structure

```
src/
├── agora.config.js       # Agora App ID (add your own)
├── pages/
│   ├── home/Home.jsx     # Landing, room input, join
│   ├── meeting/          # Video call view
│   └── App.jsx           # Router, routes
├── components/
│   ├── AgoraVideoCall/   # Core P2P meeting UI (Agora SDK integration)
│   └── PublicVideoView/  # Demo mode (read-only feed)
├── assets/
└── utils/
```

## Getting started

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)

### Setup

1. **Get an Agora App ID**  
   Sign up at [agora.io](https://www.agora.io/), create a project, and copy the App ID.

2. **Configure the app**

   Copy `.env.example` to `.env` and add your App ID:

   ```bash
   cp .env.example .env
   ```

   Edit `.env`:

   ```
   REACT_APP_AGORA_APP_ID=your-app-id
   ```

   Never commit `.env` — it contains secrets.

3. **Install and run**

   ```bash
   pnpm install
   pnpm start
   ```

   Open [http://localhost:3000](http://localhost:3000). Enter a room name and click Join to start a call. Multiple devices/tabs with the same room name will connect peer-to-peer.

### Demo mode (no Agora required)

Enter the room code `test` and click Join to view a two-image demo that mimics a video call layout. Replace `Person1.jpg` and `Person2.jpg` in `src/assets/images/` with your own images to customize the demo.

## Build

```bash
pnpm build
```

Produces an optimized build in the `build/` folder.

---

## License

Designed by [Taga Studios](https://tagastudios.com).
