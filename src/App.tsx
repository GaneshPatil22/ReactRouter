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
import { HostVans } from "./pages/host/HostVans";
import { HostVanDetail } from "./pages/host/HostVanDetail";

export default function App() {
  return (
    <BrowserRouter>
      <StrictMode>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home></Home>} />
            <Route path="about" element={<About></About>} />
            <Route path="vans" element={<Vans></Vans>} />
            <Route path="vans/:id" element={<VanDetail />} />
            <Route path="/host" element={<HostLayout></HostLayout>}>
              <Route index element={<Dashboard></Dashboard>} />
              <Route path="income" element={<Income></Income>} />
              <Route path="review" element={<Review></Review>} />
              <Route path="vans" element={<HostVans></HostVans>} />
              <Route
                path="vans/:id"
                element={<HostVanDetail></HostVanDetail>}
              />
            </Route>
          </Route>
        </Routes>
      </StrictMode>
    </BrowserRouter>
  );
}
