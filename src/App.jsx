
import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Home from "./Pages/Home";
import Blog from "./Pages/Blog";
import Login from "./Login";
import About from "./Pages/About";
// import Portfolio from "./Pages/Portfolio";
import WebDev from "./Pages/WebDev";
import WebDesign from "./Pages/WebDesign";
import ServicesDropdown from "./Component/ServicesDropdown";
import Portfolio from "./Pages/Portfolio";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <Routes>
      Login Page
      <Route
        path="/login"
        element={
          !isLoggedIn ? (
            <Login setIsLoggedIn={setIsLoggedIn} />
          ) : (
            <>
              <Navigate to="/" replace />
            </>
          )
        }
      />
      {/* Main Portfolio Page */}
      <Route
        path="/"
        element={
          isLoggedIn ? (
            <>
              <Home />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      {/* Blog page of portfolio  */}
      <Route
        path="/Blog"
        element={
          isLoggedIn ? (
            <>
              <Blog />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      {/* About page of portfolio  */}
      <Route
        path="/about"
        element={
          isLoggedIn ? (
            <>
              <About />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      {/* Services page of portfolio  */}
      <Route path="/Pages" element={<ServicesDropdown/>} >
          <Route path="WebDev" element={<WebDev/>}/>
          <Route path="WebDesign" element={<WebDesign/>}/>
        </Route>

      {/* Portfolio page of portfolio  */}
      <Route
        path="/Portfolio"
        element={
          isLoggedIn ? (
            <>
              <Portfolio />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Unknown Routes */}
      <Route
        path="*"
        element={<Navigate to="/login" replace />}

      />

    </Routes>
  );
}
