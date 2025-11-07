import { fetchUser, fetchPostsByUser } from "../utils/fakeApi.js";

fetchUser(1)
  .then((user) => fetchPostsByUser(user.id).then((posts) => ({ user, posts })))
  .then((result) => console.log(result))
  .catch((error) => console.error(error.message));
