import mongoose from "mongoose";
import logger from "./logger.config";
import { serverConfig } from ".";

const MAX_RETRIES = 10;
const RETRY_DELAY_MS = 5000;

export const connectDB = async () => {
    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        try {
            await mongoose.connect(serverConfig.DB_URI);

            logger.info("Connected to MongoDB successfully");

            mongoose.connection.on("error", (error) => {
                logger.error("MongoDB connection error:", error);
            });

            mongoose.connection.on("disconnected", () => {
                logger.warn("MongoDB disconnected");
            });

            return;
        } catch (error) {
            logger.error(`Failed to connect to MongoDB (attempt ${attempt}/${MAX_RETRIES})`, error);

            if (attempt === MAX_RETRIES) {
                process.exit(1);
            }

            await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
        }
    }
};

process.on("SIGINT", async () => {
    await mongoose.connection.close();
    logger.info("MongoDB connection closed");
    process.exit(0);
});
