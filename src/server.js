require("dotenv").config();

const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const pool = require("./db");
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const { authenticateToken, authorizeRole } = require("./middleware/authMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ success: true, message: "CleanTech Day 12 API is running" });
});

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT NOW()");
    res.json({ success: true, message: "PostgreSQL connected successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Database connection failed" });
  }
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.get("/api/protected", authenticateToken, (req, res) => {
  res.json({ success: true, message: "You accessed a protected route!", user: req.user });
});

app.get("/api/admin", authenticateToken, authorizeRole("admin"), (req, res) => {
  res.json({ success: true, message: "Welcome, admin!" });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Resource not found." });
});

app.use((error, req, res, next) => {
  console.error(error.message);
  res.status(error.status || 500).json({
    success: false,
    message: error.status === 400 ? "Invalid request body." : "Internal server error."
  });
});

const PORT = process.env.PORT || 5001;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Day 12 API running at http://localhost:${PORT}`);
    console.log(`Swagger documentation: http://localhost:${PORT}/api-docs`);
  });
}

module.exports = app;
