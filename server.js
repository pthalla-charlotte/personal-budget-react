const express = require("express");
const cors = require("cors");
const app = express();
const port = 4000; // Changed the port to 4000 

app.use(cors());

const budget = {
  myBudget: [
    { title: "Food Orders", budget: 300 },
    { title: "Rent", budget: 175 },
    { title: "Groceries", budget: 50 },
    { title: "Movies", budget: 20 },
    { title: "Shopping", budget: 130 },
    { title: "Travel", budget: 800 },
  ],
};

app.get("/budget", (req, res) => {
  res.json(budget);
});

app.listen(port, () => {
  console.log(`API served at http://localhost:${port}`);
});
