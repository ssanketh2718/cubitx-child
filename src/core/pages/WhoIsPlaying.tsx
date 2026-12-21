import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { useChild } from "../auth/ChildContext";
import { ArrowRight, Plus } from "lucide-react";
import "../../playground/insights.css";
export default function WhoIsPlaying() {
  const { children, signOut } = useAuth(),
    { activeChild, setActiveChild } = useChild(),
    go = useNavigate();
  return (
    <main className="profileLobby">
      <div>
        <img src="/cubitx-logo.jpg" alt="CubitX" />
        <h1>Who’s exploring today?</h1>
        <p>Pick your name to open your missions.</p>
        <div className="profiles">
          {children.map((c) => (
            <button
              key={c.id}
              aria-pressed={activeChild?.id === c.id}
              onClick={() => {
                setActiveChild(c);
                go("/home", { replace: true });
              }}
            >
              <span>{c.avatar || c.name[0]}</span>
              <b>{c.name}</b>
              <small>
                Class {c.class_level} {c.board ? " · " + c.board : ""}
              </small>
              <ArrowRight />
            </button>
          ))}
          {children.length < 3 && (
            <button onClick={() => go("/add-child")}>
              <span>
                <Plus />
              </span>
              <b>Add a child</b>
            </button>
          )}
        </div>
        <footer>
          {activeChild && <button onClick={()=>go("/family")}>Parent access</button>}
          {activeChild && <button onClick={() => go(-1)}>Go back</button>}
          <button
            onClick={async () => {
              await signOut();
              go("/");
            }}
          >
            Sign out
          </button>
        </footer>
      </div>
    </main>
  );
}
