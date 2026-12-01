export {};

// ============================================================
// IDEA: union and literal types
// Union:   A | B  -> the value can be A or B ("or")
// Literal: an exact value as a type, e.g. "up" or 404
// Together they describe "one of these exact options".
// ============================================================

// ============================================================
// 1. JavaScript first (for comparison)
// ============================================================
// const format = (id) => id.toUpperCase();
// format("abc");   // "ABC"
// format(101);     // crashes at runtime: id.toUpperCase is not a function

// ============================================================
// 2. Union type on a variable
// ============================================================
let id: string | number = 101;
id = "A-101"; // ok
// id = true; // error:

// ============================================================
// 3. Union in a function: narrow before using
// ============================================================
const format = (value: string | number): string | number => {
  if (typeof value === "string") {
    return value.toUpperCase(); // value is string here
  }
  return value.toFixed(2); // value is number here and toFixed() returns a string too, not a number
  // return value * 2;     // number
};
console.log(format("abc")); // ABC
console.log(format(101)); // 101.00 => (101).toFixed(2) gives the string "101.00", not the number 101. That's why format(101) prints 101.00.

// ============================================================
// 4. Without narrowing: only shared members are allowed
// ============================================================
const show = (value: string | number): string => value.toString(); // ok, both have toString
// const bad = (value: string | number) => value.toUpperCase(); // error:

// ============================================================
// 5. Unions with arrays
// ============================================================
const mixed: (string | number)[] = [1, "two", "3"]; // each item is a string or a number
const either: string[] | number[] = ["a", "b"]; // the whole array is strings OR numbers
console.log(mixed, either, show(5));

// ============================================================
// 6. Literal types
// ============================================================
let direction: "up" | "down" = "up";
direction = "down"; // ok
// direction = "right"; // Type '"right"' is not assignable to type '"up" | "down"'

const greeting = "hi"; // const: type is the literal "hi"
let greeting2 = "hi"; // let: type is widened to string
console.log(direction, greeting, greeting2);

// ============================================================
// 7. Union of literals with a type alias
// ============================================================
type Status = "pending" | "done" | "failed";
const setStatus = (s: Status): String => `Status ${s}`;
console.log(setStatus("done"));
// setStatus("finished"); // error:

// ============================================================
// 8. Union with null (a value that may be missing)
// ============================================================
const findName = (userId: number): string | null =>
  userId === 1 ? "Anu" : null;

const result = findName(2);
// result.toUpperCase(); // error:

if (result !== null) {
  console.log(result.toUpperCase()); // narrowed to string
} else {
  console.log("not found");
}

// ============================================================
// 9. Break it on purpose (note the error message beside each)
// ============================================================
// let a: string | number = true;                    // error:
// const b = (v: string | number) => v.toFixed(2);   // error:
// let c: "up" | "down" = "left";                    // error:
// const d: Status = "finished";                     // error:
// findName(2).toUpperCase();                        // error:
