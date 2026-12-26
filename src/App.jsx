
import { useEffect, useRef, useState } from "react";
import AuthPage from "./pages/AuthPage.jsx";
import Dashboard from "./pages/DashboardMvp.jsx";
import EducationPage from "./pages/EducationPage.jsx";
import TransportationPage from "./pages/TransportationPage.jsx";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import "./App.css";

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem("nri_active_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

function App() {
  const [view, setView] = useState("home");
  const [dashboardSection, setDashboardSection] = useState("overview");
  const [housingTab, setHousingTab] = useState("localities");
  const [educationQuery, setEducationQuery] = useState("");
  const [transportationQuery, setTransportationQuery] = useState("");
  const [activeUser, setActiveUser] = useState(getStoredUser);
  const pendingSectionRef = useRef(null);

  useEffect(() => {
    if (view === "dashboard") {
      document.title = "Dashboard — NRI Settle Easy";
    } else if (view === "education") {
      document.title = "Education & Schools — NRI Settle Easy";
    } else if (view === "transportation") {
      document.title = "Transportation & Connectivity — NRI Settle Easy";
    } else if (view === "auth") {
      document.title = "Login & Registration — NRI Settle Easy";
    } else {
      document.title = "NRI Settle Easy";
    }
  }, [view]);

  useEffect(() => {
    if (view === "home" && pendingSectionRef.current) {
      const target = document.querySelector(pendingSectionRef.current);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      pendingSectionRef.current = null;
    }
  }, [view]);

  const openEducationPage = (query = "") => {
    setEducationQuery(query);
    setView("education");
    pendingSectionRef.current = null;
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const openTransportationPage = (query = "") => {
    setTransportationQuery(query);
    setView("transportation");
    pendingSectionRef.current = null;
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleNavigate = (nextView, sectionId) => {
    if (nextView === "education" || (nextView === "dashboard" && sectionId === "education")) {
      openEducationPage("");
      return;
    }

    if (
      nextView === "transportation" ||
      (nextView === "dashboard" && sectionId === "transportation")
    ) {
      openTransportationPage("");
      return;
    }

    if (nextView === "dashboard") {
      setDashboardSection(sectionId || "overview");
      setView("dashboard");
      pendingSectionRef.current = null;
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    setView(nextView);
    if (nextView === "home" && sectionId) {
      if (view === "home") {
        const target = document.querySelector(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        pendingSectionRef.current = sectionId;
      }
    } else {
      pendingSectionRef.current = null;
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const handleSelectDashboardSection = (section) => {
    if (section === "education") {
      openEducationPage("");
      return;
    }
    if (section === "transportation") {
      openTransportationPage("");
      return;
    }
    setDashboardSection(section);
    setView("dashboard");
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleLoginSuccess = (user) => {
    setActiveUser(user);
    setDashboardSection("overview");
    setView("dashboard");
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleLogout = () => {
    localStorage.removeItem("nri_active_user");
    localStorage.removeItem("nri_token");
    setActiveUser(null);
    setView("home");
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  if (view === "auth") {
    return (
      <AuthPage
        onBack={() => setView(activeUser ? "dashboard" : "home")}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  return (
    <>
      <Navbar
        activeView={view}
        user={activeUser}
        onNavigate={handleNavigate}
        onLoginClick={() => setView("auth")}
        onLogout={handleLogout}
      />
      {view === "dashboard" ? (
        <Dashboard
          user={activeUser}
          activeSection={dashboardSection}
          housingTab={housingTab}
          onSelectSection={handleSelectDashboardSection}
          onSelectHousingTab={setHousingTab}
          onNavigateHome={() => handleNavigate("home", "#home")}
          onLoginClick={() => setView("auth")}
          onLogout={handleLogout}
        />
      ) : view === "education" ? (
        <EducationPage
          key={educationQuery}
          initialQuery={educationQuery}
          onNavigateHome={() => handleNavigate("home", "#home")}
          onOpenDashboard={() => handleSelectDashboardSection("overview")}
          onOpenHousing={() => handleSelectDashboardSection("housing")}
          onOpenTransportation={openTransportationPage}
        />
      ) : view === "transportation" ? (
        <TransportationPage
          key={transportationQuery}
          initialQuery={transportationQuery}
          onNavigateHome={() => handleNavigate("home", "#home")}
          onOpenDashboard={() => handleSelectDashboardSection("overview")}
          onOpenHousing={() => handleSelectDashboardSection("housing")}
          onOpenEducation={openEducationPage}
        />
      ) : (
        <Home
          onOpenService={handleSelectDashboardSection}
          onOpenDashboard={() => handleSelectDashboardSection("overview")}
        />
      )}
      <Footer
        onNavigate={handleNavigate}
        onLoginClick={() => setView("auth")}
      />
    </>
  );
}


export default App;

