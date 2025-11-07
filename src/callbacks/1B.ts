import { fetchUser, fetchPostsByUser } from "../utils/fakeApi.js";

export function getUserAndPostsCallback(
  userId: number,
  callback: (error: Error | null, result?: { user: any; posts: any[] }) => void
) {
  fetchUser(userId)
    .then((user) => {
      fetchPostsByUser(user.id)
        .then((posts) => callback(null, { user, posts }))
        .catch((err) => callback(err));
    })
    .catch((err) => callback(err));
}

getUserAndPostsCallback(1, (err, result) => {
  if (err) return console.error("Error:", err.message);
  console.log("User:", result?.user.name);
  console.log(
    "Posts:",
    result?.posts.map((p) => p.title)
  );
});
