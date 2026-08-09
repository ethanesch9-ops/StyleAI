const button = document.getElementById("actionButton");

button.addEventListener("click", function () {
  let style = document.getElementById("style").value;
  let weather = document.getElementById("weather").value;
  let budget = document.getElementById("budget").value;
  let occasion = document.getElementById("occasion").value;

  let outfit = "";

  if (style === "vintage") {
    outfit = `
      <h2>Vintage Fit</h2>
      <p>👕 Graphic vintage tee<br>👖 Straight-leg denim jeans<br>👟 Retro sneakers<br>🧥 Add a thrifted jacket for layering</p>
    `;
  }

  if (style === "streetwear") {
    outfit = `
      <h2>Streetwear Fit</h2>
      <p>👕 Oversized hoodie<br>👖 Baggy cargos<br>👟 Statement sneakers<br>🧢 Add accessories</p>
    `;
  }

  if (style === "minimal") {
    outfit = `
      <h2>Minimal Fit</h2>
      <p>👕 Neutral crewneck<br>👖 Clean trousers<br>👟 Simple sneakers</p>
    `;
  }

  if (style === "athletic") {
    outfit = `
      <h2>Athletic Fit</h2>
      <p>👕 Performance shirt<br>🩳 Athletic shorts<br>👟 Training shoes</p>
    `;
  }

  if (style === "business") {
    outfit = `
      <h2>Business Casual Fit</h2>
      <img src="images/business.svg" class="outfit-image" alt="Business casual outfit">
      <p>👔 Oxford button-down shirt<br>👖 Chinos or tailored pants<br>👞 Loafers<br>⌚ Simple watch</p>
    `;
  }

  if (style === "oldmoney") {
    outfit = `
      <h2>Old Money Fit</h2>
      <img src="images/oldmoney.svg" class="outfit-image" alt="Old money outfit">
      <p>🧥 Knit sweater<br>👖 Pleated trousers<br>👞 Leather shoes<br>🕶️ Classic accessories</p>
    `;
  }

  if (style === "y2k") {
    outfit = `
      <h2>Y2K Fit</h2>
      <img src="images/y2k.svg" class="outfit-image" alt="Y2K outfit">
      <p>👕 Graphic tee<br>👖 Baggy jeans<br>👟 Retro sneakers<br>🧢 Throwback accessories</p>
    `;
  }

  if (style === "western") {
    outfit = `
      <h2>Western Fit</h2>
      <img src="images/western.svg" class="outfit-image" alt="Western outfit">
      <p>🤠 Denim jacket<br>👕 Flannel shirt<br>👖 Jeans<br>🥾 Boots</p>
    `;
  }

  if (weather === "cold") {
    outfit += "<p>❄️ Add a jacket or coat.</p>";
  }

  if (weather === "warm") {
    outfit += "<p>☀️ Choose lighter fabrics.</p>";
  }

  if (budget === "low") {
    outfit += "<p>💸 Great for thrifted or budget-friendly finds.</p>";
  }

  if (budget === "medium") {
    outfit += "<p>✨ Balanced mix of thrift and quality pieces.</p>";
  }

  if (budget === "high") {
    outfit += "<p>💎 High-end vintage styling with premium details.</p>";
  }

  outfit += `<p><strong>Occasion:</strong> ${occasion}</p>`;
  outfit += `<p><strong>Budget:</strong> ${budget}</p>`;

  document.getElementById("result").innerHTML = outfit;
});
