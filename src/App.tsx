import { Navigate, Route, Routes } from "react-router-dom";
import { SiteLayout } from "./components/SiteLayout";
import { AdminPage } from "./pages/AdminPage";
import { ArticlePage } from "./pages/ArticlePage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { LegalPage } from "./pages/LegalPage";
import { ResourcesPage } from "./pages/ResourcesPage";
import { ServicesPage } from "./pages/ServicesPage";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="servicos" element={<ServicesPage />} />
        <Route path="sobre" element={<AboutPage />} />
        <Route path="recursos" element={<ResourcesPage />} />
        <Route path="contactos" element={<ContactPage />} />
        <Route path="recursos/:slug" element={<ArticlePage />} />
        <Route path="privacidade" element={<LegalPage kind="privacy" />} />
        <Route path="termos" element={<LegalPage kind="terms" />} />
        <Route path="admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
