const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger/openapi.json");

const authRoutes = require("./routes/auth");
const publicRoutes = require("./routes/public");
const protectedRoutes = require("./routes/protected");

function createApp() {
  const app = express();

  // --- Core Middleware ---
  app.use(cors());
  app.use(express.json());

  // --- Swagger UI at /docs ---
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
    customCss: ".swagger-ui .topbar { display: none }",
    customSiteTitle: "Auth API — Swagger Docs",
  }));

  // --- Root Route ---
  app.get("/", (req, res) => {
    res.json({
      message: "Auth API is running",
      docs: "/docs",
      routes: {
        "POST /auth/signup": "register a new user",
        "POST /auth/login": "log in and receive JWT",
        "POST /auth/logout": "log out (requires token)",
        "GET  /public/info": "public information (no auth)",
        "GET  /protected/profile": "user profile (requires token)",
        "GET  /protected/dashboard": "dashboard (requires token)",
      },
    });
  });

  // --- Route Groups ---
  app.use("/auth", authRoutes);
  app.use("/public", publicRoutes);
  app.use("/protected", protectedRoutes);

  // --- Global Error Handler ---
  app.use((err, req, res, _next) => {
    console.error(err.message);
    res.status(err.status || 500).json({
      error: err.message || "Something went wrong",
    });
  });

  return app;
}

module.exports = createApp;
