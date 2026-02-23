import { useRouter } from "next/router";
import Image from "next/image";
//import "../../styles/song-details.scss";

import song1 from "../../assestes/song1.jpg";
import song2 from "../../assestes/song2.jpg";
import song3 from "../../assestes/song3.jpg";
import song4 from "../../assestes/song4.jpg";
import song5 from "../../assestes/song5.jpg";
import song6 from "../../assestes/song6.jpg";
import { StaticImageData } from "next/image";   

type Song = {
  id: string;
  title: string;
  artist: string;
  image: StaticImageData;
};

const songs: Song[] = [
  { id: "1", title: "Khat", artist: "Navjot Ahuja", image: song1 },
  { id: "2", title: "Not Guilty", artist: "Dhanda Nyoliwala", image: song2 },
  { id: "3", title: "Get at Me", artist: "Prem Dhillon", image: song3 },
  { id: "4", title: "Pal Pal", artist: "Talwinder", image: song4 },
  { id: "5", title: "Darkhast", artist: "Mithoon", image: song5 },
  { id: "6", title: "Ranjha", artist: "B Praak", image: song6 },
];

const SongDetails = () => {
  const router = useRouter();
  const { id } = router.query;

  if (!id || Array.isArray(id)) {
    return <div>Loading...</div>;
  }

  const song = songs.find((s) => s.id === id);

  if (!song) {
    return <div>Song not found</div>;
  }

  return (
    <div className="song-details">
      <div className="song-details-card">
        <div className="song-image">
          <Image
            src={song.image}
            alt={song.title}
            width={300}
            height={300}
          />
        </div>

        <div className="song-info">
          <h1>{song.title}</h1>
          <p>{song.artist}</p>
          <button className="play-btn">▶ Play</button>
        </div>
      </div>
    </div>
  );
};


export default SongDetails;
