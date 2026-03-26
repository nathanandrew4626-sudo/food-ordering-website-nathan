document.getElementById("applyBtn").addEventListener("click", function () {

  const name = document.getElementById("name").value;
  const cuisine = document.getElementById("cuisine").value;
  const budget = document.getElementById("budget").value;
  const spice = document.getElementById("spice").value;
  const orderType = document.querySelector('input[name="orderType"]:checked').value;

  const greeting = document.getElementById("mainGreeting");
  const resultBox = document.getElementById("resultBox");

  if (!name || !cuisine || !budget || !spice) {
    resultBox.innerHTML = "Please fill all fields.";
    return;
  }

  greeting.textContent = `Welcome, ${name}, to Nathan’s Food Ordering Website`;

  let recommendation = "";

  if (cuisine === "Sri Lankan") {
    recommendation = "Chicken Kottu";
  } else if (cuisine === "Italian") {
    recommendation = "Margherita Pizza";
  } else if (cuisine === "Asian") {
    recommendation = "Spicy Noodles";
  } else {
    recommendation = "Burger Meal";
  }

  resultBox.innerHTML = `
    <h3>Hello ${name}!</h3>
    <p>Recommended Meal: ${recommendation}</p>
    <p>Spice Level: ${spice}</p>
    <p>Order Type: ${orderType}</p>
  `;
});