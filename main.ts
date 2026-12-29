import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8")) as { posts: string[] };
const posts = data.posts.filter((p) => /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(p));
if (posts.length < 1 || posts.length > 4 || posts.length !== data.posts.length) {
  console.error("POSTS.json must hold 1-4 X post URLs");
  process.exit(1);
}
for (const p of posts) console.log(p);
console.log(`boost-x entry: ${posts.length} posts`);
