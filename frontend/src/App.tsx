import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AllTeams from "./Pages/AllTeams";
import TeamInfo from "./Pages/TeamInfo";

export default function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/allTeams" replace />} />
        <Route path="/allTeams" element={<AllTeams />} />
        <Route path="/teamInfo/:id" element={<TeamInfo />} />
      </Routes>
      <Footer />
    </>
  );
}
