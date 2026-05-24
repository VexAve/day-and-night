import dylanSmug from './assets/playlist-images/dylan-smug.png';
import day from './assets/playlist-images/day.jpeg';
import night from './assets/playlist-images/night.jpeg';
import dayAndNight from './assets/playlist-images/day-and-night.jpeg';

import beeGees from './assets/song-images/bee-gees.png';
import bobSeger from './assets/song-images/bob-seger.png';
import danielPowter from './assets/song-images/daniel-powter.png';
import iceCube from './assets/song-images/ice-cube.png';
import kidCudi from './assets/song-images/kid-cudi.png';
import michaelBuble from './assets/song-images/michael-buble.png';
import michaelJackson from './assets/song-images/michael-jackson.png';
import pinkPantheress from './assets/song-images/pink-pantheress.png';
import rem from './assets/song-images/rem.png';
import theBeatles from './assets/song-images/the-beatles.png';
import theKinks from './assets/song-images/the-kinks.png';
import theMoodyBlues from './assets/song-images/the-moody-blues.png';

const playlists = [
  {
    image: dylanSmug,
    name: "Hello, I'm Dylan!",
    songs: [],
  },
  {
    image: day,
    name: "Day",
    color: "#f9b117",
    songs: [
      {
        imgSrc: michaelBuble,
        title: "It's a Beautiful Day",
        artist: "Michael Bublé",
        album: "To Be Loved",
        duration: 199,
      },
      {
        imgSrc: theBeatles,
        title: "A Day In The Life",
        artist: "The Beatles",
        album: "Love",
        duration: 308,
      },
      {
        imgSrc: iceCube,
        title: "It Was A Good Day",
        artist: "Ice Cube",
        album: "The Predator",
        duration: 260,
      },
      {
        imgSrc: danielPowter,
        title: "Bad Day",
        artist: "Daniel Powter",
        album: "Daniel Powter",
        duration: 233,
      },
    ],
  },
  {
    image: night,
    name: "Night",
    color: "#2b3e34",
    songs: [
      {
        imgSrc: bobSeger,
        title: "Night Moves",
        artist: "Bob Seger",
        album: "Night Moves",
        duration: 324,
      },
      {
        imgSrc: theMoodyBlues,
        title: "Nights in White Satin",
        artist: "The Moody Blues",
        album: "Nights in White Satin",
        duration: 264,
      },
      {
        imgSrc: pinkPantheress,
        title: "Tonight",
        artist: "PinkPantheress",
        album: "Fancy That",
        duration: 174,
      },
      {
        imgSrc: beeGees,
        title: "Night Fever",
        artist: "Bee Gees",
        album: "Greatest",
        duration: 212,
      },
      {
        imgSrc: rem,
        title: "Nightswimming",
        artist: "R.E.M.",
        album: "Automatic For The People",
        duration: 258,
      },
    ],
  },
  {
    image: dayAndNight,
    name: "Day and Night",
    color: "#0555e0",
    songs: [
      {
        imgSrc: kidCudi,
        title: "Day 'n' Nite",
        artist: "Kid Cudi",
        album: "A Kid Named Cudi",
        duration: 168,
      },
      {
        imgSrc: michaelJackson,
        title: "Workin' Day and Night",
        artist: "Michael Jackson",
        album: "Off the Wall",
        duration: 312,
      },
      {
        imgSrc: theKinks,
        title: "All Day and All of the Night",
        artist: "The Kinks",
        album: "Kinks (Deluxe Edition)",
        duration: 142,
      },
    ],
  },
];

export default playlists