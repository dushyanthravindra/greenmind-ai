function analyze() {

  let km = Number(document.getElementById("km").value);
  let electricity = Number(document.getElementById("electricity").value);
  let food = Number(document.getElementById("food").value);

  // AI-style weighted calculation
  let score = (km * 0.3) + (electricity * 0.5) + (food * 10);

  document.getElementById("score").innerText =
    "Carbon Score: " + score.toFixed(2);

  let level = "";
  let advice = "";

  if (score < 50) {
    level = "🟢 Eco Champion";
    advice = "Excellent! You are leading a sustainable lifestyle.";
  } 
  else if (score < 120) {
    level = "🟡 Moderate Impact";
    advice = "Try reducing travel and electricity usage.";
  } 
  else {
    level = "🔴 High Impact";
    advice = "Critical! Switch to eco-friendly habits immediately.";
  }

  document.getElementById("level").innerText = level;
  document.getElementById("advice").innerText = advice;
}