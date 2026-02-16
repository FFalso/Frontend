type TopbarProps = {
  onToggleSidebar: () => void;
};

export function Topbar({ onToggleSidebar }: TopbarProps) {
  return (
    <header className="topbar px-3 px-md-4 py-3">
      <div className="d-flex align-items-center gap-2">
        <button className="btn btn-icon d-lg-none" onClick={onToggleSidebar} aria-label="Toggle sidebar">
          <i className="ri-menu-line" />
        </button>
        <div className="searchbox">
          <i className="ri-search-line" />
          <input type="text" placeholder="Search anything..." aria-label="Search" />
        </div>
      </div>

      <div className="d-flex align-items-center gap-2">
        <button className="btn btn-icon" aria-label="Notifications">
          <i className="ri-notification-3-line" />
        </button>
        <button className="btn btn-icon" aria-label="Messages">
          <i className="ri-mail-line" />
        </button>
        <button className="btn btn-icon" aria-label="Theme">
          <i className="ri-moon-line" />
        </button>
      </div>
    </header>
  );
}
