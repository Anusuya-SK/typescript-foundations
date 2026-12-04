export {};

// ============================================================
// IDEA: utility types
// Built-in generics that TRANSFORM an existing type into a new one,
// so you don't rewrite the shape by hand.
//   Partial<User>            every property optional
//   Pick<User, "id"|"name">  keep only these
//   Omit<User, "email">      everything except this
//   Record<K, V>             an object with keys K and values V
//   ReturnType<typeof fn>    the type a function returns
// They exist only for the compiler. Nothing is added at runtime.
// ============================================================

// ============================================================
// 1. JavaScript first (updating with partial changes, unchecked)
// ============================================================
// const updateUser = (user, changes) => ({ ...user, ...changes });
// updateUser(user, { nmae: "x" });   // typo accepted, adds a stray property

// ============================================================
// 2. The base type used in this file
// ============================================================
interface User {
  id: number;
  name: string;
  email: string;
}

const user: User = { id: 1, name: "Anu", email: "anu@mail.com" };
