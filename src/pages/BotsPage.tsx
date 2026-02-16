import { PageHeader } from '../components/PageHeader';
import { PanelPlaceholder } from '../components/PanelPlaceholder';

export function BotsPage() {
  return (
    <>
      <PageHeader title="Bots" subtitle="Coming soon" />
      <PanelPlaceholder
        title="Automation Control Center"
        minHeight={320}
        description="Bot orchestration, deployment state, and emergency controls will be available here."
      />
    </>
  );
}
