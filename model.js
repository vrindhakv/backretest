const mongoose = require("mongoose");

// Blog Schema
const schema = mongoose.Schema({
  title: String,
  content: String,
  img_url: String,
});

// Create Model and Export
const BlogModel = mongoose.model("Blog", schema);

module.exports = BlogModel;
