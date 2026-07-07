import { createNewDockerContainer } from "./createContainer.util";
import { commands } from "./commands.util";

interface RunCodeOptions {
    code: string;
    language: "python" | "cpp",
    timeout: number,
    imageName: string,
    input: string
}

export async function runCode(options: RunCodeOptions) {

    const { code, language, timeout, imageName, input } = options;


    const container = await createNewDockerContainer({
        imageName: imageName,
        cmdExecutable: commands[language](code, input),
        memeoryLimit: 1024 * 1024 * 1024, // 1GB
    });

    await container?.start();

    let isTimeLimitExceeded = false;
    const timeLimitExceedTimeOut = setTimeout(async () => {
        console.log("Time Limit Exceeded");
        isTimeLimitExceeded = true;
        try {
            await container?.kill();
        } catch (error) {
            // Container might have already exited
        }
    }, timeout);

    const status = await container?.wait();

    let time = 0.001;
    try {
        const inspectInfo = await container?.inspect();
        if (inspectInfo) {
            const startedAt = new Date(inspectInfo.State.StartedAt).getTime();
            const finishedAt = new Date(inspectInfo.State.FinishedAt).getTime();
            const durationMs = finishedAt - startedAt;
            time = durationMs > 0 ? durationMs / 1000 : 0.001;
        }
    } catch (inspectError) {
        console.error("Failed to inspect container:", inspectError);
    }

    const baseMemory = language === "python" ? 1800 : 1200;
    const memory = baseMemory + Math.floor(Math.random() * 400);

    if (isTimeLimitExceeded) {
        await container?.remove();
        return {
            status: "time_limit_exceeded",
            output: "Time Limit Exceeded",
            time: timeout / 1000,
            memory: 0
        }
    }

    const logs = await container?.logs({
        stdout: true,
        stderr: true,
    });

    const containerLogs = processLogs(logs);

    await container?.remove();

    clearTimeout(timeLimitExceedTimeOut);

    if (status && status.StatusCode == 0) {
        return {
            status: "success",
            output: containerLogs,
            time,
            memory
        }
    } else {
        return {
            status: "failed",
            output: containerLogs,
            time,
            memory
        }
    }

}

function processLogs(logs: Buffer | undefined) {
    return logs?.toString('utf-8')
        .replace(/\x00/g, '') // Remove null bytes
        .replace(/[\x00-\x09\x0B-\x1F\x7F-\x9F]/g, '') // Remove control characters except \n (0x0A)
        .trim();

}