import { notFound } from 'next/navigation';

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

type User = {
  id: number;
  name: string;
};

export default async function PostDetail({ params }: { params: { id: string } }) {
  const postRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`);
  if (!postRes.ok) return notFound();

  const post: Post = await postRes.json();

  const userRes = await fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`);
  const user: User = await userRes.json();

  return (
    <div className="post-detail">
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <p>
        <strong>Автор:</strong> {user.name}
      </p>
    </div>
  );
}
