import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import TempleList from "../pages/TempleList";
import TempleDetail from "../pages/TempleDetail";
import Gallery from "../pages/Gallery";
import PlanVisit from "../pages/PlanVisit";
import FAQ from "../pages/FAQ";
import About from "../pages/About";
import MapView from "../pages/MapView";

import Login from "../pages/Login";
import Signup from "../pages/Signup";

import AuthRoute from "../components/AuthRoute";

function AppRouter() {

  const token =
    localStorage.getItem("token");

  return (

    <Routes>

      {/* ---------- DEFAULT OPEN APP ---------- */}
      <Route
        path="/"
        element={
          token
            ? (
              <AuthRoute>
                <Home />
              </AuthRoute>
            )
            : (
              <Navigate
                to="/login"
                replace
              />
            )
        }
      />

      {/* ---------- LOGIN ---------- */}
      <Route
        path="/login"
        element={<Login />}
      />

      {/* ---------- SIGNUP ---------- */}
      <Route
        path="/signup"
        element={<Signup />}
      />

      {/* ---------- PROTECTED ROUTES ---------- */}

      <Route
        path="/temples"
        element={
          <AuthRoute>
            <TempleList />
          </AuthRoute>
        }
      />

      <Route
        path="/temple/:id"
        element={
          <AuthRoute>
            <TempleDetail />
          </AuthRoute>
        }
      />

      <Route
        path="/gallery"
        element={
          <AuthRoute>
            <Gallery />
          </AuthRoute>
        }
      />

      <Route
        path="/gallery/:id"
        element={
          <AuthRoute>
            <Gallery />
          </AuthRoute>
        }
      />

      <Route
        path="/plan"
        element={
          <AuthRoute>
            <PlanVisit />
          </AuthRoute>
        }
      />

      <Route
        path="/faq"
        element={
          <AuthRoute>
            <FAQ />
          </AuthRoute>
        }
      />

      <Route
        path="/about"
        element={
          <AuthRoute>
            <About />
          </AuthRoute>
        }
      />

      <Route
        path="/map/:id"
        element={
          <AuthRoute>
            <MapView />
          </AuthRoute>
        }
      />

    </Routes>

  );

}

export default AppRouter;