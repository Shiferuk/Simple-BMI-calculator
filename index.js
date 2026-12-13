const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/calculate-bmi", (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height) / 100;

  if (!weight || !height || weight <= 0 || height <= 0) {
    return res.status(400).send("Invalid input. <a href='/'>Back</a>");
  }

  const bmi = (weight / (height * height)).toFixed(1);

  let category = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "blue";
  } else if (bmi < 25) {
    category = "Normal";
    color = "green";
  } else if (bmi < 30) {
    category = "Overweight";
    color = "yellow";
  } else {
    category = "Obese";
    color = "red";
  }

  res.send(`
    <link rel="stylesheet" href="/style.css">
    <div class="container">
      <h1>Your BMI</h1>
      <div class="result ${color}">
        <p>${bmi}</p>
        <p>${category}</p>
      </div>
      <a href="/">Calculate again</a>
    </div>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
