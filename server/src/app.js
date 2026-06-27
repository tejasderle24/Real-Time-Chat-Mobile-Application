import express from "express"
import cors from "cors"
import corsOptions from "./config/cors.js";
// import apiRoutes from "./routes/index.js"

const app = express();

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "Real Time Chat App Backend Server Live...!" });
});

// app.use("/api/v1", apiRoutes);

export default app; 