import Redis from "ioredis";
import logger from "./logger.config";

const parseUpstashHost = (url: string): string =>
    url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const redisConfig = {
    host: process.env.REDIS_HOST || (process.env.UPSTASH_REDIS_REST_URL ? parseUpstashHost(process.env.UPSTASH_REDIS_REST_URL) : "localhost"),
    port: Number(process.env.REDIS_PORT) || 6379,
    password: process.env.REDIS_PASSWORD || process.env.UPSTASH_REDIS_REST_TOKEN || undefined,
    tls: process.env.REDIS_TLS === "true" || !!process.env.UPSTASH_REDIS_REST_URL ? {} : undefined,
    maxRetriesPerRequest: null,
    retryStrategy: (times: number) => {
        if(times > 3) {
            return null;
        }
        return Math.min(times * 100, 3000); // 3 seconds
    }
}

export const redis = new Redis(redisConfig);

redis.on("connect", () => {
    logger.info("Connected to redis successfully");
});

redis.on("error", (error) => {
    logger.error("Redis connection error", error);
});

export const createNewRedisConnection = () => {
    return new Redis(redisConfig);
}
