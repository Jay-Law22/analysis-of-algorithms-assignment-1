import { useEffect } from "react";

import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import BackToTop from "./components/BackToTop";

import Overview from "./pages/Overview";
import Algorithms from "./pages/Algorithms";
import AlgorithmDetail from "./pages/AlgorithmDetail";
import Methodology from "./pages/Methodology";
import Results from "./pages/Results";
import Analysis from "./pages/Analysis";
import SiteFooter from "./components/SiteFooter";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <div className="site-shell">

        <Navbar />

        <Routes>

          <Route
            path="/"
            element={<Overview />}
          />

          <Route
            path="/algorithms"
            element={<Algorithms />}
          />

          <Route
            path="/algorithms/:slug"
            element={<AlgorithmDetail />}
          />

          <Route
            path="/methodology"
            element={<Methodology />}
          />

          <Route
            path="/results"
            element={<Results />}
          />

          <Route
            path="/analysis"
            element={<Analysis />}
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

        <BackToTop />

      <SiteFooter />

      </div>

    </BrowserRouter>
  );
}

export default App;