const express = require("express");
const requireAuth = require("../middleware/auth");

const router = express.Router();

// Apply auth middleware to ALL routes in this router
router.use(requireAuth);

// ─── GET /protected/profile ─────────────────────────────────────────
// Purpose: Return private user profile data (requires valid JWT)
router.get("/profile", (req, res) => {
  const user = req.user;

  res.status(200).json({
    message: "Access granted to profile",
    profile: {
      id: user.id,
      email: user.email,
      created_at: user.created_at,
      last_sign_in_at: user.last_sign_in_at,
    },
  });
});

// ─── GET /protected/dashboard ───────────────────────────────────────
// Purpose: Second protected route to demonstrate middleware reuse
router.get("/dashboard", (req, res) => {
  const user = req.user;

  res.status(200).json({
    message: "Welcome to the dashboard",
    user_id: user.id,
    email: user.email,
    metadata: {
      note: "This is a protected dashboard route",
      authenticated: true,
    },
  });
});

module.exports = router;
