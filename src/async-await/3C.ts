import { fetchUser } from "../utils/fakeApi.js";

async function getAllUsers() {
  const [user1, user2] = await Promise.all([fetchUser(1), fetchUser(2)]);
  return [user1, user2];
}

getAllUsers().then((users) => console.log(users.map((u) => u.name)));
