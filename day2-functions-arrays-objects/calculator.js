function getAverage(numbers) {
    let total = 0;
    // Loop through each number and add it to the total
    for (let i = 0; i < numbers.length; i++) {
        total = total + numbers[i];
    }
    // Divide by the amount of numbers to get the average
    return total / numbers.length;
}

const myNumbers = [10, 20, 30, 40];
console.log("Task 1 - Average:", getAverage(myNumbers));