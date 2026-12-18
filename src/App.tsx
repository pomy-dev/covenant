import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DefaultProviders } from "./components/providers/default.tsx";
import { RootErrorBoundary } from "./components/root-error-boundary.tsx";
import AppLayout from "./components/app-layout.tsx";
import AuthCallback from "./pages/auth/Callback.tsx";
import Index from "./pages/Index.tsx";
import DiscoverPage from "./pages/discover/page.tsx";
import MemberProfilePage from "./pages/member-profile/page.tsx";
import FeedPage from "./pages/feed/page.tsx";
import MessagesPage from "./pages/messages/page.tsx";
import EventsPage from "./pages/events/page.tsx";
import NotFound from "./pages/NotFound.tsx";

export default function App() {
  return (
    <DefaultProviders>
      <RootErrorBoundary>
        <BrowserRouter>
          <Routes>
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route element={<AppLayout />}>
              <Route path="/" element={<Index />} />
              <Route path="/discover" element={<DiscoverPage />} />
              <Route path="/members/:id" element={<MemberProfilePage />} />
              <Route path="/feed" element={<FeedPage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/events" element={<EventsPage />} />
            </Route>
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </RootErrorBoundary>
    </DefaultProviders>
  );
}
