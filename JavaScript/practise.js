//1
// var a = 10;
// var b = 20;
// console.log(a + b);
// console.log(a - b);
// console.log(a * b);

//2
// var a = 5;
// console.log(a++);
// console.log(++a);
// console.log(a);

//3
// var x = 0;
// if (x) {
//     console.log("True");
// } else {
//     console.log("False");
// }

//4
// var a = 10;
// var b = "10";
// console.log(a == b);
// console.log(a === b);

//5
// var a = 10;
// var b = 5;
// console.log(a > b && b < 10);
// console.log(a < b || b == 5);

//6
// var a = 5;
// var b = 2;
// console.log(a++ + ++b);
// console.log(a + b);

//7
// var x = 10;

// if (x > 5)
//     if (x < 15)
//         console.log("A");
//     else
//         console.log("B");
// else
//     console.log("C");

//8
// console.log(null == undefined);
// console.log(null === undefined);
// console.log(null || 100);
// console.log(null ?? 100);

// var a = 0;
// var b = false;
// var c = "";
// console.log(a || 50);
// console.log(a ?? 50);
// console.log(b || true);
// console.log(b ?? true);
// console.log(c || "Hello");
// console.log(c ?? "Hello");

//9
// for (var i = 1; i <= 5; i++) {
//     if (i == 3)
//         continue;
//     console.log(i);
// }

// for (var i = 1; i <= 6; i++) {
//     if (i == 3 || i == 5)
//         continue;

//     console.log(i);
// }

//10
// var a = 10;

// function test() {
//     var a = 20;
//     console.log(a);
// }

// test();
// console.log(a);

//11
// console.log(a);
// var a = 100;
// console.log(a);

//12
// console.log(sum(10, 20));

// function sum(a, b) {
//     return a + b;
// }

//13
// console.log(sum(10, 20));

// var sum = function(a, b) {
//     return a + b;
// };

//14
// var a = 10;

// function dada() {
//     console.log(a);
//     var a = 20;
// }

// dada();

//15
// var x = 5;

// function demo() {
//     x = 10;
//     console.log(x);
// }

// demo();
// console.log(x);

//16
// var a = 5;

// function test() {
//     console.log(a);
//     var a = 10;
//     console.log(a);
// }

// test();
// console.log(a);

//17
// var x = 10;

// function first() {
//     var x = 20;

//     function second() {
//         console.log(x);
//     }

//     second();
// }

// first();

// var x = 100;

// function first() {
//     var x = 200;

//     function second() {
//         var x = 300;
//         console.log(x);
//     }

//     second();
//     console.log(x);
// }

// first();
// console.log(x);

//18
// var a = 1;

// function demo() {
//     console.log(a);
//     a = 5;
//     console.log(a);
// }

// demo();
// console.log(a);

//19
// var x = 10;

// var result = (function(a) {
//     return a * 2;
// })(x);

// console.log(result);

//20
var a = 10;

function outer() {
    var a = 20;

    return function inner() {
        console.log(a);
    };
}

var result = outer();
result();