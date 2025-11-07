import { fetchUser } from "../utils/fakeApi";

async function safeFetch<T>(
  promise: Promise<T>
): Promise<[T | null, Error | null]> {
  try {
    const data = await promise;
    return [data, null];
  } catch (error) {
    return [null, error as Error];
  }
}

(async () => {
  const [user, userError] = await safeFetch(fetchUser(99)); // Non-existent user
  if (userError) console.error("Handled Error:", userError.message);
})();
