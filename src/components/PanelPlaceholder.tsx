import type { ReactNode } from 'react';

type PanelPlaceholderProps = {
  title: string;
  description?: string;
  minHeight?: number;
  action?: ReactNode;
};

export function PanelPlaceholder({ title, description, minHeight = 240, action }: PanelPlaceholderProps) {
  return (
    <section className="dashboard-card" style={{ minHeight }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="panel-title mb-0">{title}</h4>
        {action}
      </div>
      <div className="placeholder-surface">
        <i className="ri-layout-grid-line" />
        <p className="mb-1">Placeholder ready for integration</p>
        {description && <small>{description}</small>}
      </div>
    </section>
  );
}
