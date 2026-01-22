const mongoose = require("mongoose");

// DB Connection
mongoose
  .connect(
    "mongodb+srv://vrindha2006kv_db_user:lbrBGZFHB6neTwwb@cluster.exzqnck.mongodb.net/BlogDB?retryWrites=true&w=majority",
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });

module.exports = mongoose;
