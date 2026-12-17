// npm install web-vitals
import { onCLS, onINP, onLCP } from "web-vitals";

function report(metric) {
  // In real life, send to your analytics endpoint
  console.log(metric.name, Math.round(metric.value), metric.rating);
  // navigator.sendBeacon("/analytics", JSON.stringify(metric));
}

onLCP(report);
onINP(report);
onCLS(report);
