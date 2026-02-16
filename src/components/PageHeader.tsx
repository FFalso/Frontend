type PageHeaderProps = {
  title: string;
  subtitle?: string;
};

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="mb-4">
      <h2 className="page-title mb-1">{title}</h2>
      {subtitle && <p className="page-subtitle mb-0">{subtitle}</p>}
    </div>
  );
}
