import { useLayoutEffect, useEffect, useState, useRef } from "react";
import { useAuth } from "../core/auth/AuthContext";
import { useChild } from "../core/auth/ChildContext";
import { supabase } from "../core/lib/supabase";
type Job = {
  id: string;
  child: string;
  task: string;
  detail: string;
  complete: boolean;
  revision: number;
  expires: number;
};
const prefix = "cx-pending-v1:";
const running = new Set<string>();
const memory = new Map<string, Job>();
const now = () => Date.now();
function read(key: string) {
  try {
    const raw = localStorage.getItem(key);
    if (memory.has(key)) return memory.get(key);
    if (raw) return JSON.parse(raw) as Job;
  } catch {
    /* browser storage unavailable */
  }
  return memory.get(key);
}
function notify() {
  window.dispatchEvent(new Event("cx-sync"));
}
function remove(key: string) {
  memory.delete(key);
  try {
    localStorage.removeItem(key);
  } catch {
    /* storage disabled */
  }
}
async function send(key: string, owner: string) {
  if (running.has(key)) return;
  const job = read(key);
  if (!job) return;
  if (job.expires < now()) {
    remove(key);
    return;
  }
  running.add(key);
  try {
    const { data } = await supabase.auth.getSession();
    if (data.session?.user.id !== owner) return;
    const { error } = await supabase
      .rpc("cx_record_work", {
        attempt: job.id,
        learner: job.child,
        activity: job.task,
        body: job.detail,
        finished: job.complete,
        version: job.revision,
      })
      .abortSignal(AbortSignal.timeout(12000));
    if (!error && read(key)?.revision === job.revision) {
      remove(key);
      window.dispatchEvent(new Event("cx-confirmed"));
    }
  } catch {
    /* keep unconfirmed work for retry */
  } finally {
    running.delete(key);
    if (read(key) && read(key)?.revision !== job.revision)
      void send(key, owner);
    notify();
  }
}
export function useRetry() {
  const { session, hasConsent } = useAuth();
  const owner = session?.user.id;
  useEffect(() => {
    if (!owner || !hasConsent) return;
    const flush = () => {
      const keys = new Set(memory.keys());
      try {
        for (const key of Object.keys(localStorage))
          if (key.startsWith(prefix)) keys.add(key);
      } catch {
        /* memory only */
      }
      for (const key of keys) {
        const job = read(key);
        if (!job || job.expires < now()) remove(key);
        else if (key.startsWith(prefix + owner + ":")) void send(key, owner);
      }
    };
    flush();
    const timer = setInterval(flush, 30000);
    window.addEventListener("online", flush);
    return () => {
      clearInterval(timer);
      window.removeEventListener("online", flush);
    };
  }, [owner, hasConsent]);
}
export function Sync({
  task,
  detail,
  complete = true,
}: {
  task: string;
  detail: string;
  complete?: boolean;
}) {
  const { session, hasConsent } = useAuth(),
    { activeChild } = useChild();
  const preview = import.meta.env.DEV && typeof window !== "undefined" && window.location.pathname==="/dev/missions"
  const owner = preview ? undefined : session?.user.id,
    child = activeChild?.id;
  const [id] = useState(() => crypto.randomUUID());
  const key = prefix + owner + ":" + child + ":" + id;
  const version = useRef(0);
  const [status, set] = useState("");
  useLayoutEffect(() => {
    if (!owner || !child || !hasConsent || !detail) return;
    const old = read(key);
    if (!old || old.detail !== detail || old.complete !== complete) {
      const job = {
        id,
        task,
        detail,
        complete,
        child,
        revision: ++version.current,
        expires: now() + 86400000,
      };
      try {
        localStorage.setItem(key, JSON.stringify(job));
        memory.delete(key);
      } catch {
        memory.set(key, job);
      }
    }
    const update = () =>
      set(
        read(key)
          ? memory.has(key)
            ? "Keep this tab open · Save pending"
            : "Waiting to sync · Retry"
          : complete
            ? "Saved"
            : "Draft saved",
      );
    update();
    window.addEventListener("cx-sync", update);
    void send(key, owner);
    return () => window.removeEventListener("cx-sync", update);
  }, [key, owner, child, hasConsent, id, task, detail, complete]);
  if(preview)return null;
  if (!owner || !child || !hasConsent)
    return <small>Guest · This work won’t be saved</small>;
  if (!detail) return null;
  return (
    <small role="status">
      {status.includes("Retry") ? (
        <button onClick={() => void send(key, owner)}>{status}</button>
      ) : (
        status
      )}
    </small>
  );
}
