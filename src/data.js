import dylanSmug from './assets/playlist-images/dylan-smug.png';
import day from './assets/playlist-images/day.jpeg';
import night from './assets/playlist-images/night.jpeg';
import dayAndNight from './assets/playlist-images/day-and-night.jpeg';

const playlists = [
  {
    image: dylanSmug,
    name: "Hello, I'm Dylan!",
    songs: [],
  },
  {
    image: day,
    name: "Day",
    songs: [1],
    color: "#f9b117",
  },
  {
    image: night,
    name: "Night",
    songs: [2],
    color: "#2b3e34"
  },
  {
    image: dayAndNight,
    name: "Day and Night",
    songs: [3],
    color: "#0555e0",
  },
];

export default playlists