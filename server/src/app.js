import express from "express"
import cors from "cors"
import corsOptions from "./config/cors.js";
import { toNodeHandler } from "better-auth/node";
import {auth} from "./lib/auth.js"
// import apiRoutes from "./routes/index.js"

const app = express();

app.all("/api/auth/{*any}", toNodeHandler(auth));
// Mount express json middleware after Better Auth handler
// or only apply it to routes that don't interact with Better Auth

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "Real Time Chat App Backend Server Live...!" });
});

// app.use("/api/v1", apiRoutes);

export default app; 