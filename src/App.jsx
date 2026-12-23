
import { useState } from "react";

import AuthPage from "./pages/AuthPage.jsx";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [showAuth, setShowAuth] = useState(false);

  if (showAuth) {
    return (
      <AuthPage
        onBack={() => setShowAuth(false)}
        onLoginSuccess={() => setShowAuth(false)}
      />
    );
  }

  return (
    <>
      <Navbar
        onLoginClick={() => setShowAuth(true)}
        onSignupClick={() => setShowAuth(true)}
      />

      <Home
        onSignupClick={() => setShowAuth(true)}
      />

      <Footer
        onSignupClick={() => setShowAuth(true)}
      />
    </>
  );
}

export default App;
