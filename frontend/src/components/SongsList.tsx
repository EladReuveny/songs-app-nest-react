import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { getAllSongsOrderBy } from "../api/songApi";
import type { Song } from "../types/song";
import SongsTable from "./SongsTable";

type SongsListProps = {};

const SongsList = ({}: SongsListProps) => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const data = await getAllSongsOrderBy("band");
        setSongs(data);
      } catch (err: unknown) {
        if (err instanceof AxiosError) {
          console.error(err.message, err.response?.data);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchSongs();
  }, []);

  return (
    <section>
      <h1 className="mb-4 text-3xl font-bold underline underline-offset-4 decoration-(--accent-color)">
        Songs List
      </h1>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center gap-y-2 h-[50vh]">
          <div className="w-16 h-16 border-4 border-t-(--accent-color) border-gray-300 rounded-full animate-spin"></div>
          <p className="text-(--accent-color) font-medium text-2xl">
            Loading songs...
          </p>
        </div>
      ) : (
        <SongsTable songs={songs} />
      )}
    </section>
  );
};

export default SongsList;
