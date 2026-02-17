// import { useState } from "react";

// const songs = [
//   {
//     id: 1,
//     title: "Bengali",
//     artist: "Mahesh babu",
//     url: "/songs/Bengali song.mpeg",
//     duration: "00:22",
//   },
//   {
//     id: 2,
//     title: "Cinema",
//     artist: "Allu arjun",
//     url: "/songs/Cinema chupista mama.mpeg",
//     duration: "00:31",
//   },
//   {
//     id: 3,
//     title: "Padipoya",
//     artist: "Mahesh Babu",
//     url: "/songs/Padipoya padipoya.mpeg",
//     duration: "00:19",
//   },
//   {
//     id: 4,
//     title: "Sir otha",
//     artist: "Mahesh babu",
//     url: "/songs/Sir Otha othare.mpeg",
//     duration: "00:27",
//   },
//   {
//     id: 5,
//     title: "Sottabugga",
//     artist: "Jr Ntr",
//     url: "/songs/Sottabugala chinnadi.mpeg",
//     duration: "00:47",
//   },
// ];

// export const useMusic = () => {
//   const [allsongs, setAllsongs] = useState(songs);
//   const [currentTrack, setCurrentTrack] = useState(songs[0]);
//   const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
//   const [currentTime, setCurrentTime] = useState(0);
//   const [duration, setDuration] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [volume, setVolume] = useState(1);
//   const handlePLaySong = (song, index) => {
//     setCurrentTrack(song);
//     setCurrentTrackIndex(index);
//   };

//   const nextTrack = () => {
//     setCurrentTrackIndex((prev) => {
//       const newIndex = (prev + 1) % allsongs.length;
//       setCurrentTrack(allsongs[newIndex]);
//       return newIndex;
//     });
//     setIsPlaying(false);
//   };

//   const previousTrack = () => {
//     setCurrentTrackIndex((prev) => {
//       const newIndex = prev === 0 ? allsongs.length - 1 : prev - 1;
//       setCurrentTrack(allsongs[newIndex]);
//       return newIndex;
//     });
//   };

//   const formatTime = (time) => {
//     if (isNaN(time) || time === undefined) return "0:00";
//     const minutes = Math.floor(time / 60);
//     const seconds = Math.floor(time % 60);
//     return `${minutes}:${seconds.toString().padStart(2, "0")}`;
//   };

//   const play = () => setIsPlaying(true);
//   const pause = () => setIsPlaying(false);
//   return {
//     allsongs,
//     handlePLaySong,
//     currentTrackIndex,
//     currentTrack,
//     currentTime,
//     setCurrentTime,
//     formatTime,
//     duration,
//     setDuration,
//     nextTrack,
//     previousTrack,
//     play,
//     pause,
//     isPlaying,
//     setIsPlaying,
//     volume,
//     setVolume,
//   };
// };
