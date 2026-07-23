require("dotenv").config();
require("./supabaseClient"); // make sure supabase connects

const createApp = require("./app");

const PORT = process.env.PORT || 3000;
const app = createApp();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger docs at http://localhost:${PORT}/docs`);
  console.log("Server running and connected to Supabase");
});
