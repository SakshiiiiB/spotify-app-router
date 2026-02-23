import {StaticImageData} from "next/image";

export interface Song {
  id: number;
  title: string;
  artist: string;
  image: StaticImageData;
}