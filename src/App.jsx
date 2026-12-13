
import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Home from "./Pages/Home";
import Blog from "./Pages/Blog";
import Login from "./Login";
import About from "./Pages/About";
import WebDev from "./Pages/WebDev";
import WebDesign from "./Pages/WebDesign";
import ServicesDropdown from "./Component/ServicesDropdown";
import Portfolio from "./Pages/Portfolio";
import CustomProjects from "./Pages/CustomProjects";
import DesktopSoftwares from "./Pages/DesktopSoftwares";
import AllProjects from "./Pages/AllProjects";
import Products from "./Pages/Products";
import Web from "./Props/Web";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <Routes>
      <Route
        path="/login"
        element={
          !isLoggedIn ? (
            <Login setIsLoggedIn={setIsLoggedIn} />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      <Route
        path="/"
        element={
          isLoggedIn ? <Home /> : <Navigate to="/login" replace />
        }
      />

      <Route
        path="/Blog"
        element={
          isLoggedIn ? <Blog /> : <Navigate to="/login" replace />
        }
      />

      <Route
        path="/about"
        element={
          isLoggedIn ? <About /> : <Navigate to="/login" replace />
        }
      />

      {/* Services routes */}
      <Route path="/Pages" element={<ServicesDropdown />}>
        <Route path="WebDev" element={<WebDev />} />
        <Route path="WebDesign" element={<WebDesign />} />
        <Route path="Web" element={<Web />} />
      </Route>

      {/* Portfolio routes */}
      <Route path="/Portfolio" element={<Portfolio />}>
        <Route index element={<AllProjects />} />
        <Route path="CustomProjects" element={<CustomProjects />} />
        <Route path="DesktopSoftwares" element={<DesktopSoftwares />} />
      </Route>

      <Route path="/Products" element={<Products />} />

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />
    </Routes>
  );
}