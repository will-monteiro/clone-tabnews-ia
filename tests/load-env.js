import { existsSync } from "node:fs";
import path from "node:path";

const envFile = path.join(process.cwd(), ".env.development");

if (existsSync(envFile)) process.loadEnvFile(envFile);
