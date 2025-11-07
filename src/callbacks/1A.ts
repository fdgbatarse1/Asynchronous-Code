export type User = { id: number; name: string };

export function getUserWithCallback(
  id: number,
  callback: (error: Error | null, user?: User) => void
) {
  setTimeout(() => {
    if (id === 1) {
      const user: User = { id: 1, name: "Alice" };
      callback(null, user);
    } else {
      callback(new Error("User not found"));
    }
  }, 100);
}

getUserWithCallback(1, (err, user) => {
  if (err) console.error("Error:", err.message);
  else console.log("Got user:", user);
});
