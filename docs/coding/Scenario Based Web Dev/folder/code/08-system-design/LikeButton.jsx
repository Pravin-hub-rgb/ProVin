import { useState } from "react";

async function sendLike(liked) {
  await new Promise((r) => setTimeout(r, 800));
  if (Math.random() < 0.3) throw new Error("Network error");   // 30% failure to test rollback
  return { liked };
}

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [error, setError] = useState("");

  const toggle = async () => {
    const previous = liked;
    setLiked(!previous);        // 1) update instantly (optimistic)
    setError("");
    try {
      await sendLike(!previous); // 2) tell the server
    } catch {
      setLiked(previous);       // 3) roll back on failure
      setError("Could not save your like. Try again.");
    }
  };

  return (
    <div>
      <button onClick={toggle} aria-pressed={liked}>{liked ? "❤️ Liked" : "🤍 Like"}</button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
