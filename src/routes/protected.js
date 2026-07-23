const express = require("express");
const requireAuth = require("../middleware/auth");

const router = express.Router();

// all routes here need a valid token
router.use(requireAuth);

// GET /protected/profile - returns user info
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

// GET /protected/dashboard - another protected route
router.get("/dashboard", (req, res) => {
  res.status(200).json({
    message: "Welcome to the dashboard",
    user_id: req.user.id,
    email: req.user.email,
    metadata: {
      note: "This is a protected dashboard route",
      authenticated: true,
    },
  });
});

module.exports = router;
