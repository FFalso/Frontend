import { PageHeader } from '../components/PageHeader';
import { PanelPlaceholder } from '../components/PanelPlaceholder';
import { StatCard } from '../components/StatCard';

const stats = [
  { title: 'Total Equity', value: '$00,000', delta: '+0.00% today', icon: 'ri-wallet-3-line' },
  { title: 'Active Strategies', value: '00', delta: 'No strategies running', icon: 'ri-cpu-line' },
  { title: 'Signals Today', value: '00', delta: 'Awaiting market events', icon: 'ri-flashlight-line' },
  { title: 'Win Rate', value: '0.0%', delta: 'Backtest pending', icon: 'ri-trophy-line' },
];

export function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" subtitle="Overview" />

      <section className="row g-3 mb-3">
        {stats.map((item) => (
          <div className="col-12 col-md-6 col-xl-3" key={item.title}>
            <StatCard {...item} />
          </div>
        ))}
      </section>

      <PanelPlaceholder
        title="Equity Curve / Chart"
        minHeight={360}
        description="A chart component will be connected here once market and strategy data is wired in."
      />
    </>
  );
}
