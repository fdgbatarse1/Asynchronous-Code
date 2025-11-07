import { fetchUser } from "../utils/fakeApi.js";

export function getUsersInParallelCallback(
  userIdA: number,
  userIdB: number,
  callback: (error: Error | null, result?: { users: any[] }) => void
) {
  let userA: any | null = null;
  let userB: any | null = null;
  let settled = false;

  const tryComplete = () => {
    if (userA && userB && !settled) {
      settled = true;
      callback(null, { users: [userA, userB] });
    }
  };

  fetchUser(userIdA)
    .then((u) => {
      userA = u;
      tryComplete();
    })
    .catch((err) => {
      if (!settled) {
        settled = true;
        callback(err);
      }
    });

  fetchUser(userIdB)
    .then((u) => {
      userB = u;
      tryComplete();
    })
    .catch((err) => {
      if (!settled) {
        settled = true;
        callback(err);
      }
    });
}

getUsersInParallelCallback(1, 2, (err, result) => {
  if (err) return console.error("Error:", err.message);
  const names = result?.users.map((u) => u.name);
  console.log("Users:", names);
});
