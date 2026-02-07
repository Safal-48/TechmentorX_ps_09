import express from "express";
import cors from "cors";
import routes from "./routes.js";
import { storage } from "./storage.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", routes);

// SEED COURSES
(async () => {
  if ((await storage.getCourses()).length === 0) {
    await storage.createCourse({
      title: "HTML & CSS",
      description: "Web fundamentals",
      price: "Free",
    });
    await storage.createCourse({
      title: "JavaScript",
      description: "JS from scratch",
      price: "Free",
    });
    await storage.createCourse({
      title: "React",
      description: "Frontend framework",
      price: "₹1999",
    });
  }
})();

app.listen(3000, () =>
  console.log("✅ Backend running at http://localhost:3000")
);