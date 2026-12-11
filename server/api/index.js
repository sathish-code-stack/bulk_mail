import app from "../server.js";
import connectDB from "../config/db.js";

let dbConnection;

export default async function handler(req, res) {
  try {
    if (!dbConnection) {
      dbConnection = connectDB();
    }

    await dbConnection;

    return app(req, res);
  } catch (error) {
    console.error("Backend Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server or database connection failed",
    });
  }
}
