import { useEffect, useRef, useState } from "react";

export default function StaleClosure() {
  const [count, setCount] = useState(0);
  const latestCount = useRef(count);
  latestCount.current = count;                        // always points to the newest value

  useEffect(() => {
    const id = setInterval(() => {
      console.log("stale:", count);                   // always 0 (captured once)
      console.log("fresh (ref):", latestCount.current); // always current
      // setCount(count + 1);                          // BUG: would stay stuck at 1
      setCount((c) => c + 1);                          // OK: gets the latest value
    }, 1000);
    return () => clearInterval(id);                    // cleanup on unmount
  }, []);

  return <button onClick={() => setCount(count + 10)}>Count: {count}</button>;
}
