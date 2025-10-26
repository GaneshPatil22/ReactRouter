import { StrictMode } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import About from "./pages/About";
import Home from "./pages/Home";
import { Vans } from "./pages/Vans";
import { VanDetail } from "./pages/VanDetail";

export default function App() {
  return (
    <BrowserRouter>
      <StrictMode>
        <header>
          <Link to="/">#VANLIFE</Link>
          <nav>
            <Link to="/about">About</Link>
            <Link to="/vans">Vans</Link>
          </nav>
        </header>
        <Routes>
          <Route path="/" element={<Home></Home>} />
          <Route path="/about" element={<About></About>} />
          <Route path="/vans" element={<Vans></Vans>} />
          <Route path="/vans/:id" element={<VanDetail />} />
        </Routes>
      </StrictMode>
    </BrowserRouter>
  );
}
