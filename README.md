# Trading Dashboard Frontend (UI Scaffold)

Frontend base para una app de **Trading Dashboard personal** con estilo dark admin, construido con React + TypeScript + Vite.

## Stack

- React 18 + TypeScript
- Vite
- React Router
- Bootstrap 5
- Remix Icons

## Arranque local

```bash
npm install
npm run dev
```

La app correrá en `http://localhost:5173` por defecto.

## Variables de entorno

Crea un archivo `.env` a partir de `.env.example`:

```bash
cp .env.example .env
```

Configura:

```env
VITE_API_BASE_URL=http://localhost:8000
```

## Estructura de carpetas

```txt
src/
  components/
    PageHeader.tsx
    PanelPlaceholder.tsx
    StatCard.tsx
  layout/
    AppLayout.tsx
    Sidebar.tsx
    Topbar.tsx
  pages/
    BacktestingPage.tsx
    BotsPage.tsx
    DashboardPage.tsx
    DataPage.tsx
    SettingsPage.tsx
  services/
    api.ts
  styles/
    theme.css
  main.tsx
  router.tsx
```

## Routing actual

- `/` Dashboard
- `/backtesting` Backtesting
- `/data` Data / Autodata
- `/bots` Bots (placeholder / coming soon)
- `/settings` Settings

## Dónde conectar luego con backend Python

- Archivo base para API: `src/services/api.ts`.
- Ya incluye `getHealth()` y helper para llamadas GET.
- Extiende este módulo con métodos como `getBacktests`, `runBacktest`, `getBots`, etc.
- Consumir esos métodos en cada página (`src/pages/*`) usando hooks (`useEffect`, React Query, etc.) cuando se active la integración real.

## Notas UI

- Tema dark por defecto con variables CSS en `src/styles/theme.css`.
- Layout admin con sidebar + topbar + contenido principal responsive.
- Sidebar colapsable en móvil y navegación preparada para crecimiento de módulos.
