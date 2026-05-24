import '../styles/App.css'
import playlists from '../data';
import HeaderLeft from './HeaderLeft';
import HeaderMiddle from './HeaderMiddle';
import HeaderRight from './HeaderRight';
import AsideTop from './AsideTop';
import Playlist from './Playlist';
import Introduction from './Introduction';
import MainTop from './MainTop';
import MainMiddle from './MainMiddle';
import Song from './Song';
import FooterMiddle from './FooterMiddle';
import FooterRight from './FooterRight';
import { useState } from 'react';

function App() {
  const [selectedPlaylist, setSelectedPlaylist] = useState(playlists[0]);

  function onClick(playlist) {
    setSelectedPlaylist(playlist);
  }

  return (
    <div id="app">
      <header>
        <HeaderLeft />
        <HeaderMiddle />
        <HeaderRight />
      </header>
      <aside>
        <AsideTop />
        <div id="playlists">
          {playlists.map((playlist) => <Playlist playlist={playlist} selected={playlist === selectedPlaylist} onClick={onClick} />)}
        </div>
      </aside>
      <main>
        {
          selectedPlaylist === playlists[0] 
            ? <Introduction />
            : <>
              <MainTop playlist={selectedPlaylist} />
              <MainMiddle playlist={selectedPlaylist} />
              {selectedPlaylist.songs.map((song, index) => <Song index={index + 1} song={song} />)}
            </>
        }
      </main>
      <footer>
        <FooterMiddle />
        <FooterRight />
      </footer>
    </div>
  );
}

export default App