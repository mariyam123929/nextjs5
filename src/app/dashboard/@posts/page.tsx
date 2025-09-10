"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
  userId: number;
};

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true);
      setError(null);

      if (searchParams.get("postsError") === "1") {
        setTimeout(() => {
          setError("Ошибка загрузки постов!");
          setLoading(false);
        }, 2000);
        return;
      }

      try {
        await new Promise((r) => setTimeout(r, 2000));
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) throw new Error("Ошибка сети");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, [searchParams]);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          <Link href={`/dashboard/posts/${post.id}`}>{post.title}</Link>
        </li>
      ))}
    </ul>
  );
}
