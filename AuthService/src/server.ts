import express from "express";
import cors from "cors";
import { serverConfig } from "./config";
import { connectDB } from "./config/db.config";
import logger from "./config/logger.config";
import { attachCorrelationIdMiddleware } from "./middlewares/correlation.middleware";
import { appErrorHandler, genericErrorHandler } from "./middlewares/error.middleware";
import v1Router from "./routers/v1/index.router";

const app = express();

// Middlewares
app.use(cors({
    origin: ["http://localhost:3000"],
    credentials: true
}));
app.use(express.json());
app.use(attachCorrelationIdMiddleware);

// Routes
app.use("/api/v1", v1Router);

// Health check
app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok", service: "AuthService" });
});

// Error handlers
app.use(appErrorHandler);
app.use(genericErrorHandler);

// Start server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(serverConfig.PORT, () => {
            logger.info(`AuthService is running on port ${serverConfig.PORT}`);
        });
    } catch (error) {
        logger.error("Failed to start AuthService", error);
        process.exit(1);
    }
};

startServer();
