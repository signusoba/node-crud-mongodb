import mongoose from "mongoose";
import app from "./app.js";

const port = 3001;
const mongoURI = "mongodb+srv://mscllosa_db_user:12345@cluster0.qvgp6aw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("Connected to MongoDB Atlas");
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch(err => console.error("Could not connect to MongoDB...", err));