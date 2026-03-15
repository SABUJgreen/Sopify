require("dotenv").config();
const express = require("express");
const cors = require("cors");
const storeRoutes = require("./routes/store");
const { connectDB } = require("./db");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "1mb" }));

app.get("/health", (req, res) => res.json({ ok: true }));
app.use("/api", storeRoutes);

const start = async () => {
  const useMemory = process.env.USE_IN_MEMORY === "true";
  if (!useMemory) {
    try {
      await connectDB();
      console.log("Connected to MongoDB");
    } catch (err) {
      console.error("MongoDB connection failed", err.message);
      console.log("Tip: set USE_IN_MEMORY=true to use sample data without MongoDB.");
      process.exit(1);
    }
  } else {
    console.log("Using in-memory data. MongoDB is not connected.");
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

start();
