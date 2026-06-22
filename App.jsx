import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import ScoreTicker from "./components/ScoreTicker";
import MusicPlayer from "./components/MusicPlayer";
import Hub from "./pages/Hub";
import Standings from "./pages/Standings";
import Teams from "./pages/Teams";
import TeamDetail from "./pages/TeamDetail";
import Schedule from "./pages/Schedule";
import Players from "./pages/Players";
import Stadiums from "./pages/Stadiums";
import StadiumDetail from "./pages/StadiumDetail";
import Predictions from "./pages/Predictions";
import Shootout from "./pages/Shootout";
import LiveMatchCenter from "./pages/LiveMatchCenter";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <ScoreTicker />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Hub />} />
          <Route path="/live" element={<LiveMatchCenter />} />
          <Route path="/standings" element={<Standings />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/teams/:code" element={<TeamDetail />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/players" element={<Players />} />
          <Route path="/stadiums" element={<Stadiums />} />
          <Route path="/stadiums/:id" element={<StadiumDetail />} />
          <Route path="/predictions" element={<Predictions />} />
          <Route path="/shootout" element={<Shootout />} />
        </Routes>
      </main>
      <Footer />
      <MusicPlayer />
    </div>
  );
}
