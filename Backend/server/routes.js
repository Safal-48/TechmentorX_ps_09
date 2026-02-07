import express from "express";
import { storage } from "./storage.js";

const router = express.Router();

// AUTH
router.post("/auth/register", async (req, res) => {
  const { username, password } = req.body;
  const exists = await storage.getUserByUsername(username);
  if (exists) return res.status(400).json({ message: "User exists" });

  const user = await storage.createUser({ username, password });
  res.json(user);
});

router.post("/auth/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await storage.getUserByUsername(username);

  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json(user);
});

// COURSES
router.get("/courses", async (req, res) => {
  res.json(await storage.getCourses());
});

// ENROLLMENTS
router.post("/enroll", async (req, res) => {
  const { userId, courseId } = req.body;
  const enrollment = await storage.createEnrollment(userId, courseId);
  res.json(enrollment);
});

router.get("/enrollments/:userId", async (req, res) => {
  const enrollments = await storage.getEnrollments(Number(req.params.userId));
  res.json(enrollments);
});

router.patch("/progress/:id", async (req, res) => {
  const { progress } = req.body;
  const updated = await storage.updateEnrollmentProgress(
    Number(req.params.id),
    progress
  );
  res.json(updated);
});

export default router;