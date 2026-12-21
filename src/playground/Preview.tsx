import { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { daily } from "../../content/mix.mjs";
import { Programme } from "./Programme";
export default function Preview() {
  const { search } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [search]);
  const day = Number(new URLSearchParams(search).get("day")) || 1;
  return (
    <div className="studio">
      <header>
        <Link to="/dev/missions">All 150 · Local preview</Link>
        <Link to="/home">Exit</Link>
      </header>
      <main>
        <p>Preview only · No answers saved</p>
        <Programme key={day} preview={daily(day, true) ?? []} />
      </main>
    </div>
  );
}
