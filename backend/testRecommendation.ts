
import { recommendModel } from "./recommendation";

const result = recommendModel(
  "Good Enough Is Fine",
  "GPT-4"
);

console.log("Recommended Model:", result.name);
console.log("Model Tier:", result.tier);
console.log("Estimated Price:", result.price);
