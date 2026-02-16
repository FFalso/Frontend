import { PageHeader } from '../components/PageHeader';
import { PanelPlaceholder } from '../components/PanelPlaceholder';

export function BacktestingPage() {
  return (
    <>
      <PageHeader title="Backtesting" subtitle="Configure your strategy and review results" />
      <div className="row g-3">
        <div className="col-12 col-xl-5">
          <PanelPlaceholder
            title="Parameters"
            minHeight={340}
            description="Inputs for symbols, timeframes, risk rules, and strategy settings will be added here."
            action={
              <button type="button" className="btn btn-primary btn-sm" disabled>
                Run Backtest
              </button>
            }
          />
        </div>
        <div className="col-12 col-xl-7">
          <PanelPlaceholder
            title="Results"
            minHeight={340}
            description="Metrics, trades table, and equity analytics will be rendered in this panel."
          />
        </div>
      </div>
    </>
  );
}
