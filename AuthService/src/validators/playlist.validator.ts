import { z } from "zod";

export const createPlaylistSchema = z.object({
    name: z.string().min(1, "Playlist name is required").max(100),
    description: z.string().max(500).optional()
});

export const addProblemToPlaylistSchema = z.object({
    problemId: z.string().min(1, "Problem ID is required")
});
