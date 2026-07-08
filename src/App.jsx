import { useSelector } from "react-redux";
import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import OnboardingPage from "./pages/OnboardingPage";

function App() {
  const { isAuthenticated, completed } = useSelector(
    (state) => state.onboarding,
  );

  return (
    <main className="app-shell">
      <Routes>
        <Route
          path="/login"
          element={
            !isAuthenticated ? (
              <LoginPage />
            ) : completed ? (
              <Navigate to="/home" replace />
            ) : (
              <Navigate to="/onboarding" replace />
            )
          }
        />
        <Route
          path="/onboarding"
          element={
            isAuthenticated && !completed ? (
              <OnboardingPage />
            ) : (
              <Navigate to={isAuthenticated ? "/home" : "/login"} replace />
            )
          }
        />
        <Route
          path="/home"
          element={
            isAuthenticated && completed ? (
              <HomePage />
            ) : (
              <Navigate
                to={isAuthenticated ? "/onboarding" : "/login"}
                replace
              />
            )
          }
        />
        <Route
          path="/"
          element={
            completed ? (
              <Navigate to="/home" replace />
            ) : isAuthenticated ? (
              <Navigate to="/onboarding" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </main>
  );
}

export default App;
