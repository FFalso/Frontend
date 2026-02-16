type StatCardProps = {
  icon: string;
  title: string;
  value: string;
  delta: string;
};

export function StatCard({ icon, title, value, delta }: StatCardProps) {
  return (
    <article className="dashboard-card h-100">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <span className="stat-label">{title}</span>
        <div className="stat-icon">
          <i className={icon} />
        </div>
      </div>
      <h3 className="stat-value mb-1">{value}</h3>
      <p className="stat-delta mb-0">{delta}</p>
    </article>
  );
}
