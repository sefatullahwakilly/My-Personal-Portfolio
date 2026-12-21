import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import ServicesDropdown from "./Component/ServicesDropdown";
import Login from "./Login";
import About from "./Pages/About";
import AllProjects from "./Pages/AllProjects";
import Blog from "./Pages/Blog";
import ContactPage from "./Pages/ContactPage";
import CustomProjects from "./Pages/CustomProjects";
import DesktopSoftwares from "./Pages/DesktopSoftwares";
import Home from "./Pages/Home";
import Portfolio from "./Pages/Portfolio";
import Products from "./Pages/Products";
import Services from "./Pages/Services";
import WebDesign from "./Pages/WebDesign";
import WebDev from "./Pages/WebDev";
import RightReviewModal from "./Pages/RightReviewModal";
import AllReviews from "./Component/AllReviews";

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
        element={isLoggedIn ? <Home /> : <Navigate to="/login" replace />}
      />

      <Route
        path="/Blog"
        element={isLoggedIn ? <Blog /> : <Navigate to="/login" replace />}
      />

      <Route
        path="/about"
        element={isLoggedIn ? <About /> : <Navigate to="/login" replace />}
      />

      {/* Services routes */}
      <Route path="/Pages" element={<ServicesDropdown />}>
        <Route path="WebDev" element={<WebDev />} />
        <Route path="WebDesign" element={<WebDesign />} />
        <Route path="Services" element={<Services />} />
      </Route>

      {/* Portfolio routes */}
      <Route path="/Portfolio" element={<Portfolio />}>
        <Route index element={<AllProjects />} />
        <Route path="CustomProjects" element={<CustomProjects />} />
        <Route path="DesktopSoftwares" element={<DesktopSoftwares />} />
      </Route>

      
      <Route path="/Products" element={<Products />} />
      <Route path="/Services" element={<Services/>}/>
      <Route path="/ContactPage" element={<ContactPage/>}/>
      <Route path="/Pages/RightReviewModal" element={<RightReviewModal/>}/>
      <Route path="write-review" element={<RightReviewModal/>}/>
      <Route path="/all-reviews" element={<AllReviews/>}/>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
