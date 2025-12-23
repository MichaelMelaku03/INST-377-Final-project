const express = require("express");
const path = require("path");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const PORT = 3000;

/* =========================
   SUPABASE CONFIG (HARDCODED FOR SUBMISSION)
   ========================= */
const SUPABASE_URL = "https://qnammyrsstrvkdvzglrk.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFuYW1tcnlzc3RydmtkdnpnbHJrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYzNjI2ODYsImV4cCI6MjA4MTkzODY4Nn0.EWrCWZHQfBH-x-oApKSgjnfHah1mJywjXcrRlTB4Xak";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/* =========================
   MIDDLEWARE
   ========================= */
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

/* =========================
   ROUTES
   ========================= */

// Health check
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

// GET items
app.get("/api/items", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("items")
      .select("text")
      .order("id", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// POST item
app.post("/api/items", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ error: "Text required" });
    }

    const { error } = await supabase
      .from("items")
      .insert([{ text: text.trim() }]);

    if (error) throw error;

    res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   START SERVER
   ========================= */
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
