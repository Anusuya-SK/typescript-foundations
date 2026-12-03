export {};

// ============================================================
// IDEA: constraints
// A plain <T> can be anything. A CONSTRAINT limits what T may be,
// using extends:
//   <T extends { length: number }>
// "T can be any type, as long as it has at least a numeric length."
// Here extends does NOT mean class inheritance. It means "must be
// assignable to", so T may have extra properties too.
// ============================================================

// ============================================================
// 1. JavaScript first (nothing stops a bad value)
// ============================================================
// const getLength = (x) => x.length;
// getLength("abc");   // 3
// getLength(42);      // error: number has no length

// ============================================================
// 2. The problem: a bare T could be anything
// ============================================================
// const bad0 = <T>(x: T) => x.length;   // Property 'length' does not exist on type 'T'.

// ============================================================
// 3. The fix: T extends { length: number }
// ============================================================
const getLength = <T extends { length: number }>(x: T): number => x.length;
console.log(getLength("abc")); // 3
console.log(getLength([1, 2])); // 2
console.log(getLength({ length: 10 })); // 10
