import { PageHeader } from '../components/PageHeader';
import { PanelPlaceholder } from '../components/PanelPlaceholder';

export function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" subtitle="Application preferences" />
      <PanelPlaceholder
        title="System Configuration"
        minHeight={320}
        description="API keys, profile preferences, and system-wide settings can be configured in this section."
      />
    </>
  );
}
