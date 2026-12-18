import { Outlet } from "react-router-dom";
import AppHeader from "./app-header.tsx";
import AppFooter from "./app-footer.tsx";

export default function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  );
}
