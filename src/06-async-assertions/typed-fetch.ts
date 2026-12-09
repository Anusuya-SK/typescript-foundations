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
};

main();
