import "dotenv/config.js";
import app from "../src/app.js";
import { connectDB } from "../src/lib/db.js";

let dbPromise;

export default async function handler(req, res) {
    if (!dbPromise) {
        dbPromise = connectDB();
    }
    try {
        await dbPromise;
    } catch (error) {
        res.status(500).json({ message: "Database connection failed" });
        return;
    }
    return app(req, res);
}
