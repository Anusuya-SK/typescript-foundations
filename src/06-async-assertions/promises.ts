import { resolve } from "node:dns";

export {};

// ============================================================
// IDEA: Promise<T>
// A Promise is a value that arrives LATER. Promise<T> says what
// type the result will have when it arrives.
//   async functions always return Promise<...>
//   await unwraps Promise<T> into T
// Everything below runs inside main() because the awaits need an
// async function.
// ============================================================

// ============================================================
// 1. JavaScript first (for comparison)
// ============================================================
// const getNumber = async () => 42;
// getNumber().then((n) => console.log(n));   // 42
// const n = getNumber() * 2;                 // NaN, you forgot await (no warning)

const main = async (): Promise<void> => {
  // ============================================================
  // 2. A delay helper: Promise<void>
  // ============================================================
  const delay = (ms: number): Promise<void> =>
    // he asked within how much time I need
    new Promise((resolve) => setTimeout(resolve, ms)); // Shop member promised me to ring the bell after 10 ms

  await delay(10); // I'm waiting for Pizza at Pizza shop 10ms

  console.log("waited"); // After 10ms -- nothing is handed to you. The bell only tells you "the waiting time is over." That's what Promise<void> means: no pizza, just the bell.

  // ***Order of events***
  // ms: number is the shop asking "how long do you need?" ✅
  // new Promise(...) is the shop promising to tell you when it's ready ✅
  // resolve is the bell ✅
  // await delay(...) is you standing at the shop waiting ✅
  // console.log("waited") happens only after the bell rings ✅

  // ============================================================
  // 3. async function: the return type is Promise<T>
  // ============================================================
  const getNumber = async (): Promise<number> => 42; // You got a ticket

  const pending = getNumber(); // Promise<number>, not number
  console.log(pending); // Promise { 42 } --- You're looking at the ticket, not the pizza.

  const n = await getNumber(); // await unwraps it: number -- I'll stand here, give you my ticket, and wait until you hand me the actual pizza."
  console.log(n); // 42
  // async means "you get a ticket", and await means "swap the ticket for the pizza."

  // ============================================================
  // 4. then() style (same thing without await)
  // ============================================================
  await getNumber().then((n) => console.log(n * 2)); // 84

  // ============================================================
  // 5. Promise<T> with an object
  // ============================================================
  interface User {
    id: number;
    name: string;
  }
  const getUser = async (id: number): Promise<User> => {
    await delay(10);
    return { id, name: "Anu" };
  };

  const user = await getUser(1);
  console.log(user.name); // Anu

  // ***Order of events***
  // You ask for customer 1.
  // The shop gives you a ticket (Promise<User>).
  // The shop cooks for a moment (delay).
  // The bell rings and the box is packed.
  // You swap the ticket for the box (await).
  // You read the name tag: Anu.

  // Promise<User> is the ticket, User is the box, and await is the swap.
};

main();
