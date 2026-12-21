import { Trail } from "./Trail";
import { trail } from "../../content/trail.mjs";
import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { daily } from "../../content/mix.mjs";
import { Programme } from "./Programme";
export default function Preview() {
  const { search } = useLocation();
  const [archive] = useState(() => new URLSearchParams(search).has("archive"));
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [search]);
  const day = Number(new URLSearchParams(search).get("day")) || 1;
  return (
    <div className="studio">
      <header>
        <a href="/dev/missions">All 150 · Local preview</a>
        <a href="/dev/missions?archive">Original activities</a>
        <Link to="/home">Exit</Link>
      </header>
      <main>
        <p>Preview only · No answers saved</p>
        {archive ? (
          <Programme key={day} preview={daily(day, true) ?? []} />
        ) : (
          <Trail
            preview={Array.from({ length: 30 }, (_, i) => trail(i + 1, true))}
          />
        )}
      </main>
    </div>
  );
}
