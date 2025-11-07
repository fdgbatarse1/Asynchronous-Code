import { fetchUser } from "../utils/fakeApi.js";

const userIds = [1, 2];

Promise.all(userIds.map(fetchUser))
  .then((users) =>
    console.log(
      "All users:",
      users.map((u) => u.name)
    )
  )
  .catch(console.error);

Promise.race(userIds.map(fetchUser))
  .then((fastestUser) => console.log("Fastest user:", fastestUser.name))
  .catch(console.error);
