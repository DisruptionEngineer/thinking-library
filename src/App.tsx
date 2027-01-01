import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ScrollManager } from "./components/ScrollManager";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { Home } from "./pages/Home";
import { Library } from "./pages/Library";
import { PartPage } from "./pages/PartPage";
import { Stacks } from "./pages/Stacks";
import { Specimen } from "./pages/Specimen";
import { About } from "./pages/About";
import { Workbench } from "./pages/Workbench";
import { NotFound } from "./pages/NotFound";

function AppFrame() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div id="top" />
      <ScrollManager />
      <SiteHeader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/library" element={<Library />} />
        <Route path="/parts/:slug" element={<PartPage />} />
        <Route path="/stacks" element={<Stacks />} />
        <Route path="/specimen" element={<Specimen />} />
        <Route path="/about" element={<About />} />
        <Route path="/workbench" element={<Workbench />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <SiteFooter />
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppFrame />
    </BrowserRouter>
  );
}
