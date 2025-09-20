import type { Song } from "../types/song";
import { api } from "./config";

/**
 * Retrieves all songs from the API and returns them in the order specified by sortBy.
 * If sortBy is not provided, songs are returned in their default order.
 * @param {string} [sortBy=""] - The field to sort the songs by.
 * @returns {Promise<Song[]>} - A promise resolving to an array of Song objects.
 */
export const getAllSongsOrderBy = async (
  sortBy: string = ""
): Promise<Song[]> => {
  const res = await api.get(`/songs?sortBy=${sortBy}`);
  return res.data;
};
