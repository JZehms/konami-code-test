import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";
import LoginPage from "./pages/LoginPage";
import TaskPage from "./pages/TaskPage";
import LoginSuccess from "./pages/LoginSuccess";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route
            path="/login"
            element={
              isLoggedIn ? (
                <Navigate to="/tasks" replace />
              ) : (
                <LoginPage setIsLoggedIn={setIsLoggedIn} />
              )
            }
          />

          <Route
            path="/tasks"
            element={
              isLoggedIn ? (
                <div>
                  <nav
                    style={{ padding: "10px", borderBottom: "1px solid #ccc" }}
                  >
                    <button onClick={() => setIsLoggedIn(false)}>Logout</button>
                  </nav>
                  <TaskPage />
                </div>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/"
            element={<Navigate to={isLoggedIn ? "/tasks" : "/login"} replace />}
          />

          <Route
            path="*"
            element={<Navigate to={isLoggedIn ? "/tasks" : "/login"} replace />}
          />
          <Route path="/login-success" element={<LoginSuccess />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
