import { useEffect, useState } from "react";
import {
  NavLink,
  useNavigate,
} from "react-router-dom";

const navigation = [
  {
    label: "Overview",
    path: "/",
  },
  {
    label: "Algorithms",
    path: "/algorithms",
  },
  {
    label: "Methodology",
    path: "/methodology",
  },
  {
    label: "Results",
    path: "/results",
  },
  {
    label: "Analysis",
    path: "/analysis",
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

    useEffect(() => {
  if (menuOpen) {
    document.body.classList.add("menu-open");
  } else {
    document.body.classList.remove("menu-open");
  }

  return () => {
    document.body.classList.remove("menu-open");
  };
}, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleExperiment = () => {
    closeMenu();
    navigate("/results");
  };



  return (
    <>
      <header className="navbar">

        {/* BRAND */}

        <button
          type="button"
          className="brand"
          onClick={() => {
            closeMenu();
            navigate("/");
          }}
        >
          Algorithm Analysis<span> /01</span>
        </button>


        {/* DESKTOP NAVIGATION */}

        <nav
          className="nav-links"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `nav-link ${
                  isActive ? "active" : ""
                }`
              }
            >
              <span className="nav-dot" />

              <span className="nav-text">
                {item.label}
              </span>

              <span className="nav-link-arrow">
                ↗
              </span>
            </NavLink>
          ))}
        </nav>


        {/* DESKTOP ACTION */}

        <button
          type="button"
          className="nav-button"
          onClick={handleExperiment}
        >
          <span>
            Run Experiment
          </span>

          <span className="nav-button-arrow">
            ↗
          </span>
        </button>


        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className={`menu-toggle ${
            menuOpen ? "open" : ""
          }`}
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>

      </header>


      {/* MOBILE DRAWER */}

      <div
        className={`mobile-menu ${
          menuOpen ? "open" : ""
        }`}
      >

        <div className="mobile-menu-inner">

          <div className="mobile-menu-label">
            NAVIGATION 
          </div>

          <nav className="mobile-nav">

            {navigation.map((item, index) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `mobile-nav-link ${
                    isActive ? "active" : ""
                  }`
                }
              >

                <span className="mobile-nav-number">
                  0{index + 1}
                </span>

                <span className="mobile-nav-name">
                  {item.label}
                </span>

                <span className="mobile-nav-arrow">
                  ↗
                </span>

              </NavLink>
            ))}

          </nav>


          <button
            type="button"
            className="mobile-experiment-button"
            onClick={handleExperiment}
          >
            Run Experiment
            <span>↗</span>
          </button>

        </div>

      </div>
    </>
  );
}

export default Navbar;