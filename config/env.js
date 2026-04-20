import { config } from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, `../.env.${process.env.NODE_ENV || "development"}.local`);

const result = config({ path: envPath });

if (result.error) {
  console.error("Error loading .env file:", result.error);
}

export const PORT = process.env.PORT;
export const NODE_ENV = process.env.NODE_ENV || "development";
export const DB_URI = process.env.DB_URI;
