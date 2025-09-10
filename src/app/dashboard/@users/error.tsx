"use client";

import { useRouter } from "next/navigation";

export default function UsersError() {
  const router = useRouter();

  return (
    <div>
      <p>Ошибка загрузки пользователей</p>
      <button onClick={() => router.refresh()}>Try again</button>
    </div>
  );
}
