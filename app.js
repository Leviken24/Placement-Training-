import express from "express";
import dotenv from "dotenv";
import { connectToDatabase } from "./src/connectToDB.js";
dotenv.config();

const app = express();
app.use(express.json());

connectToDatabase();

app.get("/health", (req, res) => {
  const response = {
    message: "Server health is good....",
};
res.json(response);
});


app.listen(3000, () => {
  console.log("Server is up and running on port 3000");
});