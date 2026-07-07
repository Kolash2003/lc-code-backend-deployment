import dotenv from 'dotenv';

type ServerConfig = {
    PORT: number;
    DB_URI: string;
    JWT_SECRET: string;
    JWT_EXPIRES_IN: string;
}

function loadEnv() {
    dotenv.config();
    console.log(`Environment variables loaded`);
}

loadEnv();

export const serverConfig: ServerConfig = {
    PORT: Number(process.env.PORT) || 4001,
    DB_URI: process.env.DB_URI || "mongodb://localhost:27017/lc_auth_db",
    JWT_SECRET: process.env.JWT_SECRET || "default-jwt-secret-change-me",
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d"
};
