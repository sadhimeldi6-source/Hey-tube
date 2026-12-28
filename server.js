const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to HeyTube Server!");
});

app.get("/api/status", (req, res) => {
  res.json({
    app: "HeyTube",
    status: "Online"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("HeyTube Server Started on " + PORT);
});
