import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useAuth, type EducationBoard } from "./AuthContext";
import { useApp, ANNUAL_SUBSCRIPTION_DAYS } from "../store";

export interface Child {
  id: string;
  name: string;
  class_level: number;
  avatar: string;
  board?: EducationBoard | null;
  created_at?: string;
}

interface ChildContextType {
  activeChild: Child | null;
  setActiveChild: (child: Child) => void;
  clearActiveChild: () => void;
}

const ChildContext = createContext<ChildContextType | null>(null);

const STORAGE_KEY = "cubitx-active-child-id";

export function ChildProvider({ children }: { children: ReactNode }) {
  const { children: kids, loading } = useAuth();
  const [selectedId, select] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const activeChild: Child | null =
    kids.find((c) => c.id === selectedId) ??
    (kids.length === 1 ? kids[0] : null);
  function remember(id: string | null) {
    select(id);
    try {
      if (id) localStorage.setItem(STORAGE_KEY, id);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* Keep the selection in this tab when storage is blocked. */
    }
  }
  useEffect(() => {
    if (!loading && selectedId !== (activeChild?.id ?? null))
      remember(activeChild?.id ?? null);
  }, [loading, activeChild, selectedId]);

  useEffect(() => {
    if (!activeChild) return;

    const state = useApp.getState();
    const needsSwitch =
      state.activeChildId !== activeChild.id ||
      state.user?.name !== activeChild.name ||
      state.user?.grade !== activeChild.class_level;

    if (needsSwitch) {
      state.setActiveChildProfile(
        {
          id: activeChild.id,
          name: activeChild.name,
          grade: activeChild.class_level,
          createdAt: activeChild.created_at,
        },
        ANNUAL_SUBSCRIPTION_DAYS,
      );
    }
  }, [activeChild]);

  const setActiveChild = (child: Child) => {
    if (kids.some((k) => k.id === child.id)) remember(child.id);
  };
  const clearActiveChild = () => remember(null);

  return (
    <ChildContext.Provider
      value={{ activeChild, setActiveChild, clearActiveChild }}
    >
      {children}
    </ChildContext.Provider>
  );
}

export function useChild() {
  const ctx = useContext(ChildContext);
  if (!ctx) throw new Error("useChild must be inside <ChildProvider>");
  return ctx;
}
