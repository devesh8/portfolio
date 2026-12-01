import { useEffect, useRef, type MouseEvent } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CaseStudyPage } from "@/pages/CaseStudyPage";
import { ContactPage } from "@/pages/ContactPage";
import { DesignPage } from "@/pages/DesignPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PassionPage } from "@/pages/PassionPage";
import { PersonalPage } from "@/pages/PersonalPage";

/** On every route change: start at the top and hand focus to the new page. */
function RouteEffects() {
  const { pathname } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}

function SkipLink() {
  // Handled in JS because hash-based routing owns the URL fragment.
  const skip = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const main = document.getElementById("main");
    main?.focus();
    main?.scrollIntoView();
  };
  return (
    <a
      href="#main"
      onClick={skip}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-5 focus:py-3 focus:font-semibold focus:text-on-inverse"
    >
      Skip to content
    </a>
  );
}

export default function App() {
  return (
    <HashRouter>
      <RouteEffects />
      <div className="flex min-h-screen flex-col">
        <SkipLink />
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          <Routes>
            <Route path="/" element={<PersonalPage />} />
            <Route path="/passion" element={<PassionPage />} />
            <Route path="/design" element={<DesignPage />} />
            <Route path="/design/:slug" element={<CaseStudyPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}
