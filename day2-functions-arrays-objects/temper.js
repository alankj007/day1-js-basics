// --- TASK 2: CELSIUS TO FAHRENHEIT ---

const celsiusTemps = [0, 10, 20, 30, 40];

// map() automatically loops through and applies the formula to each temp
const fahrenheitTemps = celsiusTemps.map(temp => (temp * 9/5) + 32);

console.log("Task 2 - Fahrenheit Temps:", fahrenheitTemps);