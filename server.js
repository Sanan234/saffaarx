require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { Pool } = require("pg");
const authRoutes = require("./src/routes/auth");
const travelRoutes = require("./src/routes/travel");
const bookingRoutes = require("./src/routes/bookings");
const adminRoutes = require("./src/routes/admin");
const app = express();
const port = process.env.PORT || 5000;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false
});
app.locals.db = pool;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }));
app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", async (req, res) => {
  let database = "not configured";
  try { await pool.query("SELECT 1"); database = "connected"; }
  catch (e) { database = "disconnected"; }
  res.json({ status: "ok", app: "SafarX API", database, time: new Date().toISOString() });
});
app.use("/api/auth", authRoutes);
app.use("/api/travel", travelRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);

app.get("*", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(port, () => console.log(`SafarX running at http://localhost:${port}`));
