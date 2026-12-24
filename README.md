# typescript-foundations

Solid TypeScript foundations: write typed code, read compiler errors, and ship a small project.

## Chapters

| Part | Topic                 | What it covers                                                                                     |
| ---- | --------------------- | -------------------------------------------------------------------------------------------------- |
| 1    | Basics                | `tsc` and strict mode, primitive types, arrays, tuples, `any` vs `unknown`                         |
| 2    | Functions and objects | typed parameters, optional and default params, object types, `type` vs `interface`                 |
| 3    | Unions and narrowing  | union and literal types, narrowing, `enum` vs union                                                |
| 4    | Generics              | generic functions and interfaces, constraints with `extends`                                       |
| 5    | Utility types         | `Partial`, `Pick`, `Omit`, `Record`, `keyof`, `typeof`                                             |
| 6    | Async and assertions  | `Promise<T>`, typed `fetch`, type assertions, optional chaining                                    |
| 7    | Mini project          | inventory manager with a `Repository<T>`, typed functions, input validation and JSON file storage. |

## Key points (quick revision)

- **`export {};`**: makes a file a module so its top-level names don't clash with other files.
- **Type parameter names** (`T`, `U`, `A`, `B`, `K`, `V`): just names for type placeholders. By convention `T` is the main type, `U` the next, `K` and `V` key and value. Any name works.
- **JSON.parse() vs response.json()**: JSON.parse means "I hold the box, open it." response.json() means "wait for the box to arrive, then open it."
- **JSON.stringify() vs JSON.parse()**: JSON.stringify(value) turns a JavaScript value into text (a string). JSON.parse(text) turns text back into a JavaScript value.
- **console.dir(value, options)**: Node's way of printing an object, close to console.log.
- **BreakLength**: Never break the line, however long and keep it on one line. "breakLength: Infinity"
- **Nested depth**: console.dir prints only 2 levels deep by default, so deep objects show [Object]. If you need more, add "depth: null"

<details>
<summary>Part 1: Basics</summary>

