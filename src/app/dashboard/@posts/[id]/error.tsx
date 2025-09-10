'use client';

import { useEffect } from 'react';

export default function PostError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="post-detail-error">
      <p>Произошла ошибка при загрузке поста.</p>
      <button onClick={reset}>Попробовать снова</button>
    </div>
  );
}
