const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Task = require("./models/Task");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB Bağlantısı
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Bağlantısı Başarılı!"))
  .catch((err) => console.error("❌ MongoDB Bağlantı Hatası:", err));

// --- API YOLLARI ---

// 1. Tüm görevleri getir
app.get("/api/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Hata oluştu" });
  }
});

// 2. Yeni görev ekle
app.post("/api/tasks", async (req, res) => {
  const { description } = req.body;
  if (!description)
    return res.status(400).json({ message: "Açıklama gerekli" });

  try {
    const newTask = new Task({ description });
    await newTask.save();
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ message: "Kaydedilemedi" });
  }
});

// 3. Görevi Sil (Bunu da ekleyelim, lazım olacak)
app.delete("/api/tasks/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Görev silindi" });
  } catch (err) {
    res.status(500).json({ message: "Silinemedi" });
  }
});

app.listen(PORT, () => {
  console.log(`📡 Sunucu http://localhost:${PORT} portunda yayında...`);
});
