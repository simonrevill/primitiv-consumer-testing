import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SiteLayout } from "./layout/SiteLayout";
import { Home } from "./pages/Home";
import { Plans } from "./pages/Plans";
import { About } from "./pages/About";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <SiteLayout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </SiteLayout>
  );
}

export default App;
