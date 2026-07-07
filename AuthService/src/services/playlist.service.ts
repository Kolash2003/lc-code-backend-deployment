import logger from "../config/logger.config";
import { IPlaylist } from "../models/playlist.model";
import { PlaylistRepository, IPlaylistRepository } from "../repositories/playlist.repository";
import { BadRequestError, ForbiddenError, NotFoundError } from "../utils/errors/app.error";

export interface IPlaylistService {
    createPlaylist(userId: string, name: string, description?: string): Promise<IPlaylist>;
    getUserPlaylists(userId: string): Promise<IPlaylist[]>;
    deletePlaylist(userId: string, playlistId: string): Promise<void>;
    addProblem(userId: string, playlistId: string, problemId: string): Promise<IPlaylist>;
    removeProblem(userId: string, playlistId: string, problemId: string): Promise<IPlaylist>;
}

export class PlaylistService implements IPlaylistService {
    private playlistRepository: IPlaylistRepository;

    constructor() {
        this.playlistRepository = new PlaylistRepository();
    }

    async createPlaylist(userId: string, name: string, description?: string): Promise<IPlaylist> {
        try {
            const playlist = await this.playlistRepository.create({ userId, name, description });
            logger.info(`Playlist created: ${playlist._id} by user ${userId}`);
            return playlist;
        } catch (error: any) {
            if (error.code === 11000) {
                throw new BadRequestError("You already have a playlist with this name");
            }
            throw error;
        }
    }

    async getUserPlaylists(userId: string): Promise<IPlaylist[]> {
        return this.playlistRepository.findByUserId(userId);
    }

    async deletePlaylist(userId: string, playlistId: string): Promise<void> {
        const playlist = await this.playlistRepository.findById(playlistId);
        if (!playlist) {
            throw new NotFoundError("Playlist not found");
        }
        if (playlist.userId !== userId) {
            throw new ForbiddenError("You can only delete your own playlists");
        }
        await this.playlistRepository.deleteById(playlistId);
        logger.info(`Playlist deleted: ${playlistId} by user ${userId}`);
    }

    async addProblem(userId: string, playlistId: string, problemId: string): Promise<IPlaylist> {
        const playlist = await this.playlistRepository.findById(playlistId);
        if (!playlist) {
            throw new NotFoundError("Playlist not found");
        }
        if (playlist.userId !== userId) {
            throw new ForbiddenError("You can only modify your own playlists");
        }
        const updated = await this.playlistRepository.addProblem(playlistId, problemId);
        if (!updated) {
            throw new NotFoundError("Playlist not found");
        }
        logger.info(`Problem ${problemId} added to playlist ${playlistId}`);
        return updated;
    }

    async removeProblem(userId: string, playlistId: string, problemId: string): Promise<IPlaylist> {
        const playlist = await this.playlistRepository.findById(playlistId);
        if (!playlist) {
            throw new NotFoundError("Playlist not found");
        }
        if (playlist.userId !== userId) {
            throw new ForbiddenError("You can only modify your own playlists");
        }
        const updated = await this.playlistRepository.removeProblem(playlistId, problemId);
        if (!updated) {
            throw new NotFoundError("Playlist not found");
        }
        logger.info(`Problem ${problemId} removed from playlist ${playlistId}`);
        return updated;
    }
}
