import type { Song } from "../types/song";

type SongsTableProps = {
  songs: Song[];
};

const SongsTable = ({ songs }: SongsTableProps) => {
  return (
    <table className="align-middle w-full mb-4">
      <thead className="bg-(--accent-color)">
        <tr>
          <th className="p-2 text-start">#</th>
          <th className="p-2 text-start">Title</th>
          <th className="p-2 text-start">Release Year</th>
        </tr>
      </thead>

      <tbody>
        {songs.map((song, index) => (
          <tr
            key={song.id}
            className="group cursor-pointer odd:bg-(--text-color)/10 even:bg-(--text-color)/20 not-last:border-b border-gray-500 hover:bg-(--accent-color)/20 hover:text-(--accent-color)"
          >
            <td className="p-2">{index + 1}</td>
            <td className="p-2">
              <p>{song.name}</p>
              <p className="text-sm text-gray-400 group-hover:text-(--accent-color)">
                {song.band}
              </p>
            </td>
            <td className="p-2">{song.year}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SongsTable;
