import mongoose, { Document, Schema } from "mongoose";

export interface IPlaylist extends Document {
    name: string;
    description?: string;
    userId: string;
    problems: string[];
    createdAt: Date;
    updatedAt: Date;
}

const playlistSchema: Schema = new Schema<IPlaylist>(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            trim: true
        },
        userId: {
            type: String,
            required: true,
            index: true
        },
        problems: [{
            type: String
        }]
    },
    {
        timestamps: true
    }
);

// A user can't have two playlists with the same name
playlistSchema.index({ name: 1, userId: 1 }, { unique: true });

export const Playlist = mongoose.model<IPlaylist>("Playlist", playlistSchema);
