# typescript-foundations

Building solid TypeScript foundations: write typed code, read compiler errors, and ship a small project.

## Covered so far

- Project setup with TypeScript, `tsx` and `@types/node`
- `tsconfig.json` with strict mode
- `.gitignore` and GitHub repo setup
- Basics: `tsc` and strict mode, primitive types, arrays, tuples, `any` vs `unknown`
- Functions and Objects: typed parameters, optional and default params, object types, `type` vs `interface`
- Unions and Narrowing: union and literal types, narrowing, enum vs union

## Currently learning

- Generics: generic functions, generic interfaces, constraints

## Key points (quick revision)

- **`export {};`**: makes a file a module so its top-level names don't clash with other files.

### Part 1: Basics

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

### Part 2: Functions and Objects

- **Function types**: `(a: number, b: number): number`, types after each parameter and after `)` for the return.
- **Optional vs default**: `title?: string` may be skipped (value is `string | undefined`), `greeting = "Hello"` falls back to a default. Rule: optional parameters must come after required ones
- **`void`**: the function returns nothing.
- **Object types**: An object type describes the shape of an object: which properties it has and the type of each. Pattern: { property: type; property: type }.
- **`readonly`**: applies only to the property it precedes, blocks reassignment (compile-time only, and shallow for nested objects).
- **Nested call**: the output of one function used as the input of another.
- **`type` vs `interface`**: both name an object shape. `interface` uses `extends` and merges when declared twice, `type` uses `&` and can also name unions like `string | number`.
- **`extends` vs `&` with a conflicting property**: `interface Car extends Vehicle { price: string }` errors at the declaration. `type Car = Vehicle & { price: string }` gives no error, and `price` becomes `never`, so no value can be created. Use `extends` for object shapes to catch this early.

### Part 3: Unions and Narrowing

- **Union**: `string | number` means the value can be either. Narrow it before using type-specific methods.
- **Literal types**: an exact value as a type, `"up" | "down"`. Combine them for a fixed set of options.
- **`const` vs `let` inference**: `const x = "hi"` is the literal `"hi"`, `let x = "hi"` widens to `string`.
- **Narrowing tools**: `typeof` (primitives), `===` (literals, null), `in` (object shapes), `instanceof` (classes), `Array.isArray`, and a shared `kind` property for discriminated unions. Narrowing only lasts inside the block.
- **`instanceof`**: checks whether a value was created by a class (`d instanceof Date`). Narrows in TypeScript, works only with classes (not primitives, `type` or `interface`).
- **`enum` vs union**: an `enum` creates a real runtime object, a union of literals (`"a" | "b"`) is compile-time only and accepts plain strings. Prefer unions.
- **`as const`**: keeps exact literal values (read-only). With `(typeof ARR)[number]` it turns an array into a union type. [number] means "the type of any item at a numeric index".

## Run a file

```bash
npx tsx src/<folder>/<file>.ts
npm run check
```

`tsx` runs the file, and `npm run check` type-checks the project.
