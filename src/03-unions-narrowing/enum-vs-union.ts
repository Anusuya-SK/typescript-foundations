export {};

// ============================================================
// IDEA: a fixed set of options, two ways
// enum:  a named group of constants. It creates a real object
//        in the compiled JavaScript.
// union: a literal union like "pending" | "done". It exists only
//        for the compiler and leaves no code behind.
// ============================================================

// ============================================================
// 1. JavaScript first (a plain object of constants)
// ============================================================
// const Status = { Pending: "pending", Done: "done", Failed: "failed" };
// console.log(Status.Done);   // done
// JavaScript does not check that a value is one of these options.

// ============================================================
// 2. Numeric enum
// ============================================================
enum Direction {
  Up, // 0
  Down, // 1
  Left, // 2
  Right, // 3
}
console.log(Direction.Up); // 0
console.log(Direction.Right); // 3
console.log(Direction[1]); // Down (reverse mapping, numeric enums only)

enum Code {
  Ok = 200,
  NotFound = 404,
}
console.log(Code.NotFound); // 404

// ============================================================
// 3. String enum
// ============================================================
enum Status {
  Pending = "pending",
  Done = "done",
  Failed = "failed",
}
const s: Status = Status.Done;
console.log(s); // done
// const bad: Status = "done";   // error: a plain string is not accepted

// ============================================================
// 4. Union of literals (the alternative)
// ============================================================
type StatusUnion = "pending" | "done" | "failed";

const u: StatusUnion = "done"; // a plain string is fine
console.log(u); // done

// ============================================================
// 5. Using both in a function
// ============================================================
const describeEnum = (st: Status): string => `Status is ${st}`;
const describeUnion = (st: StatusUnion): string => `Status is ${st}`;

console.log(describeEnum(Status.Failed)); // Status is failed
console.log(describeUnion("failed")); // Status is failed
// describeEnum("failed");   // error: must use Status.Failed

// Not an error (one direction only): an enum member can go into a union
// parameter, but a plain string cannot go into an enum parameter.
describeUnion(Status.Done);

// ============================================================
// 6. What exists at runtime
// ============================================================
console.log(Status); // { Pending: 'pending', Done: 'done', Failed: 'failed' }
// StatusUnion is only a type, so there is nothing to print.

// ============================================================
// 7. Need the list of options? Union from an array (as const)
// ============================================================
const STATUSES = ["pending", "done", "failed"] as const;
type StatusFromArray = (typeof STATUSES)[number]; // "pending" | "done" | "failed"

const first: StatusFromArray = "pending";

console.log(STATUSES); // [ 'pending', 'done', 'failed' ]
console.log(first); // pending

// ============================================================
// 8. Which to use?
// ============================================================
// - Prefer a union of literals: simpler, no runtime code, accepts
//   plain strings that come from an API or JSON.
// - Use an enum when you need a real runtime object, or your team
//   or codebase already uses enums.
// - React and modern TypeScript code mostly use unions.

// ============================================================
// 9. Break it on purpose (note the error message beside each)
// ============================================================
// const bad1: Status = "done";                // error:
// const bad2: StatusUnion = "finished";       // error:
// const bad3: Direction = 10;                 // error:
// describeEnum("done");                       // error:
