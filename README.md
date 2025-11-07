## 🧩 Common Setup (for all exercises)

Each exercise set can share a small mock “data fetching” module to simulate API delays.

**`src/utils/fakeApi.ts`**

```ts
export type User = { id: number; name: string };
export type Post = { id: number; userId: number; title: string };

const users: User[] = [
  { id: 1, name: "Ada Lovelace" },
  { id: 2, name: "Grace Hopper" },
];

const posts: Post[] = [
  { id: 1, userId: 1, title: "The Analytical Engine" },
  { id: 2, userId: 2, title: "COBOL and You" },
];

export function fetchUser(id: number, delay = 500): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find((u) => u.id === id);
      user ? resolve(user) : reject(new Error("User not found"));
    }, delay);
  });
}

export function fetchPostsByUser(userId: number, delay = 600): Promise<Post[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(posts.filter((p) => p.userId === userId));
    }, delay);
  });
}
```

---

# 🧭 Part 1: Callbacks

## **Exercise 1A – Basic Callbacks**

**Goal:** Simulate fetching a user with a callback pattern.

**Description:**
Write a function `getUserWithCallback` that takes a user ID and a callback `(err, user)` and uses `setTimeout` to simulate asynchronous work.

**Starter:**

```ts
type User = { id: number; name: string };

function getUserWithCallback(
  id: number,
  callback: (error: Error | null, user?: User) => void
) {
  // TODO: simulate async work (e.g., setTimeout)
  // Return user if id === 1 else return error
}

getUserWithCallback(1, (err, user) => {
  if (err) console.error("Error:", err.message);
  else console.log("Got user:", user);
});
```

---

## **Exercise 1B – Callback Hell**

**Goal:** Fetch a user and then their posts using nested callbacks.

Use the same logic that later will be rewritten with Promises and async/await.

**Starter:**

```ts
import { fetchUser, fetchPostsByUser } from "./utils/fakeApi.js";

function getUserAndPostsCallback(
  userId: number,
  callback: (error: Error | null, result?: { user: any; posts: any[] }) => void
) {
  // TODO: fetch user, then fetch posts by that user
}

getUserAndPostsCallback(1, (err, result) => {
  if (err) return console.error("Error:", err.message);
  console.log("User:", result?.user.name);
  console.log(
    "Posts:",
    result?.posts.map((p) => p.title)
  );
});
```

---

## **Exercise 1C – Parallel Callbacks**

**Goal:** Show difficulty in managing parallel operations with callbacks.
Fetch _two_ users at the same time and log both names.

**Hint:** You’ll need to manually track completion of both.

---

# ⚙️ Part 2: Promises

## **Exercise 2A – Converting from Callbacks**

**Goal:** Rewrite `getUserWithCallback` as `getUserPromise` returning a Promise.

**Starter:**

```ts
type User = { id: number; name: string };

function getUserPromise(id: number): Promise<User> {
  // TODO: Return a Promise that resolves or rejects after a timeout
}

getUserPromise(1)
  .then((user) => console.log("Got user:", user))
  .catch((err) => console.error("Error:", err.message));
```

---

## **Exercise 2B – Promise Chaining (same as callback hell example)**

**Goal:** Fetch a user, then their posts, using promise chaining.

**Starter:**

```ts
import { fetchUser, fetchPostsByUser } from "./utils/fakeApi.js";

fetchUser(1)
  // TODO: chain to fetchPostsByUser
  .then(user => /* fetch posts */)
  .then(result => console.log(result))
  .catch(error => console.error(error.message));
```

---

## **Exercise 2C – Promise.all and Race**

**Goal:** Fetch multiple users in parallel and handle fastest/slowest results.

**Starter:**

```ts
import { fetchUser } from "./utils/fakeApi.js";

const userIds = [1, 2];

Promise.all(userIds.map(fetchUser))
  .then((users) =>
    console.log(
      "All users:",
      users.map((u) => u.name)
    )
  )
  .catch(console.error);

// BONUS: Try Promise.race to see which user resolves first
```

---

# 🚀 Part 3: Async/Await

## **Exercise 3A – Async/Await Refactor**

**Goal:** Refactor the promise chain (`fetchUser` → `fetchPostsByUser`) using async/await.

**Starter:**

```ts
import { fetchUser, fetchPostsByUser } from "./utils/fakeApi.js";

async function getUserAndPosts(userId: number) {
  // TODO: use await to fetch user then posts
  // Return an object { user, posts }
}

(async () => {
  try {
    const result = await getUserAndPosts(1);
    console.log("User:", result.user.name);
    console.log(
      "Posts:",
      result.posts.map((p) => p.title)
    );
  } catch (err) {
    console.error("Error:", (err as Error).message);
  }
})();
```

---

## **Exercise 3B – Error Handling with Async/Await**

**Goal:** Handle both rejected fetches and continue execution gracefully.

**Starter:**

```ts
async function safeFetch<T>(
  promise: Promise<T>
): Promise<[T | null, Error | null]> {
  // TODO: Return tuple [data, error]
}

(async () => {
  const [user, userError] = await safeFetch(fetchUser(99)); // Non-existent user
  if (userError) console.error("Handled Error:", userError.message);
})();
```

---

## **Exercise 3C – Parallel Async/Await**

**Goal:** Use `Promise.all` with async/await to fetch multiple users concurrently.

**Starter:**

```ts
import { fetchUser } from "./utils/fakeApi.js";

async function getAllUsers() {
  // TODO: fetch users in parallel with Promise.all
}

getAllUsers().then((users) => console.log(users.map((u) => u.name)));
```
