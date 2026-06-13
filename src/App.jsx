import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Stats from "./components/Stats/Stats";
import Jobs from "./components/Jobs/Jobs";
import AIJobs from "./components/AIJobs/AIJobs";
import Features from "./components/Features/Features";
import TrendingSkills from "./components/TrendingSkills/TrendingSkills";
import Companies from "./components/Companies/Companies";
import DashboardPreview from "./components/DashboardPreview/DashboardPreview";
import Categories from "./components/Categories/Categories";
import FAQ from "./components/FAQ/FAQ";
import Newsletter from "./components/Newsletter/Newsletter";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import AuthModal from "./components/AuthModal/AuthModal";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import Error from "./components/Error/Error";
import Privacy from "./components/Privacy/Privacy";

import AdminPanel from "./admin/AdminPanel/AdminPanel";

function HomePage({
  user,
  setUser,
  setAuthModal,
  openAdminPanel,
  authModal,
}) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F0F3FA] text-[#395886]">
      <Navbar
        openAuth={setAuthModal}
        user={user}
        setUser={setUser}
        openAdmin={openAdminPanel}
      />

      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="stats">
        <Stats />
      </section>

      <section id="jobs">
        <Jobs />
        <AIJobs isAdmin={user?.role === "admin"} />
      </section>

      <section id="categories">
        <Categories />
      </section>

      <section id="companies">
        <Companies />
      </section>

      <section id="features">
        <Features />
      </section>

      <section id="skills">
        <TrendingSkills />
      </section>

      <section id="dashboard">
        <DashboardPreview />
      </section>

      <section id="faq">
        <FAQ />
      </section>

      <section id="newsletter">
        <Newsletter />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <Footer />
      <ScrollToTop />

      {authModal && (
        <AuthModal
          type={authModal}
          onClose={() => setAuthModal(null)}
          setUser={setUser}
        />
      )}
    </main>
  );
}

export default function App() {
  const [authModal, setAuthModal] = useState(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem("user");
      return null;
    }
  });

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const openAdminPanel = () => {
    if (!user) {
      alert("Please login first");
      setAuthModal("login");
      return;
    }

    if (user?.role !== "admin") {
      alert("Only admin can access this page");
      return;
    }

    setShowAdmin(true);
  };

  if (!isOnline) {
    return <Error />;
  }

  if (showAdmin && user?.role === "admin") {
    return <AdminPanel backHome={() => setShowAdmin(false)} />;
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            user={user}
            setUser={setUser}
            setAuthModal={setAuthModal}
            openAdminPanel={openAdminPanel}
            authModal={authModal}
          />
        }
      />

      <Route path="/privacy" element={<Privacy />} />

      <Route
        path="*"
        element={
          <HomePage
            user={user}
            setUser={setUser}
            setAuthModal={setAuthModal}
            openAdminPanel={openAdminPanel}
            authModal={authModal}
          />
        }
      />
    </Routes>
  );
}