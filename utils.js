
/*
 * IT103 - Programming 1
 * WEEK 7 - Functions I
 * Laboratory 7 - Reusable Function Library
 * Name: Leinard Rhenz Daomilas
 */


/*
 * 1. Mathematical Function
 * Purpose: Calculate the average of three numbers.
 * Parameters: a, b, c (number)
 * Return Type: Number or String
 */
function computeAverage(a, b, c) {

    // Guard clause
    if (
        typeof a !== 'number' ||
        typeof b !== 'number' ||
        typeof c !== 'number'
    ) {
        return 'Numbers only';
    }

    return Number(((a + b + c) / 3).toFixed(2));
}


/*
 * 2. String Function
 * Purpose: Format a person's name.
 * Parameters: first (string), last (string)
 * Return Type: String
 */
function formatName(first, last) {

    return `${last.toUpperCase()}, ${first}`;
}


/*
 * 3. Data-Processing Function
 * Purpose: Count the number of passing scores.
 * Parameters: scores (array), passingMark (number)
 * Default Parameter: 75
 * Return Type: Number
 */
function countPassing(scores, passingMark = 75) {

    let count = 0;

    for (const score of scores) {
        if (score >= passingMark) {
            count++;
        }
    }

    return count;
}


// TEST CASES

console.log(computeAverage(88, 92, 79));
console.log(formatName('Leinard Rhenz', 'Daomilas'));
console.log(countPassing([88, 62, 95, 74, 81]));

// ADDITIONAL TEST CASES

// Boundary Test
console.log(computeAverage(100, 100, 100));

// Invalid Test
console.log(computeAverage("hello", 90, 80));

// Custom Passing Mark
console.log(countPassing([80, 85, 90], 85));