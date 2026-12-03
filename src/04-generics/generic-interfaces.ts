export {};

// ============================================================
// IDEA: generic interfaces and types
// A shape with a TYPE PLACEHOLDER. You fill it in when you use it:
//   interface Box<T> { value: T }
//   const b: Box<number> = { value: 42 };
// ============================================================

// ============================================================
// 1. JavaScript first (a wrapper object, nothing checked)
// ============================================================
// const box = { value: 42 };
// box.value.toUpperCase();   // crashes at runtime: not a function

// ============================================================
// 2. The repetition problem (without generics)
// ============================================================
// // interface NumberBox { value: number }
// interface StringBox { value: string }
// interface BooleanBox { value: boolean }   // ...one per type

// ============================================================
// 3. Generic interface: Box<T>
// ============================================================
interface Box<T> {
  value: T;
}
const numBox: Box<number> = { value: 42 };
const strBox: Box<string> = { value: "hi" };

console.log(numBox.value); // 42
console.log(strBox.value.toUpperCase()); // HI

// ============================================================
// 4. Generic type alias, with two placeholders
// ============================================================
interface Pair<A, B> {
  first: A;
  second: B;
}
const p: Pair<string, number> = { first: "age", second: 25 };
console.log(p); // { first: 'age', second: 25 }

// ============================================================
// 5. Real-world: an API response wrapper
// ============================================================
interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

interface User {
  id: number;
  name: string;
}

const userRes: ApiResponse<User> = {
  data: { id: 1, name: "Anu" },
  status: 200,
};
const listRes: ApiResponse<User[]> = {
  data: [
    { id: 1, name: "Anu" },
    { id: 2, name: "Ravi" },
  ],
  status: 200,
};

console.log(userRes.data.name); // Anu
console.log(listRes.data.length); // 2

// ============================================================
// 6. A generic function that returns a generic interface
// ============================================================
interface Arg<T> {
  value: T;
}
const wrap = <T>(value: T): Arg<T> => ({ value });

console.log(wrap(5)); // { value: 5 }
console.log(wrap("a")); // { value: 'a' }

// ============================================================
// 7. Default type parameter
// ============================================================
interface Result<T = string> {
  value: T;
}
const r1: Result = { value: "ok" }; // T defaults to string
const r2: Result<number> = { value: 1 }; // T set to number

console.log(r1.value); // ok
console.log(r2.value); // 1

// ============================================================
// 8. Generic interface with methods: Stack<T>
// ============================================================
interface Stack<T> {
  items: T[];
  push(item: T): void;
  pop(): T | undefined;
}

const makeStack = <T>(): Stack<T> => {
  const items: T[] = [];
  return {
    items,
    push(item) {
      items.push(item);
    },
    pop() {
      return items.pop();
    },
  };
};

const stack = makeStack<number>();
stack.push(1);
stack.push(2);
console.log(stack.pop()); // 2
console.log(stack.items); // [ 1 ]

// ============================================================
// 9. Where you will see this later
// ============================================================
// - Array<T> and Promise<T>        (Part 6: Promise<Todo>)
// - useState<T> and props in React
// - Record<K, V>, Partial<T>       (Part 5: utility types)

// ============================================================
// 10. Break it on purpose (note the error message beside each)
// ============================================================
// const bad1: Box<number> = { value: "42" };                          // error:
// const bad2: Box = { value: 1 };                                     // error:
// const bad3: ApiResponse<User> = { data: { id: 1 }, status: 200 };   // error:
// const bad4 = makeStack<number>().push("a");                         // error:
// const bad5: Pair<string> = { first: "a", second: 1 };               // error:
