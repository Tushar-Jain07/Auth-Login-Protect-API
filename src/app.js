const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger/openapi.json");

const authRoutes = require("./routes/auth");
const publicRoutes = require("./routes/public");
const protectedRoutes = require("./routes/protected");

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  // swagger docs
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
    customCss: ".swagger-ui .topbar { display: none }",
    customSiteTitle: "Auth API Docs",
  }));

  app.get("/", (req, res) => {
    res.json({
      message: "Auth API is running",
      docs: "/docs",
      routes: {
        "POST /auth/signup": "register a new user",
        "POST /auth/login": "log in and get JWT",
        "POST /auth/logout": "log out (needs token)",
        "GET /public/info": "public info",
        "GET /protected/profile": "user profile (needs token)",
        "GET /protected/dashboard": "dashboard (needs token)",
      },
    });
  });

  app.use("/auth", authRoutes);
  app.use("/public", publicRoutes);
  app.use("/protected", protectedRoutes);

  // error handler
  app.use((err, req, res, _next) => {
    console.error(err.message);
    res.status(err.status || 500).json({ error: err.message || "Something went wrong" });
  });

  return app;
}

module.exports = createApp;