- **`tsc` vs `tsx`**: `tsc` type-checks, `tsx` only runs the file (it won't catch type errors).
- **Strict mode**: `"strict": true` turns on all the strict checks, including `noImplicitAny` and `strictNullChecks`.
- **Type annotation**: telling TypeScript a value's type, `const age: number = 25;` (pattern: `name: type = value`).
- **Type inference**: TypeScript works the type out itself, so `let count = 0;` is already a `number`.
- **Primitives**: `string`, `number`, `boolean`, `null`, `undefined`, `bigint`, `symbol`. Always lowercase.
- **Arrays**: `number[]` or `Array<number>`, every item must be the same type.
- **Tuples**: fixed length and a fixed type per position, `[string, number]`. React's `useState` returns one.
- **`any` vs `unknown`**: `any` switches type checking off, `unknown` forces you to check the type before using the value. Prefer `unknown`.
- **Narrowing**: checking a type with `typeof`/`in`/`instanceof`. Required for `unknown`, optional (and unsafe to skip) for `any`.
- **Objects**: `any` lets you read any property unchecked (typos and missing fields crash at runtime), `unknown` needs `typeof` + `!== null` + `in` checks first.

</details>

<details>
<summary>Part 2: Functions and Objects</summary>

- **Function types**: `(a: number, b: number): number`, types after each parameter and after `)` for the return.
- **Optional vs default**: `title?: string` may be skipped (value is `string | undefined`), `greeting = "Hello"` falls back to a default. Rule: optional parameters must come after required ones
- **`void`**: the function returns nothing.
- **Object types**: An object type describes the shape of an object: which properties it has and the type of each. Pattern: { property: type; property: type }.
- **`readonly`**: applies only to the property it precedes, blocks reassignment (compile-time only, and shallow for nested objects).
- **Nested call**: the output of one function used as the input of another.
- **`type` vs `interface`**: both name an object shape. `interface` uses `extends` and merges when declared twice, `type` uses `&` and can also name unions like `string | number`.
- **`extends` vs `&` with a conflicting property**: `interface Car extends Vehicle { price: string }` errors at the declaration. `type Car = Vehicle & { price: string }` gives no error, and `price` becomes `never`, so no value can be created. Use `extends` for object shapes to catch this early.

</details>

<details>
<summary>Part 3: Unions and Narrowing</summary>

- **Union**: `string | number` means the value can be either. Narrow it before using type-specific methods.
- **Literal types**: an exact value as a type, `"up" | "down"`. Combine them for a fixed set of options.
- **`const` vs `let` inference**: `const x = "hi"` is the literal `"hi"`, `let x = "hi"` widens to `string`.
- **Narrowing tools**: `typeof` (primitives), `===` (literals, null), `in` (object shapes), `instanceof` (classes), `Array.isArray`, and a shared `kind` property for discriminated unions. Narrowing only lasts inside the block.
- **`instanceof`**: checks whether a value was created by a class (`d instanceof Date`). Narrows in TypeScript, works only with classes (not primitives, `type` or `interface`).
- **`enum` vs union**: an `enum` creates a real runtime object, a union of literals (`"a" | "b"`) is compile-time only and accepts plain strings. Prefer unions.
- **`as const`**: keeps exact literal values (read-only). With `(typeof ARR)[number]` it turns an array into a union type. [number] means "the type of any item at a numeric index".

</details>

<details>
<summary>Part 4: Generics</summary>

- Why it matters: generics power hooks (`useState<T>`) and API code (`Promise<T>`, `ApiResponse<T>`).
- **Generic function**: `<T>` is a type placeholder filled in from the arguments, so one function works for any type and keeps the type (unlike `any`). Example: `const first = <T>(arr: T[]): T | undefined => arr[0];`
- **Type argument**: TypeScript infers `T` from the arguments (`first([10, 20])`), or you set it explicitly (`first<number>([10, 20])`).
- **Callback parameter type**: `fn: (item: T) => U` means `fn` is a function that takes a `T` and returns a `U`. The name `item` is only a label (`x` or `value` work the same), and `T` lets TypeScript infer the callback's argument type.
- **Multiple type parameters**: `<A, B>`, e.g. `mapArray<T, U>` where `T` is the input item type and `U` is what the callback returns.
- **Generic interface/type**: `interface Box<T> { value: T }` is a reusable shape with a type placeholder, used as `Box<number>`. A type argument is required unless there is a default.
- **`ApiResponse<T>`**: a common pattern, `{ data: T; status: number }`, used as `ApiResponse<User>` or `ApiResponse<User[]>`.
- **Default type parameter**: `interface Result<T = string>` lets `Result` mean `Result<string>`.
- **Choosing the type argument**: `makeStack<number>()` only accepts numbers. Use `makeStack<string>()` for strings, or `makeStack<string | number>()` for both, then narrow values you read back.
- **Constraint**: `<T extends { length: number }>` limits what `T` may be. `extends` here means "has at least these properties", not class inheritance.
- **Return `T`, not the constraint**: `<T extends { id: number }>(items: T[]): T` keeps the full type, so extra properties like `name` stay available.
- **`K extends keyof T`**: a key must exist on the object, e.g. `getProp(obj, "name")`

</details>

<details>
<summary>Part 5: Utility Types</summary>

- **Utility types**: built-in generics that transform a type (compile-time only).
- `Partial<T>` makes all properties optional, `Pick<T, K>` keeps some, `Omit<T, K>` removes some.
- **`Record<K, V>`**: an object with keys `K` and values `V`. `Record<Role, boolean>` requires every `Role` key, `Record<string, number>` accepts any keys.
- **`ReturnType<typeof fn>`**: the type a function returns.
- **`Readonly<T>` / `Required<T>`**: all properties read-only / all required.
- **`keyof`**: the keys of a type as a union, `keyof User` is `"id" | "name" | "email"`. `T[K]` is the type of one property.
- **`typeof` (type position)**: the type of an existing variable, `type Config = typeof config`. `keyof typeof obj` gives an object variable's keys
- **Two `typeof`s**: `typeof config` at runtime gives a string like `"object"`, while `type ConfigType = typeof config` (in a type position) gives the variable's type.

</details>

<details>
<summary>Part 6: Async and Assertions</summary>

- **`Promise<T>`**: a value that arrives later, with `T` as the result type. An `async` function always returns `Promise<...>`, and `await` unwraps it to `T`.
- **Forgetting `await`**: you get a `Promise<number>`, not a `number`. TypeScript flags arithmetic on it, plain JavaScript gives `NaN`.
- **`catch` variable is `unknown`**: narrow it with `instanceof Error` before using `err.message`.
- **`Promise.all`**: waits for several promises and returns a tuple of results, `[number, User]`.
- **`fetch` and types**: `res.json()` returns `any`, so you add the type yourself. `fetch` doesn't throw on 404 or 500, so check `res.ok`.
- **Assertion vs validation**: `as Todo` is an unchecked promise to the compiler. Validating an `unknown` value with a type guard (`x is Todo`) is a real runtime check.
- **`fetchJson<T>(url): Promise<T>`**: a generic helper so each call states what it expects, `fetchJson<Todo[]>(url)`.
- **any vs unknown Type**: any means "I won't look, don't bother me." unknown means "I don't know yet, make me look."
- **Type assertion `as`**: tells the compiler to treat a value as a type. It's unchecked, so wrong data still compiles. `as unknown as T` forces it and makes the type lie.
- **Non-null assertion `!`**: `names[1]!` says "this isn't undefined", unchecked, and crashes if you're wrong.
- **Optional chaining `?.`**: stops and gives `undefined` if something is `null` or `undefined`, so `a.address?.city` doesn't crash. It works on properties, `?.[0]` and `?.()`.
- **`??` vs `||`**: `??` falls back only for `null` or `undefined`, `||` also replaces `0`, `""` and `false`.

</details>

<details>
<summary>Part 7: Mini Project</summary>

Inventory Manager: a small program that tracks shop stock (items, quantity, category, price). Logic only, no UI. "Inventory" means the stock a shop holds, and "Manager" means a program that handles it (add, find, update, remove).

- **Types first**: `CATEGORIES` as a `const` array, `Category` derived from it, `Item` with an optional `price`, and `NewItem = Omit<Item, "id">`.
- **Repository<T extends { id: number }>**: generic storage with `add`, `getById`, `update(id, Partial<T>)`, `remove` and `all`. The constraint guarantees every item has an `id`, and `createRepository<Item>()` fills in `T`.
- **Inventory functions**: `lowStock(items, threshold)`, `totalValue(items)` (uses `price ?? 0`) and `groupByCategory(items): Record<Category, Item[]>`, which needs every category as a key.
- **parseCommand(input: unknown): ParseResult**: validates untrusted input with type guards and returns `{ ok: true, command }` or `{ ok: false, error }`. `Command` is a discriminated union on `kind`, so a `switch` on it narrows each case.
- **Saving and loading**: `saveItems` writes JSON, `loadItems` reads it into an `unknown` value and validates it with a type guard (`isItem`) instead of trusting `as Item[]`. A missing file gives `[]`, and a wrong shape throws an error.

</details>

## Project layout

```
typescript-foundations/
├── src/
│   ├── 01-basics/                    types, primitives, tuples, any and unknown
│   ├── 02-functions-objects/
│   │   ├── functions.ts              typed parameters, return types, optional and default
│   │   └── objects.ts                object types, optional and readonly fields
│   │   ├── type-vs-interface.ts      when to use which
│   ├── 03-unions-narrowing/
│   │   ├── enum-vs-union.ts          enums or string unions
│   │   └── narrowing.ts              typeof, instanceof, in, discriminated unions
│   │   ├── unions-literals.ts        union and literal types
│   ├── 04-generics/
│   │   ├── generic-functions.ts      <T> in functions
│   │   ├── generic-interfaces.ts     <T> in interfaces and types
│   │   ├── constraints.ts            T extends ...
│   ├── 05-utility-types/
│   │   ├── utility-types.ts          Partial, Required, Pick, Omit, Record
│   │   ├── keyof-typeof.ts           keyof and typeof
│   ├── 06-async-assertions/
│   │   ├── promises.ts               typing Promise and async functions
│   │   ├── typed-fetch.ts            a typed fetch helper
│   │   ├── assertions-optional-chaining.ts   as, !, ?. and ??
│   └── 07-mini-project/              Inventory Manager
│       ├── types.ts                  Item and command types
│       ├── repository.ts             generic in-memory repository
│       ├── inventory.ts              add, remove, update, list
│       ├── parse-command.ts          turn text into a typed command
│       ├── storage.ts                save and load as JSON
│       └── main.ts                   runs the example
├── package.json
├── tsconfig.json
└── README.md
```

## Run a file

```bash
npx tsx src/<folder>/<file>.ts
npm run check
```

`tsx` runs the file, and `npm run check` type-checks the project.
