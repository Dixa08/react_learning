interface HeaderProps {
  openCount: number;
  totalCount: number;
}

export default function Header({
  openCount,
  totalCount,
}: HeaderProps) {
  return (
    <header className="header">
      <div>
        <h1>TaskFlow</h1>
        <p>Organize your day, one task at a time.</p>
      </div>

      <div className="task-stats">
        <div className="stat-card">
          <span>Total Tasks</span>
          <strong>{totalCount}</strong>
        </div>

        <div className="stat-card">
          <span>Open Tasks</span>
          <strong>{openCount}</strong>
        </div>

        <div className="stat-card">
          <span>Completed</span>
          <strong>{totalCount - openCount}</strong>
        </div>
      </div>
    </header>
  );
}
