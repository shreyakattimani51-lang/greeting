import { createFxRunner } from "./fx/runner.js";
import { randomEffectFactory } from "./fx/effects.js";

const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const output = document.getElementById("output");
const canvas = document.getElementById("fxCanvas");

const fx = createFxRunner(canvas);

function greet() {
  output.textContent = "Hello";
  const factory = randomEffectFactory();
  fx.play(factory);
}

greetBtn.addEventListener("click", greet);
nameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") greet();
});

