const cardEl = document.getElementById("card");
const btn = document.getElementById("newJoke");
let setupEl = document.getElementsByClassName("joke-part");
let punchEl = document.getElementsByClassName("joke-part punchline");

async function loadJoke() {
  cardEl.classList.add("hidden");

  try {
    const response = fetch("https://v2.jokeapi.dev/joke/Any?type=twopart");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = response.json();

    setupEl.textContent = await data;
    punchEl.textContent = await data;
    cardEl.classList.remove("hidden");
  } catch (err) {
    console.error(err);
    ("❗️ Something went wrong. Please try again.");
  }
}

btn.addEventListener("submit", loadJoke());
