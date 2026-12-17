// Run with: node parseint-vs-number.js
console.log(parseInt("1,234"));        // 1      (stops at the comma)
console.log(Number("1,234"));          // NaN    (whole string is not a valid number)

const cleaned = "1,234".replaceAll(",", "");
console.log(Number(cleaned));          // 1234   (correct)

console.log(parseInt("12px"));         // 12     (useful for extracting)
console.log(Number("12px"));           // NaN    (strict)
console.log(Number(""));               // 0      (surprise: empty string becomes 0)
console.log(parseInt("08", 10));       // 8      (always pass the radix, 10)
console.log(parseInt(0.0000005));      // 5      (classic gotcha: it first converts to "5e-7")
