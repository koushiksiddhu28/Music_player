import { useContext } from "react";
// import { useMusic } from "../Hooks/useMusic";
import { Musiccontext } from "../contexts/Musiccontext";

export const Allsongs = () => {
  const { allsongs, handlePLaySong, currentTrackIndex } =
    useContext(Musiccontext);
  return (
    <div className="all-songs">
      <h2>All Songs ({allsongs.length})</h2>
      <div className="songs-grid">
        {allsongs.map((song, key) => (
          <div
            key={key}
            className={`song-card ${currentTrackIndex === key ? "active" : ""}`}
            onClick={() => handlePLaySong(song, key)}
          >
            <div className="song-info">
              <h3 className="song-title">{song.title}</h3>
              <p className="song-artist">{song.artist}</p>
              <span className="song-duration">{song.duration}</span>
            </div>
            <div className="play-button">
              {currentTrackIndex === key ? "♪" : "▶"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
