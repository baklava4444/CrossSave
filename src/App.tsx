import { useMemo, useState } from "react";
import "./App.css";

type Game = {
  id: string;
  name: string;
  subtitle: string;
  color: string;
  icon: string;
  path: string;
  synced: string;
  size: string;
  status: "synced" | "attention";
};

const initialGames: Game[] = [
  {
    id: "stardew",
    name: "Stardew Valley",
    subtitle: "ConcernedApe",
    color: "mint",
    icon: "SV",
    path: "~/.config/StardewValley/Saves",
    synced: "12 minutes ago",
    size: "18.4 MB",
    status: "synced",
  },
  {
    id: "hades",
    name: "Hades II",
    subtitle: "Supergiant Games",
    color: "rose",
    icon: "H2",
    path: "~/.config/Hades II",
    synced: "Yesterday, 8:42 PM",
    size: "6.2 MB",
    status: "attention",
  },
  {
    id: "hollow",
    name: "Hollow Knight",
    subtitle: "Team Cherry",
    color: "blue",
    icon: "HK",
    path: "~/.config/unity3d/Team Cherry",
    synced: "Jun 12, 2025",
    size: "2.8 MB",
    status: "synced",
  },
];

function Icon({
  name,
  size = 18,
}: {
  name: string;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  const shapes: Record<string, React.ReactNode> = {
    grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
    activity: <><path d="M3 12h4l2.2-6 4.1 12 2.2-6H21" /><path d="M4 4h.01M20 20h.01" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" transform="translate(-1 -1) scale(.96)" /></>,
    cloud: <><path d="M7.5 18.5h9a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6-1.1 4.6 4.6 0 0 0 1.2 9.1Z" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
    sync: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    more: <><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" /></>,
    folder: <><path d="M3.5 6.5h6l2 2h9v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z" /><path d="M3.5 9h17" /></>,
    desktop: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    warning: <><path d="M10.3 4.2 2.7 17.3A1.8 1.8 0 0 0 4.3 20h15.4a1.8 1.8 0 0 0 1.6-2.7L13.7 4.2a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4m0 3h.01" /></>,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  };

  return <svg {...common}>{shapes[name] ?? shapes.grid}</svg>;
}

function App() {
  const [games, setGames] = useState(initialGames);
  const [selectedId, setSelectedId] = useState(initialGames[0].id);
  const [activePage, setActivePage] = useState("Library");
  const [query, setQuery] = useState("");
  const [connected, setConnected] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [showAddGame, setShowAddGame] = useState(false);
  const [newGameName, setNewGameName] = useState("");

  const selectedGame = games.find((game) => game.id === selectedId) ?? games[0];
  const filteredGames = useMemo(
    () => games.filter((game) => game.name.toLowerCase().includes(query.toLowerCase())),
    [games, query],
  );

  function syncNow() {
    if (syncing) return;
    setSyncing(true);
    window.setTimeout(() => {
      setSyncing(false);
      setGames((current) =>
        current.map((game) =>
          game.id === selectedId ? { ...game, status: "synced", synced: "Just now" } : game,
        ),
      );
    }, 1100);
  }

  function addGame(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = newGameName.trim();
    if (!name) return;
    const id = `game-${Date.now()}`;
    const game: Game = {
      id,
      name,
      subtitle: "Custom game",
      color: "violet",
      icon: name.slice(0, 2).toUpperCase(),
      path: "~/Games/saves",
      synced: "Not synced yet",
      size: "—",
      status: "synced",
    };
    setGames((current) => [...current, game]);
    setSelectedId(id);
    setNewGameName("");
    setShowAddGame(false);
    setActivePage("Library");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div>
            <div className="brand-name">cross<span>save</span></div>
            <div className="brand-caption">YOUR SAVES, IN SYNC</div>
          </div>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {[
            { label: "Library", icon: "grid" },
            { label: "Activity", icon: "activity" },
          ].map((item) => (
            <button
              className={`nav-item ${activePage === item.label ? "active" : ""}`}
              key={item.label}
              onClick={() => setActivePage(item.label)}
            >
              <Icon name={item.icon} size={17} />
              <span>{item.label}</span>
              {item.label === "Activity" && <span className="nav-count">3</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-section-heading">
          <span>YOUR GAMES</span>
          <button className="icon-button tiny" aria-label="Add game" onClick={() => setShowAddGame(true)}>
            <Icon name="plus" size={16} />
          </button>
        </div>
        <label className="game-search">
          <Icon name="search" size={15} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a game..." />
          <kbd>⌘ K</kbd>
        </label>
        <div className="game-list">
          {filteredGames.map((game) => (
            <button
              className={`game-nav-item ${selectedId === game.id && activePage === "Library" ? "selected" : ""}`}
              key={game.id}
              onClick={() => {
                setSelectedId(game.id);
                setActivePage("Library");
              }}
            >
              <span className={`game-avatar ${game.color}`}>{game.icon}</span>
              <span className="game-nav-name">{game.name}</span>
              <span className={`game-dot ${game.status === "attention" ? "needs-attention" : ""}`} />
            </button>
          ))}
          {filteredGames.length === 0 && <div className="no-results">No games found</div>}
        </div>
        <button className="add-game-link" onClick={() => setShowAddGame(true)}>
          <span className="add-game-plus"><Icon name="plus" size={15} /></span>
          Add a game
        </button>

        <div className="sidebar-spacer" />
        <div className="drive-card">
          <div className="drive-card-top">
            <div className="drive-icon"><Icon name="cloud" size={17} /></div>
            <span className={`connection-dot ${connected ? "" : "offline"}`} />
          </div>
          <div className="drive-title">{connected ? "Drive connected" : "Drive disconnected"}</div>
          <div className="drive-subtitle">{connected ? "alex.morgan@gmail.com" : "Connect to keep saves safe"}</div>
          <button className="drive-action" onClick={() => setConnected((value) => !value)}>
            {connected ? "Manage connection" : "Connect Google Drive"}
            <Icon name="arrow" size={13} />
          </button>
        </div>
        <button className={`nav-item settings-link ${activePage === "Settings" ? "active" : ""}`} onClick={() => setActivePage("Settings")}>
          <Icon name="settings" size={17} />
          <span>Settings</span>
        </button>
        <div className="profile-row">
          <div className="profile-avatar">AM</div>
          <div className="profile-info"><strong>Alex Morgan</strong><span>Personal workspace</span></div>
          <button className="icon-button profile-more" aria-label="More profile options"><Icon name="more" size={18} /></button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" size={14} /><strong>{activePage}</strong></div>
          <div className="topbar-right">
            <div className="sync-state"><span className="live-dot" /> All changes saved</div>
            <button className="help-button" aria-label="Help">?</button>
          </div>
        </header>

        {activePage === "Library" && selectedGame ? (
          <div className="page-content">
            <div className="welcome-row">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> YOUR SAVE LIBRARY</div>
                <h1>Good saves.<br /><span>Good vibes.</span></h1>
                <p className="page-intro">Your worlds are right where you left them.</p>
              </div>
              <div className="hero-art" aria-hidden="true">
                <div className="orbit orbit-one" /><div className="orbit orbit-two" />
                <div className="hero-orb"><span className="orb-wave">∿</span><i /></div>
                <div className="spark spark-a">✳</div><div className="spark spark-b">✦</div>
                <div className="art-label">SYNC<br />WAVE</div>
              </div>
            </div>

            <section className="sync-banner">
              <div className="banner-icon"><Icon name={connected ? "cloud" : "warning"} size={21} /></div>
              <div className="banner-copy">
                <strong>{connected ? "Your saves are in tune" : "Reconnect Google Drive"}</strong>
                <span>{connected ? "Google Drive is ready. Your latest changes are safely backed up." : "Connect your Drive account to back up your game saves."}</span>
              </div>
              <div className="banner-status"><span className={`status-pulse ${connected ? "" : "offline"}`} />{connected ? "CONNECTED" : "OFFLINE"}</div>
              <button className="banner-button" onClick={() => connected ? syncNow() : setConnected(true)}>
                {syncing ? <><span className="button-spinner" /> Syncing</> : connected ? "Sync all" : "Connect"}
                {!syncing && <Icon name="arrow" size={14} />}
              </button>
            </section>

            <div className="section-heading">
              <div><h2>Your games</h2><p>{games.length} games keeping their place</p></div>
              <button className="text-button" onClick={() => setShowAddGame(true)}><Icon name="plus" size={16} /> Add game</button>
            </div>

            <div className="dashboard-grid">
              <section className="game-detail-card">
                <div className="game-card-heading">
                  <div className={`large-game-avatar ${selectedGame.color}`}>{selectedGame.icon}<span className="avatar-glint" /></div>
                  <div className="game-title-block">
                    <div className="game-developer">{selectedGame.subtitle}</div>
                    <h2>{selectedGame.name}</h2>
                  </div>
                  <button className="icon-button card-menu" aria-label="Game options"><Icon name="more" size={19} /></button>
                </div>
                <div className="game-card-divider" />
                <div className="save-location-label"><Icon name="folder" size={15} /> SAVE LOCATION</div>
                <div className="save-path" title={selectedGame.path}>{selectedGame.path}<button className="path-action" aria-label="Open save location"><Icon name="arrow" size={14} /></button></div>
                <div className="game-metrics">
                  <div className="metric">
                    <span className="metric-label">LAST SYNC</span>
                    <strong><span className={`mini-status ${selectedGame.status}`} />{syncing ? "Syncing now..." : selectedGame.synced}</strong>
                  </div>
                  <div className="metric">
                    <span className="metric-label">SAVE DATA</span>
                    <strong>{selectedGame.size}</strong>
                  </div>
                  <div className="metric">
                    <span className="metric-label">SYNC STATUS</span>
                    <strong className={selectedGame.status === "attention" ? "attention-text" : ""}>
                      {selectedGame.status === "attention" ? <><Icon name="warning" size={14} /> Needs review</> : <><Icon name="check" size={14} /> Up to date</>}
                    </strong>
                  </div>
                </div>
                <div className="game-card-actions">
                  <button className="primary-button" onClick={syncNow} disabled={syncing}>
                    <Icon name="sync" size={16} /> {syncing ? "Syncing..." : "Sync now"}
                  </button>
                  <button className="secondary-button"><Icon name="folder" size={16} /> Manage save</button>
                </div>
              </section>

              <section className="devices-card">
                <div className="panel-heading"><div><h3>Across your devices</h3><p>Save files, wherever you play.</p></div><button className="icon-button" aria-label="Device options"><Icon name="more" size={18} /></button></div>
                <div className="device-row">
                  <div className="device-icon current-device"><Icon name="desktop" size={18} /></div>
                  <div className="device-copy"><strong>Linux desktop</strong><span>This device · Online now</span></div>
                  <span className="device-online" />
                </div>
                <div className="device-row">
                  <div className="device-icon"><Icon name="desktop" size={18} /></div>
                  <div className="device-copy"><strong>Windows PC</strong><span>Last seen 2 hours ago</span></div>
                  <span className="device-check"><Icon name="check" size={13} /></span>
                </div>
                <div className="device-tip"><span className="tip-spark">✦</span><span><strong>Pick up where you left off</strong><br />Your latest save is ready on both devices.</span></div>
                <button className="manage-devices">Manage devices <Icon name="arrow" size={14} /></button>
              </section>
            </div>

            <section className="activity-strip">
              <div className="activity-symbol"><Icon name="sync" size={16} /></div>
              <div className="activity-copy"><strong>Stardew Valley synced</strong><span>Linux desktop → Google Drive</span></div>
              <span className="activity-time">12 min ago</span>
              <button className="activity-view" onClick={() => setActivePage("Activity")}>View activity <Icon name="chevron" size={14} /></button>
            </section>
            <footer className="page-footer"><span>Made for the long way home <b>✳</b></span><span>CrossSave beta <i>0.1.0</i></span></footer>
          </div>
        ) : (
          <div className="placeholder-page">
            <div className="eyebrow"><span className="eyebrow-line" /> CROSSSAVE BETA</div>
            <h1>{activePage}</h1>
            <div className="placeholder-card">
              {activePage === "Activity" ? <><div className="placeholder-icon"><Icon name="activity" size={23} /></div><h2>Your sync history is warming up</h2><p>Recent save transfers will show up here once sync is connected to your games.</p><button className="primary-button" onClick={() => setActivePage("Library")}>Back to library <Icon name="arrow" size={15} /></button></> : <><div className="placeholder-icon"><Icon name="settings" size={23} /></div><h2>Settings are coming soon</h2><p>This beta is focused on getting your saves safely between devices.</p><button className="primary-button" onClick={() => setActivePage("Library")}>Back to library <Icon name="arrow" size={15} /></button></>}
            </div>
          </div>
        )}
      </main>

      {showAddGame && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setShowAddGame(false)}>
          <form className="add-game-modal" onSubmit={addGame}>
            <div className="modal-top"><div className="modal-icon"><Icon name="plus" size={19} /></div><button type="button" className="icon-button" aria-label="Close dialog" onClick={() => setShowAddGame(false)}><Icon name="close" size={17} /></button></div>
            <h2>Add a game</h2>
            <p>Add a game to your library. You can configure its save folder in a later step.</p>
            <label className="modal-label" htmlFor="game-name">GAME NAME</label>
            <input id="game-name" autoFocus value={newGameName} onChange={(event) => setNewGameName(event.target.value)} placeholder="e.g. Celeste" />
            <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowAddGame(false)}>Cancel</button><button type="submit" className="primary-button" disabled={!newGameName.trim()}>Add to library <Icon name="arrow" size={14} /></button></div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
