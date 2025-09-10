"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

export default function TodosPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    async function fetchTodos() {
      setLoading(true);
      setError(null);

      if (searchParams.get("todosError") === "1") {
        setTimeout(() => {
          setError("Ошибка загрузки задач!");
          setLoading(false);
        }, 2000);
        return;
      }

      try {
        await new Promise((r) => setTimeout(r, 2000));
        const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=10");
        if (!res.ok) throw new Error("Ошибка сети");
        const data = await res.json();
        setTodos(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }

    fetchTodos();
  }, [searchParams]);

  if (loading) return <p>Loading todos...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.title} {todo.completed ? "(Выполнено)" : "(В процессе)"}
        </li>
      ))}
    </ul>
  );
}
