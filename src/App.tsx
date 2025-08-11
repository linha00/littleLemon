import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./assets/style.css";

import MainLayout from "./layouts/MainLayout";

import Homepage from "./pages";
import ReservationPage from "./pages/ReservationPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Homepage />} />
          <Route path="reservations" element={<ReservationPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
