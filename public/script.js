document.getElementById("form").addEventListener("submit", function (e) {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);

  if (!weight || !height || weight <= 0 || height <= 0) {
    e.preventDefault();
    alert("Weight and height must be positive numbers!");
  }
});
