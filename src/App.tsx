import { StrictMode } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./pages/About";
import Home from "./pages/Home";
import { Vans } from "./pages/Vans";
import { VanDetail } from "./pages/VanDetail";
import { Layout } from "./components/Layout";
import { Income } from "./pages/host/Income";
import { Review } from "./pages/host/Review";
import { HostLayout } from "./components/HostLayout";
import { Dashboard } from "./pages/host/Dashboard";

export default function App() {
  return (
    <BrowserRouter>
      <StrictMode>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home></Home>} />
            <Route path="/about" element={<About></About>} />
            <Route path="/vans" element={<Vans></Vans>} />
            <Route path="/vans/:id" element={<VanDetail />} />
            <Route path="/host" element={<HostLayout></HostLayout>}>
              <Route path="/host" element={<Dashboard></Dashboard>} />
              <Route path="/host/income" element={<Income></Income>} />
              <Route path="/host/review" element={<Review></Review>} />
            </Route>
          </Route>
        </Routes>
      </StrictMode>
    </BrowserRouter>
  );
}
