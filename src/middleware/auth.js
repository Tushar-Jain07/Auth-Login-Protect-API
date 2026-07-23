const supabase = require("../supabaseClient");

// ─── Auth Middleware ─────────────────────────────────────────────────
// Extracts the Bearer token from the Authorization header,
// verifies it with Supabase, and attaches the user to the request.
// If the token is missing, malformed, or invalid, returns 401.
async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  // Check if Authorization header exists and has correct format
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Access token required" });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Access token required" });
  }

  // Verify the token with Supabase
  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }

  // Attach user and token to request for downstream use
  req.user = data.user;
  req.token = token;

  next();
}

module.exports = requireAuth;
