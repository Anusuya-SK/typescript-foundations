export {};

// ============================================================
// IDEA: keyof and typeof (in a type position)
//   keyof User       -> the KEYS of a type, as a union: "id" | "name" | "email"
//   typeof someValue -> the TYPE of an existing variable
//   keyof typeof obj -> the keys of an object variable
// Both only exist for the compiler. Nothing is added at runtime.
// ============================================================

// ============================================================
// 1. JavaScript first (any string is accepted as a key)
// ============================================================
// const user = { id: 1, name: "Anu", email: "anu@mail.com" };
// const getProp = (obj, key) => obj[key];
// getProp(user, "name");   // "Anu"
// getProp(user, "age");    // undefined, a typo gives no warning

// ============================================================
// 2. keyof: the keys of a type
// ============================================================
interface User {
  id: number;
  name: string;
  email: string;
}

type UserKey = keyof User; // "id" | "name" | "email"

const k: UserKey = "name";
console.log(k); // name

// ============================================================
// 3. keyof in a generic function: K extends keyof T
// ============================================================
const user: User = { id: 1, name: "Anu", email: "anu@mail.com" };

const getProp = <T, K extends keyof T>(obj: T, key: K): T[K] => obj[key];

console.log(getProp(user, "name")); // Anu
console.log(getProp(user, "id")); // 1
// Hover: getProp(user, "name") is string, getProp(user, "id") is number.

// ============================================================
// 4. Indexed access type: T[K] is the type of one property
// ============================================================
type NameType = User["name"]; // string
type IdOrName = User["id" | "name"]; // string | number
type AnyValue = User[keyof User]; // string | number

const n: NameType = "Ravi";
const v: IdOrName = 7;
const a: AnyValue = "x";
console.log(n, v, a); // Ravi 7 x

// ============================================================
// 5. typeof (type position): the type of a variable
// ============================================================
const config = { host: "localhost", port: 3000, debug: true };
type Config = typeof config; // { host: string; port: number; debug: boolean }

const other: Config = { host: "example.com", port: 8080, debug: false };

console.log(other); // { host: 'example.com', port: 8080, debug: false }

// ============================================================
// 6. keyof typeof: the keys of an object variable
// ============================================================
type ConfigKey = keyof typeof config; // "host" | "port" | "debug"
const printKey = (key: ConfigKey): string => `${key} = ${config[key]}`;

console.log(printKey("port")); // port = 3000
console.log(printKey("host")); // host = localhost

// ============================================================
// 7. Union from an object (as const), an alternative to enum
// ============================================================
const Status = { Pending: "pending", Done: "done" } as const;

// type Lookup = (typeof Status)["Done"];   // "done"
//              ^^^^^^^^^^^^^   ^^^^^^
//             where to look   which key
type StatusValue = (typeof Status)[keyof typeof Status]; // "pending" | "done"

const sv: StatusValue = "done";
console.log(sv); // done
console.log(Status.Done); // done

// ============================================================
// 8. Looping over keys safely
// ============================================================
// Object.keys returns string[], so tell TypeScript the keys are keyof User.
const keys = Object.keys(user) as (keyof User)[]; // array of keys: ("id" | "name" | "email")[]

keys.forEach((key) => console.log(`${key}: ${user[key]}`));
// id: 1
// name: Anu
// email: anu@mail.com

// ============================================================
// 9. Two different typeofs
// ============================================================
// Runtime typeof: a normal JavaScript operator that gives a string.
console.log(typeof config); // object
console.log(typeof config.port === "number"); // true

// Type typeof: only in a type position, gives a type.
type ConfigType = typeof config; // { host: string; port: number; debug: boolean }

// ============================================================
// 10. Break it on purpose (note the error message beside each)
// ============================================================
// const bad1: UserKey = "age";                      // error:
// const bad2 = getProp(user, "age");                // error:
// type Bad3 = keyof config;                         // error: (needs typeof)
// const bad4: ConfigKey = "name";                   // error:
// const bad5: StatusValue = "finished";             // error:
