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
