import { Request, Response, NextFunction } from "express";
import { PlaylistService, IPlaylistService } from "../services/playlist.service";
import logger from "../config/logger.config";

const playlistService: IPlaylistService = new PlaylistService();

export const getUserPlaylists = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.userId;
        const playlists = await playlistService.getUserPlaylists(userId);

        res.status(200).json({
            success: true,
            data: playlists
        });
    } catch (error) {
        next(error);
    }
};

export const createPlaylist = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.userId;
        const { name, description } = req.body;

        const playlist = await playlistService.createPlaylist(userId, name, description);

        logger.info(`Playlist created: ${playlist._id}`);

        res.status(201).json({
            success: true,
            data: playlist
        });
    } catch (error) {
        next(error);
    }
};

export const deletePlaylist = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.userId;
        const id = req.params.id as string;

        await playlistService.deletePlaylist(userId, id);

        res.status(200).json({
            success: true,
            message: "Playlist deleted"
        });
    } catch (error) {
        next(error);
    }
};

export const addProblemToPlaylist = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.userId;
        const id = req.params.id as string;
        const { problemId } = req.body;

        const playlist = await playlistService.addProblem(userId, id, problemId);

        res.status(200).json({
            success: true,
            data: playlist
        });
    } catch (error) {
        next(error);
    }
};

export const removeProblemFromPlaylist = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.userId;
        const id = req.params.id as string;
        const problemId = req.params.problemId as string;

        const playlist = await playlistService.removeProblem(userId, id, problemId);

        res.status(200).json({
            success: true,
            data: playlist
        });
    } catch (error) {
        next(error);
    }
};
