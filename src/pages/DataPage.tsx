import { PageHeader } from '../components/PageHeader';
import { PanelPlaceholder } from '../components/PanelPlaceholder';

export function DataPage() {
  return (
    <>
      <PageHeader title="Data / Autodata" subtitle="Market feeds and ingestion pipelines" />
      <PanelPlaceholder
        title="Data Providers"
        minHeight={320}
        description="Connect exchange feeds, ETL schedules, and storage health indicators in this view."
      />
    </>
  );
}
