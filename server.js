import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";

dotenv.config();

import bfhlRoutes from "./routes/bfhl.routes.js";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use("/", bfhlRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    is_success: false,
    message: "Internal Server Error"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
