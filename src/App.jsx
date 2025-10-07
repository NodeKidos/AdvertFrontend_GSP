import "./App.css";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Pages/Home";
import Offers from "./Pages/Offers";
import Contact from "./Pages/Contact";
import CategoryOffers from "./Pages/CategoryOffers";
import OfferList from "./Pages/Admin/OfferList";
import Login from "./Pages/Login";
import AddOffer from "./Pages/Admin/OfferAdd";
import EditOffer from "./Pages/Admin/offerEdit";
import NotFound from "./Pages/NotFound";
import AdminRoute from "./components/AdminRoute";

function AppContent() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <div className="font-sans text-black bg-yellow-50">
      {!isAdminPage && <Navbar />}
      {isAdminPage && <AdminRoute />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/offers/:category" element={<CategoryOffers />} />
        <Route path="/admin/offers" element={<OfferList />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/offers/add" element={<AddOffer />} />
        <Route path="/admin/offers/edit/:id" element={<EditOffer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isAdminPage && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}