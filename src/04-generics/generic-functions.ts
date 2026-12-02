export {};

// ============================================================
// IDEA: generics
// A generic is a TYPE PLACEHOLDER. Instead of fixing a type, you
// write T and the caller decides. One function then works for any
// type AND keeps the type information (unlike any).
//   const first = <T>(arr: T[]): T | undefined => arr[0];
// ============================================================

// ============================================================
// 1. JavaScript first (works for anything, nothing is checked)
// ============================================================
// const first = (arr) => arr[0];
// first([1, 2, 3]);   // 1
// first(["a", "b"]);  // "a"
// JavaScript does not care. TypeScript needs to know the types.

// ============================================================
// 2. The problem with any: the type is lost
// ============================================================
const firstAny = (arr: any[]): any => arr[0];
const lost = firstAny([1, 2, 3]); // hover: lost is any
// lost.toUpperCase();            // no error, but crashes at runtime
console.log(lost); // 1

// ============================================================
// 3. Generic function: <T>
// ============================================================
const first = <T>(arr: T[]): T | undefined => arr[0];

console.log(first([1, 2, 3])); // 1
console.log(first(["a", "b"])); // a
console.log(first([])); // undefined
// Hover over first(...) calls: number | undefined, string | undefined

// ============================================================
// 4. Inferred vs explicit type argument
// ============================================================
console.log(first<number>([1, 2, 3])); // 10 (explicit: you say T = number)
console.log(first<string>([])); // undefined (explicit, useful for an empty array)

// ============================================================
// 5. Identity: the simplest generic
// ============================================================
const identity = <T>(value: T): T => value;
console.log(identity("hi")); // hi
console.log(identity(42)); // 42
// Hover over each call and see what T became.

// ============================================================
// 6. Generic that returns the same kind of array
// ============================================================
const reverse = <T>(arr: T[]): T[] => [...arr].reverse();

console.log(reverse([1, 2, 3])); // [ 3, 2, 1 ]
console.log(reverse(["a", "b"])); // [ 'b', 'a' ]

// ============================================================
// 7. Multiple type parameters: <A, B>
// ============================================================
const pair = <A, B>(a: A, b: B): [A, B] => [a, b];
const swap = <A, B>(arr: [A, B]): [B, A] => [arr[1], arr[0]];

console.log(pair("age", 25)); // [ 'age', 25 ]
console.log(swap(["a", 1])); // [ 1, 'a' ]

// ============================================================
// 8. Generic with a callback: the output type depends on the function
// ============================================================
const mapArray = <T, U>(arr: T[], fn: (item: T) => U): U[] => arr.map(fn); // The name `item` is only a label (`x` or `value` work the same)
// const mapArray = <Input, Output>(arr: Input[], fn: (item: Input) => Output): Output[] => arr.map(fn); // Use unique names within one declaration

console.log(mapArray([1, 2, 3], (n) => n * 2)); // [ 2, 4, 6 ]
console.log(mapArray(["a", "bb"], (s) => s.length)); // [ 1, 2 ]
// T is the input item type, U is what the callback returns.

// ============================================================
// 9. Naming
// ============================================================
// - T is a convention (Type). Others: U, K (key), V (value), E (element).
// - Descriptive names are fine: <Item>, <Response>.

// ============================================================
// 10. Break it on purpose (note the error message beside each)
// ============================================================
// const bad1 = first([1, 2, 3])?.toUpperCase();                 // error:
// const bad2 = first<string>([1, 2, 3]);                        // error:
// const bad3 = pair<string, number>(1, "a");                    // error:
// const bad4 = mapArray([1, 2, 3], (n) => n.toUpperCase());     // error:
// const bad5 = <T>(x: T) => x.length;                           // error: (next file fixes this with constraints)
