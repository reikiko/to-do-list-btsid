import React, { useState, useEffect } from "react";
import LoginPage from "./components/LoginPage.jsx";
import RegisterPage from "./components/RegisterPage.jsx";
import Dashboard from "./components/Dashboard.jsx";

const App = () => {
  const [currentView, setCurrentView] = useState("login");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
      setCurrentView("dashboard");
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentView("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setCurrentView("login");
  };

  if (currentView === "login") {
    return (
      <LoginPage
        onLogin={handleLogin}
        switchToRegister={() => setCurrentView("register")}
      />
    );
  }

  if (currentView === "register") {
    return <RegisterPage switchToLogin={() => setCurrentView("login")} />;
  }

  if (currentView === "dashboard" && isAuthenticated) {
    return <Dashboard onLogout={handleLogout} />;
  }

  return null;
};

export default App;
