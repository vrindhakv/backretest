const express = require("express");
const cors = require("cors");
require("./connection");          // MongoDB connection
const BlogModel = require("./model");   // ✅ FIXED PATH

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(cors());

// POST API – Add Blog
app.post("/add", async (req, res) => {
  try {
    const blog = new BlogModel(req.body);
    await blog.save();
    res.send({ message: "Blog added successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error adding blog" });
  }
});

// GET API – Fetch Blogs
app.get("/get", async (req, res) => {
  try {
    const data = await BlogModel.find();
    res.send(data);
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error fetching blogs" });
  }
});

// DELETE API – Delete Blog
app.delete("/delete/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndDelete(req.params.id);
    res.send({ message: "Blog deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error deleting blog" });
  }
});

// UPDATE API – Update Blog
app.put("/update/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndUpdate(req.params.id, req.body);
    res.send({ message: "Blog updated successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error updating blog" });
  }
});

app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});
