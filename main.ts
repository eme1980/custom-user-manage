import { getHealth } from "./src/shared/health.js";

const health = getHealth(true);
console.log("Health status:", health);
