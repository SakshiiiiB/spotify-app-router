import { useRef } from "react";
import { useTranslation } from "react-i18next";
import SongCard from "../components/songcard";
//import "../styles/trending.scss";

//import {StaticImageData} from "next/image";
import song1 from "../assestes/song1.jpg";
import song2 from "../assestes/song2.jpg";
import song3 from "../assestes/song3.jpg";
import song4 from "../assestes/song4.jpg";
import song6 from "../assestes/song6.jpg";
import song7 from "../assestes/song7.jpg";
import { Song } from "../types/song";


const songs: Song[] = [
  { id: 1, title: "Khat", artist: "Navjot Ahuja", image: song1 },
  { id: 2, title: "Not Guilty", artist: "Dhanda Nyoliwala", image: song2 },
  { id: 3, title: "Get at Me", artist: "Prem Dhillon", image: song3 },
  { id: 4, title: "Pal Pal", artist: "Talwinder", image: song4 },
  { id: 5, title: "Darkhast", artist: "Mithoon", image: song7 },
  { id: 6, title: "Ranjha", artist: "B Praak", image: song6 },
];

interface Props {
  searchQuery: string;
}

const Trending = ({ searchQuery }: Props) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation(); // ✅ i18n hook

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="trending">
      <div className="trending-header">
        <h2>{t("trending_songs")}</h2>
      </div>

      {filteredSongs.length === 0 ? (
        <p className="no-results">{t("no_songs_found")}</p>
      ) : (
        <div className="trending-row" ref={scrollRef}>
          {filteredSongs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Trending;
