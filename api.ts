export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export async function fetchPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}