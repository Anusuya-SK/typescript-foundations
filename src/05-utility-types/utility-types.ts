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

// ============================================================
// 3. Partial<T>: all properties optional (good for updates)
// ============================================================
const updateUser = (u: User, change: Partial<User>): User => ({
  ...u,
  ...change,
});
console.log(updateUser(user, { name: "Anu K" })); // { id: 1, name: 'Anu K', email: 'anu@mail.com' }
console.log(updateUser(user, {})); // { id: 1, name: 'Anu', email: 'anu@mail.com' }

// ============================================================
// 4. Pick<T, K>: keep only some properties
// ============================================================
type UserPreview = Pick<User, "id" | "name">;

const toPreview = (u: User): UserPreview => ({ id: u.id, name: u.name });

console.log(toPreview(user)); // { id: 1, name: 'Anu' }

// ============================================================
// 5. Omit<T, K>: remove some properties
// ============================================================
type PublicUser = Omit<User, "email">;
type NewUser = Omit<User, "id">;

const toPublic = (u: User): PublicUser => {
  //const declares the new variables that destructuring creates. Here it creates two at once, email and rest, and const says neither will be reassigned.
  const { email, ...rest } = u;
  return rest;
};

const newUser: NewUser = { name: "Ravi", email: "ravi@mail.com" };

console.log(toPublic(user)); // { id: 1, name: 'Anu' }
console.log(newUser); // { name: 'Ravi', email: 'ravi@mail.com' }

// ============================================================
// 6. Record<K, V>: object with keys K and values V
// ============================================================

type Stock = Record<string, number>; // any Key - string, Value - number
const stock: Stock = { pens: 10, books: 3 };

type Role = "admin" | "user" | "guest";
const permissions: Record<Role, boolean> = {
  admin: true,
  user: true,
  guest: false,
}; // every Role key is required

console.log(stock.pens); // 10
console.log(permissions.guest); // false

// ============================================================
// 7. ReturnType<typeof fn>: the type a function returns
// ============================================================
const makeUser = (name: string) => ({ id: 1, name, active: true });

type MadeUser = ReturnType<typeof makeUser>; // { id: number; name: string; active: boolean }

const made: MadeUser = makeUser("Ravi");
console.log(made); // { id: 1, name: 'Ravi', active: true }
// Hover over MadeUser to see the type.

// ============================================================
// 8. Readonly<T> and Required<T> (bonus)
// ============================================================
const frozen: Readonly<User> = { id: 1, name: "Anu", email: "anu@mail.com" };
// frozen.name = "x";   // error:

type Settings = { theme?: string; size?: number };
const full: Required<Settings> = { theme: "dark", size: 14 }; // optional becomes required
console.log(full); // { theme: 'dark', size: 14 }

// ============================================================
// 9. Combining utility types
// ============================================================
type Editable = Partial<Pick<User, "name" | "email">>;

const editable: Editable = { email: "new@mail.com" };
console.log(editable); // { email: 'new@mail.com' }

// ============================================================
// 10. Break it on purpose (note the error message beside each)
// ============================================================
// const bad1 = updateUser(user, { nmae: "x" });                        // error:
// const bad2 = updateUser(user, { id: "1" });                          // error:
// const bad3: UserPreview = { id: 1, name: "A", email: "x" };          // error:
// const bad4: PublicUser = { id: 1, name: "A", email: "x" };           // error:
// const bad5: Record<Role, boolean> = { admin: true, user: true };     // error:
// const bad6: Required<Settings> = { theme: "dark" };                  // error:
