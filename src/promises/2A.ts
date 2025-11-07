type User = { id: number; name: string };

export function getUserPromise(id: number): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 1) {
        resolve({ id: 1, name: "Alice" });
      } else {
        reject(new Error("User not found"));
      }
    }, 100);
  });
}

getUserPromise(1)
  .then((user) => console.log("Got user:", user))
  .catch((err) => console.error("Error:", err.message));
