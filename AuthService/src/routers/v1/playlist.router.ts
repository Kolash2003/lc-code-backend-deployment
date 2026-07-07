import { Router } from "express";
import {
    getUserPlaylists,
    createPlaylist,
    deletePlaylist,
    addProblemToPlaylist,
    removeProblemFromPlaylist
} from "../../controllers/playlist.controller";
import { requireAuth } from "../../middlewares/auth.middleware";
import { validateRequestBody } from "../../validators";
import { createPlaylistSchema, addProblemToPlaylistSchema } from "../../validators/playlist.validator";

const playlistRouter = Router();

// All playlist routes require authentication
playlistRouter.use(requireAuth);

playlistRouter.get("/", getUserPlaylists);
playlistRouter.post("/", validateRequestBody(createPlaylistSchema), createPlaylist);
playlistRouter.delete("/:id", deletePlaylist);
playlistRouter.post("/:id/problems", validateRequestBody(addProblemToPlaylistSchema), addProblemToPlaylist);
playlistRouter.delete("/:id/problems/:problemId", removeProblemFromPlaylist);

export default playlistRouter;
