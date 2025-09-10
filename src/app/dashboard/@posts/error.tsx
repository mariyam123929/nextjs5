"use client";

import { useRouter } from "next/navigation";

export default function PostsError() {
  const router = useRouter();

  return (
    <div>
      <p>Ошибка загрузки постов</p>
      <button onClick={() => router.refresh()}>Try again</button>
    </div>
  );
}
