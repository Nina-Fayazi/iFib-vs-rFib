//         Program
// ---------------------------------
// Input              |   Output
// n                  |  nth Fibonacci number

// 1. Start
// 2. If n <= 2 return 1
// 3. Set first = 1
// 4. Set second = 1
// 5. Loop from 3 to n
// 6. next = first + second
// 7. first = second
// 8. second = next
// 9. Return second
// 10. End

function fibonacciIterative(n) {

    if (n <= 2) {
        return 1;
    }

    let first = 1;
    let second = 1;
    let next;

    for (let i = 3; i <= n; i++) {

        next = first + second;

        first = second;
        second = next;
    }

    return second;
}

// Tests
console.log(fibonacciIterative(1)); // 1
console.log(fibonacciIterative(2)); // 1
console.log(fibonacciIterative(3)); // 2
console.log(fibonacciIterative(7)); // 13


// Recursive Solution
// 1. Start
// 2. If n <= 2
//       return 1
// 3. Else
//       return fibonacci(n-1) + fibonacci(n-2)
// 4. End

function fibonacciRecursive(n) {

    if (n <= 2) {
        return 1;
    }

    return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
}

// Tests
console.log(fibonacciRecursive(1)); // 1
console.log(fibonacciRecursive(2)); // 1
console.log(fibonacciRecursive(3)); // 2
console.log(fibonacciRecursive(7)); // 13   
