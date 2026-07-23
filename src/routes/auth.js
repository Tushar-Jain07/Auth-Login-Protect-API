const express = require("express");
const supabase = require("../supabaseClient");
const requireAuth = require("../middleware/auth");

const router = express.Router();

// ─── POST /auth/signup ──────────────────────────────────────────────
// Purpose: Register a new user account via Supabase Auth
router.post("/signup", async (req, res) => {
  const { email, password } = req.body;

  // Input validation
  if (!email || !password) {
    return res.status(400).json({
      error: "Email and password are required",
    });
  }

  const { data, error } = await supabase.auth.signUp({ email, password });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.status(201).json({
    message: "User created successfully",
    user: data.user,
  });
});

// ─── POST /auth/login ───────────────────────────────────────────────
// Purpose: Authenticate user and return JWT tokens
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // Input validation
  if (!email || !password) {
    return res.status(400).json({
      error: "Email and password are required",
    });
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return res.status(401).json({ error: "Invalid login credentials" });
  }

  return res.status(200).json({
    message: "Login successful",
    access_token: data.session.access_token,
    refresh_token: data.session.refresh_token,
    user: data.user,
  });
});

// ─── POST /auth/logout ──────────────────────────────────────────────
// Purpose: Terminate the user session (protected route)
router.post("/logout", requireAuth, async (req, res) => {
  // The middleware has already verified the token is valid.
  // Call signOut to end the session on Supabase's side.
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Logout error:", error.message);
  }

  return res.status(204).send();
});

module.exports = router;
