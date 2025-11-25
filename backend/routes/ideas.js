import express from "express";
import Idea from "../models/Idea.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const { title, description, tags = [], category } = req.body;
    const newIdea = new Idea({
      user: req.user.id,
      title,
      description,
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(",").map(t => t.trim()) : []),
      category,
    });
    const saved = await newIdea.save();
    await saved.populate("user", "name");
    res.json(saved);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const ideas = await Idea.find().populate("user", "name").sort({ createdAt: -1 });
    res.json(ideas);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

router.get("/mine", auth, async (req, res) => {
  try {
    const ideas = await Idea.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(ideas);
  } catch (err) { res.status(500).json({ msg: "Server error" }); }
});

router.put("/:id", auth, async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    if (!idea) return res.status(404).json({ msg: "Not found" });
    if (idea.user.toString() !== req.user.id) return res.status(401).json({ msg: "Unauthorized" });

    const { title, description, tags = [], category } = req.body;
    idea.title = title ?? idea.title;
    idea.description = description ?? idea.description;
    idea.tags = Array.isArray(tags) ? tags : tags ? tags.split(",").map(t => t.trim()) : idea.tags;
    idea.category = category ?? idea.category;
    await idea.save();
    res.json(idea);
  } catch (err) { res.status(500).json({ msg: "Server error" }); }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    if (!idea) return res.status(404).json({ msg: "Not found" });
    if (idea.user.toString() !== req.user.id) return res.status(401).json({ msg: "Unauthorized" });
    await idea.deleteOne();
    res.json({ msg: "Idea removed" });
  } catch (err) {
    console.error('Delete idea error:', err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
});

router.post("/like/:id", auth, async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    if (!idea) return res.status(404).json({ msg: "Not found" });

    const exists = idea.likes.find(l => l.toString() === req.user.id);
    if (exists) {
      idea.likes = idea.likes.filter(l => l.toString() !== req.user.id);
    } else {
      idea.likes.push(req.user.id);
    }
    await idea.save();
    res.json({ likes: idea.likes.length });
  } catch (err) { res.status(500).json({ msg: "Server error" }); }
});

router.post("/comment/:id", auth, async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    if (!idea) return res.status(404).json({ msg: "Not found" });

    idea.comments.push({ user: req.user.id, text: req.body.text });
    await idea.save();
    res.json(idea.comments);
  } catch (err) { res.status(500).json({ msg: "Server error" }); }
});

export default router;
