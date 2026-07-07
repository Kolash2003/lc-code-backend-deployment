import { IPlaylist, Playlist } from "../models/playlist.model";

export interface IPlaylistRepository {
    create(data: Partial<IPlaylist>): Promise<IPlaylist>;
    findById(id: string): Promise<IPlaylist | null>;
    findByUserId(userId: string): Promise<IPlaylist[]>;
    deleteById(id: string): Promise<boolean>;
    addProblem(playlistId: string, problemId: string): Promise<IPlaylist | null>;
    removeProblem(playlistId: string, problemId: string): Promise<IPlaylist | null>;
}

export class PlaylistRepository implements IPlaylistRepository {

    async create(data: Partial<IPlaylist>): Promise<IPlaylist> {
        return Playlist.create(data);
    }

    async findById(id: string): Promise<IPlaylist | null> {
        return Playlist.findById(id);
    }

    async findByUserId(userId: string): Promise<IPlaylist[]> {
        return Playlist.find({ userId }).sort({ createdAt: -1 });
    }

    async deleteById(id: string): Promise<boolean> {
        const result = await Playlist.findByIdAndDelete(id);
        return result !== null;
    }

    async addProblem(playlistId: string, problemId: string): Promise<IPlaylist | null> {
        return Playlist.findByIdAndUpdate(
            playlistId,
            { $addToSet: { problems: problemId } },
            { new: true }
        );
    }

    async removeProblem(playlistId: string, problemId: string): Promise<IPlaylist | null> {
        return Playlist.findByIdAndUpdate(
            playlistId,
            { $pull: { problems: problemId } },
            { new: true }
        );
    }
}
