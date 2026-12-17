import { useCallback, useEffect, useRef, useState } from "react";

// Fake API: returns 20 posts per page and a cursor for the next page
async function fetchPosts(cursor = 0) {
  await new Promise((r) => setTimeout(r, 500));   // pretend network delay
  const items = Array.from({ length: 20 }, (_, i) => ({ id: cursor + i, text: `Post ${cursor + i + 1}` }));
  return { items, nextCursor: cursor + 20 < 100 ? cursor + 20 : null };
}

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [cursor, setCursor] = useState(0);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef(null);

  const loadMore = useCallback(async () => {
    if (loading || cursor === null) return;
    setLoading(true);
    const { items, nextCursor } = await fetchPosts(cursor);
    setPosts((prev) => [...prev, ...items]);
    setCursor(nextCursor);
    setLoading(false);
  }, [loading, cursor]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) loadMore(); },
      { rootMargin: "300px" }
    );
    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <div>
      {posts.map((p) => <article key={p.id} style={{ padding: 24, borderBottom: "1px solid #ddd" }}>{p.text}</article>)}
      {loading && <p>Loading…</p>}
      {cursor === null && <p>You're all caught up.</p>}
      <div ref={sentinelRef} style={{ height: 1 }} />
    </div>
  );
}
