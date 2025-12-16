import express from "express";
import { v4 as uuid } from "uuid";

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

let posts = [
  {
    id: uuid(),
    title: "Welcome to PixelInk ✨",
    content: "PixelInk is a lightweight, modern blogging platform built using Node.js, Express, and EJS without relying on a database. It’s perfect for beginners to showcase CRUD functionality, front-end design, and basic backend logic.",
    createdAt: new Date()
  },
  {
    id: uuid(),
    title: "Why I Love Web Development 💻",
    content: "Web development allows me to turn ideas into real-world applications.",
    createdAt: new Date()
  }
];

const formatDate = (date) => {
  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
};

// Home
app.get("/", (req, res) => {
  res.render("home", { posts,formatDate });
});

// Create page
app.get("/create", (req, res) => {
  res.render("create");
});

// Create post
app.post("/create", (req, res) => {
  posts.unshift({
    id: uuid(),
    title: req.body.title,
    content: req.body.content,
    createdAt: new Date()
  });
  res.redirect("/");
});

// Edit page
app.get("/edit/:id", (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  res.render("edit", { post });
});

// Update post
app.post("/edit/:id", (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  post.title = req.body.title;
  post.content = req.body.content;
  res.redirect("/");
});

// Delete post
app.post("/delete/:id", (req, res) => {
  posts = posts.filter(p => p.id !== req.params.id);
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
