import "dotenv/config";
import http from "http";
import app from "./src/app.js";
// import connectDB from "./src/config/database.js";
import { logger } from "./src/utils/logger.js";

const PORT = process.env.PORT || 9000;

const startServer = async () => {
  try {
    // await connectDB();

    const httpServer = http.createServer(app);

    httpServer.listen(PORT, () => {
      logger.info(`Server running on port http://localhost:${PORT}`);
    });
  } catch (error) {
    logger.error("Failed to start server", error);
    process.exit(1);
  }
};

startServer();