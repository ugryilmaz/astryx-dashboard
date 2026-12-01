import {
  createFileRoute,
  Outlet,
  useRouterState,
} from "@tanstack/react-router";
import { Sidebar } from "../components/Sidebar";

const AppLayout = () => {
  const pageTitle = useRouterState({
    select: (state) =>
      state.matches[state.matches.length - 1]?.staticData.title ??
      "Sayfa bulunamadı",
  });

  return (
    <div className="app-layout">
      <aside className="app-sidebar-slot">
        <Sidebar />
      </aside>
      <section className="app-content-panel" aria-labelledby="app-page-title">
        <header className="app-page-header">
          <h1 id="app-page-title">{pageTitle}</h1>
        </header>
        <div className="app-page-content">
          <Outlet />
        </div>
      </section>
    </div>
  );
};

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});
