export {};

// ============================================================
// IDEA: typing fetch
// fetch() gives you a Response, and res.json() does NOT know the
// shape of the data. You add the type yourself, in two ways:
//   1. assertion:  (await res.json()) as Todo     (a promise, unchecked)
//   2. validation: check an unknown value first   (a real runtime check)
// Also: fetch does NOT throw on 404 or 500. Check res.ok yourself.
// Needs internet. Expected outputs below come from jsonplaceholder
// and could differ if the site's data changes.
// ============================================================

// ============================================================
// 1. JavaScript first (for comparison)
// ============================================================
// const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
// const todo = await res.json();
// console.log(todo.titel);   // undefined, the typo is not caught

const BASE = "https://jsonplaceholder.typicode.com";

// ============================================================
// 2. The shape of the data
// ============================================================
interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const main = async (): Promise<void> => {
  // ============================================================
  // 3. res.json() does not know the shape
  // ============================================================
  const res = await fetch(`${BASE}/todos/1`);
  const raw = await res.json(); // hover over raw: any
  console.log(raw.title); // delectus aut autem

  // ============================================================
  // 4. fetch does not throw on a 404: check res.ok
  // ============================================================
  const missing = await fetch(`${BASE}/todos/9999`);
  console.log(missing.ok, missing.status); // false 404

  // ============================================================
  // 5. Typed function with an assertion: Promise<Todo>
  // ============================================================
  const getTodo = async (id: number): Promise<Todo> => {
    const r = await fetch(`${BASE}/todos/${id}`);
    if (!r.ok) {
      throw new Error(`HTTP ${r.status}`);
    }
    return (await r.json()) as Todo; // r.json() gives TypeScript no idea what's inside, so you tell it with as Todo.
  };
  const first = await getTodo(1);
  console.log(first.title); // delectus aut autem

  try {
    await getTodo(9999);
  } catch (err) {
    if (err instanceof Error) {
      console.log(err.message); // HTTP 404
    } else {
      console.log("Unkown error:", err);
    }
  }

  // ***Order of events***
  // You call getTodo(1)
  // fetch dials the far-away shop and gives you a ticket
  // First await: you wait for the shop to answer
  // The delivery receipt arrives (r)
  // You check r.ok: did it work?
  // Receipt says OK, so you await r.json() to open the sealed box
  // Second await: you wait while the box opens
  // You get the real Todo and return it
  // first.title reads the label: delectus aut autem

  // ***For 9999***
  // Same call, same waiting
  // The receipt arrives, but r.ok is false (404)
  // The shop throws a burnt note: HTTP 404
  // catch picks it up, you check it's an Error, and you read the message

  // ============================================================
  // 6. Generic helper: fetchJson<T>
  // ============================================================
  const fetchJson = async <T>(url: string): Promise<T> => {
    const r = await fetch(url);
    if (!r.ok) {
      throw new Error(`HTTP ${r.status}`);
    }
    return (await r.json()) as T;
  };
  const todo = await fetchJson<Todo>(`${BASE}/todos/2`);

  console.log(todo.title.toUpperCase()); // QUIS UT NAM FACILIS ET OFFICIA QUI
  console.log(todo.completed ? "done" : "pending"); // pending

  // ============================================================
  // 7. A list: Todo[]
  // ============================================================
  const list = await fetchJson<Todo[]>(`${BASE}/todos?_limit=3`);
  console.log(list.length); // 3
  console.log(list.map((t) => t.id)); // [ 1, 2, 3 ]

  // ============================================================
  // 8. The assertion is a promise, not a check
  // ============================================================
  // /users/1 is NOT a todo, but the type says it is.
  const wrong = await fetchJson<Todo>(`${BASE}/users/1`);
  console.log(wrong.title); // undefined (the type says string, the data disagrees)

  // ============================================================
  // 9. Safer: validate an unknown value with a type guard
  // ============================================================

  const isTodo = (x: unknown): x is Todo =>
    typeof x === "object" &&
    x !== null &&
    "userId" in x &&
    typeof x.userId === "number" &&
    "id" in x &&
    typeof x.id === "number" &&
    "title" in x &&
    typeof x.title === "string" &&
    "completed" in x &&
    typeof x.completed === "boolean";

  console.log(isTodo(todo)); // true
  console.log(isTodo({ id: "x" })); // false

  const fetchTodoChecked = async (url: string): Promise<Todo> => {
    const r = await fetch(url);
    if (!r.ok) {
      throw new Error(`HTTP ${r.status}`);
    }
    const data: unknown = await r.json();
    if (!isTodo(data)) {
      throw new Error("Unexpected response shape");
    }
    return data;
  };

  console.log((await fetchTodoChecked(`${BASE}/todos/1`)).title); // delectus aut autem

  try {
    await fetchTodoChecked(`${BASE}/users/1`);
  } catch (err) {
    if (err instanceof Error) {
      console.log(err.message); // Unexpected response shape
    } else {
      console.log("Unkown error:", err);
    }
  }

  // ***Order of events***
  // You call fetchTodoChecked(url)
  // fetch phones the shop and gives you a ticket
  // First await: wait for the receipt
  // Check r.ok. If bad, throw HTTP ... (the shop itself had a problem)
  // await r.json() opens the sealed box (second await), contents unknown
  // The inspector isTodo(data) checks every label
  // Labels wrong? Throw Unexpected response shape (the shop answered, but sent the wrong pizza)
  // Labels right? TypeScript narrows data to Todo, and you return it

  // ============================================================
  // 10. Break it on purpose (note the error message beside each)
  // ============================================================
  // const bad1 = todo.titel;                                    // error:
  // const bad2 = await getTodo("1");                            // error:
  // const bad3 = list.map((t) => t.title.toFixed(2));           // error:
  // const bad4 = todo.completed.toUpperCase();                  // error:
  // const bad5: Todo = await fetchJson<string>(`${BASE}/x`);    // error:
};

main();
