/**
 * Day 8 — TypeScript exercises. Replace each `unknown` so the checks at the bottom compile.
 * Don't use the built-in helpers (Partial, Pick, Omit...) in your answers.
 *
 * Check with:  npm run typecheck:exercises   (no output = all correct)
 */

// 1. Every property optional.
export type MyPartial<T> = unknown;

// 2. Every property readonly.
export type MyReadonly<T> = unknown;

// 3. Keep only keys K.
export type MyPick<T, K extends keyof T> = unknown;

// 4. Remove keys K. Interview question: "how is Omit implemented?"
export type MyOmit<T, K extends PropertyKey> = unknown;

// 5. Object type with keys K and values V.
export type MyRecord<K extends PropertyKey, V> = unknown;

// 6. The return type of a function type (hint: conditional type + infer).
export type MyReturnType<F> = unknown;

// 7. Readonly all the way down (objects and arrays inside objects).
export type DeepReadonly<T> = unknown;

// 8. Props for an edit form's submit handler: everything in User except id and createdAt,
//    using YOUR MyOmit.
export interface User { id: number; name: string; email: string; createdAt: Date }
export type EditUserForm = unknown;

// ---------------------------------------------------------------- checks (don't edit)
type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2 ? true : false;
type Expect<T extends true> = T;

interface Todo { id: number; title: string; done?: boolean; meta: { tags: string[] } }

export type Checks = [
  Expect<Equal<MyPartial<Todo>, { id?: number; title?: string; done?: boolean; meta?: { tags: string[] } }>>,
  Expect<Equal<MyReadonly<Todo>, { readonly id: number; readonly title: string; readonly done?: boolean; readonly meta: { tags: string[] } }>>,
  Expect<Equal<MyPick<Todo, "id" | "title">, { id: number; title: string }>>,
  Expect<Equal<MyOmit<Todo, "meta" | "done">, { id: number; title: string }>>,
  Expect<Equal<MyRecord<"a" | "b", number>, { a: number; b: number }>>,
  Expect<Equal<MyReturnType<() => Promise<string>>, Promise<string>>>,
  Expect<Equal<MyReturnType<(x: number) => x is 1>, boolean>>,
  Expect<Equal<DeepReadonly<Todo>, { readonly id: number; readonly title: string; readonly done?: boolean; readonly meta: { readonly tags: readonly string[] } }>>,
  Expect<Equal<EditUserForm, { name: string; email: string }>>,
];
