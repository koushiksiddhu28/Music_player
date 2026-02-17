import { Allsongs } from "./components/Allsongs";
import { Musicplayer } from "./components/Music_player";
import { BrowserRouter, Routes, Route } from "react-router";
import { Playlist } from "./components/Playlist";
import { Musicprovider } from "./contexts/Musiccontext";

function App() {
  return (
    <BrowserRouter>
      <Musicprovider>
        <div className="app">
          <main className="app-main">
            <div className="player-section">
              <Musicplayer />
            </div>
            <div className="content-section">
              <Routes>
                <Route path="/" element={<Allsongs />} />
                <Route path="/playlists" element={<Playlist />} />
              </Routes>
            </div>
          </main>
        </div>
      </Musicprovider>
    </BrowserRouter>
  );
}

export default App;
