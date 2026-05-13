import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ScrollToHash from "./components/ScrollToHash";
import BranchPage from "./pages/BranchPage";
import Home from "./pages/Home";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/branch/:slug" element={<BranchPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
