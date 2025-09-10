"use client";

import { useRouter } from "next/navigation";

export default function TodosError() {
  const router = useRouter();

  return (
    <div>
      <p>Ошибка загрузки задач</p>
      <button onClick={() => router.refresh()}>Try again</button>
    </div>
  );
}
