export {};

// ============================================================
// IDEA: values that might be missing, or whose type TypeScript
// cannot work out. Four tools, two kinds:
//   PROMISES to the compiler (not checked at runtime):
//     as   (assertion)           JSON.parse(text) as User
//     !    (non-null assertion)  maybe!.length
//   REAL runtime checks (safe):
//     ?.   (optional chaining)   user.address?.city
//     ??   (nullish coalescing)  value ?? "default"
// Prefer the checked ones. Use as and ! only when you know
// something the compiler cannot.
// ============================================================

// ============================================================
// 1. JavaScript first (for comparison)
// ============================================================
// const user = { name: "Anu" };
// user.address.city;        // crashes: Cannot read properties of undefined
// const qty = 0;
// qty || 10;                // 10, but 0 was a valid value

interface User {
  name: string;
  age: number;
  address?: { city: string };
}

// ============================================================
// 2. as: an assertion on JSON.parse (which returns any)
// ============================================================
const text = '{"name":"Anu","age":25}';
const parsed = JSON.parse(text); // hover: any
const user = JSON.parse(text) as User; // hover: User

console.log(parsed.name); // Anu
console.log(user.name); // Anu

// ============================================================
// 3. What "as" cannot do, and what it does not check
// ============================================================
// const bad = "hi" as number;   // error: types do not overlap enough

const wrong = JSON.parse('{"title":"x"}') as User; // compiles, but the data is not a User
console.log(wrong.name); // undefined (the type says string)

// Last resort: go through unknown. The type now lies on purpose.
const forced = "hi" as unknown as number; // an unknown box holds anything ("trust me, it's a number").
console.log(typeof forced); // string (TypeScript thinks number) -- as exists only in TypeScript. It is erased before the program runs but it still a string

// ============================================================
// 4. ! the non-null assertion: "trust me, this is not undefined"
// ============================================================
const names: (string | undefined)[] = ["Anu", undefined];

const first = names[0]!; // type is string, not string | undefined
console.log(first.toUpperCase()); // ANU

try {
  names[1]!.toUpperCase(); // compiles, but names[1] is undefined
} catch (err) {
  if (err instanceof Error) {
    console.log(err.message); // Cannot read properties of undefined (reading 'toUpperCase')
  }
}

// ! does not check anything. If you are wrong, it crashes at runtime.

// ============================================================
// 5. ?. optional chaining: stops and gives undefined if missing
// ============================================================
const a: User = { name: "Anu", age: 25 };
const b: User = { name: "Ravi", age: 30, address: { city: "Chennai" } };

// a.address.city;                      // error:
console.log(a.address?.city); // undefined (no crash)
console.log(b.address?.city); // Chennai

// It works on method calls, array items and function calls too.
const maybeUpper = (s?: string) => s?.toUpperCase();
const firstOf = (list?: string[]) => list?.[0];
const run = (cb?: () => string) => cb?.();

console.log(maybeUpper("hi")); // HI
console.log(maybeUpper()); // undefined
console.log(firstOf(["x", "y"])); // x
console.log(firstOf()); // undefined
console.log(run(() => "ran")); // ran
console.log(run()); // undefined

// ============================================================
// 6. ?? nullish coalescing: a fallback for null or undefined only
// ============================================================
const city = a.address?.city ?? "Unknown";
console.log(city); // Unknown
console.log(b.address?.city ?? "Unknown"); // Chennai

// ============================================================
// 7. ?? vs ||  (|| treats 0, "" and false as missing)
// ============================================================
const withOr = (v: number) => v || 10;
const withNullish = (v: number | undefined) => v ?? 10;

console.log(withOr(0)); // 10 (the 0 is lost)
console.log(withNullish(0)); // 0 (the 0 is kept)
console.log(withNullish(undefined)); // 10

const labelOr = (s: string) => s || "none";
const labelNullish = (s: string | undefined) => s ?? "none";

console.log(labelOr("")); // none
console.log(labelNullish("")); // (empty line, "" is kept)

// ============================================================
// 8. Which one to use
// ============================================================
// - Value might be missing:     ?.  and  ??     (safe, checked)
// - Value could be wrong shape:  validate it (type guard, Part 6 typed fetch)
// - You know better than TS:     as or !        (unchecked, use rarely)

// ============================================================
// 9. Break it on purpose (note the error message beside each)
// ============================================================
// const bad1 = "hi" as number;                       // error:
// const bad2 = a.address.city;                       // error:
// const bad3 = names[1].toUpperCase();               // error:
// const bad4: string = a.address?.city;              // error:
// const bad5 = a.name?.toFixed(2);                   // error:
