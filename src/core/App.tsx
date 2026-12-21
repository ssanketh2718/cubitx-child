import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";
import { useChild } from "./auth/ChildContext";
import { isDevMode } from "./auth/devMode";

import DevBar from "./components/DevBar";
import TopBar from "./components/TopBar";

import Studio from "../playground/Studio";
import ThinkingSheets from "./pages/ThinkingSheets";
import Mission from "./pages/Mission";
import Profile from "./pages/Profile";

import SignIn from "./pages/SignIn";
import AddChild from "./pages/AddChild";
import { lazy, Suspense, useState, type ReactNode } from "react";
import ParentLockModal from "./components/ParentLockModal";
import { useNavigate } from "react-router-dom";

import WhoIsPlaying from "./pages/WhoIsPlaying";
import Play from "./pages/Play";
import Consent from "./pages/Consent";

const Preview = import.meta.env.DEV ? lazy(()=>import("../playground/Preview")) : null;
const DevAnalysis = lazy(() => import("./pages/DevAnalysis"));
import BaselineDiscoveryMission from "../features/missions/components/BaselineDiscoveryMission";

function Adult({ children }: { children: ReactNode }) {
  const { session, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, set] = useState(
    () => sessionStorage.getItem("parent_gate_unlocked") !== "true",
  );
  if (!session || !open) return <>{children}</>;
  return (
    <ParentLockModal
      open
      onUnlocked={() => set(false)}
      onForgotReset={() => void signOut()}
      onClose={() => navigate("/home")}
    />
  );
}
export default function App() {
  const { session, children: kids, loading, hasConsent } = useAuth();

  const { activeChild } = useChild();
  const dev = import.meta.env.DEV && isDevMode();

  const location = useLocation();
  if(Preview && location.pathname==="/dev/missions")return <Suspense fallback="Opening…"><Preview/></Suspense>;
  if (
    (loading || (session && hasConsent && kids.length === 1 && !activeChild)) &&
    location.pathname !== "/"
  ) {
    return (
      <div className="min-h-screen bg-[#F7F6F1] flex items-center justify-center text-[#142033]">
        <div className="animate-spin rounded-full h-7 w-7 border-2 border-[#142033] border-t-transparent"></div>
      </div>
    );
  }

  return (
    <>
      <Routes>
        {import.meta.env.DEV && (
          <Route
            path="/dev/*"
            element={
              <Suspense>
                <DevAnalysis />
              </Suspense>
            }
          />
        )}

        {[
          "/",
          "/teacher",
          "/schools",
          "/class-play",
          "/challenge",
          "/dinner",
          "/terms",
          "/paper",
          "/discover/:task",
          "/sheets",
        ].map((path) => (
          <Route path={path} key={path} element={<Studio />} />
        ))}
        <Route
          path="/history"
          element={<Navigate replace to="/family#skills" />}
        />
        <Route
          path="/parent"
          element={<Navigate replace to="/family#skills" />}
        />
        <Route
          path="/family"
          element={
            <Adult key={session?.user.id}>
              <Studio />
            </Adult>
          }
        />
        {(!session || (hasConsent && activeChild)) && (
          <Route path="/home" element={<Studio />} />
        )}

        {!session ? (
          <>
            <Route path="/signin" element={<SignIn />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        ) : !dev && !hasConsent ? (
          <>
            <Route path="/consent" element={<Consent />} />
            <Route path="*" element={<Navigate to="/consent" replace />} />
          </>
        ) : kids.length === 0 ? (
          <>
            <Route path="/onboard" element={<AddChild />} />
            <Route path="*" element={<Navigate to="/onboard" replace />} />
          </>
        ) : kids.length > 1 && !activeChild ? (
          <>
            <Route path="/add-child" element={<AddChild />} />
            <Route path="/play-who" element={<WhoIsPlaying />} />
            <Route path="/switch" element={<WhoIsPlaying />} />
            <Route path="*" element={<Navigate to="/play-who" replace />} />
          </>
        ) : (
          <Route path="*" element={<MainLayout />} />
        )}
      </Routes>

      {dev && <DevBar />}
    </>
  );
}

function MainLayout() {
  const location = useLocation();
  const path = location.pathname;
  const {activeChild}=useChild();
  if(activeChild && activeChild.class_level>=8 && (path==="/baseline"||path.startsWith("/play/")))return <Navigate replace to="/home"/>;
  const isImmersive =
    path.startsWith("/mission/") ||
    path.startsWith("/play/") ||
    ["/baseline", "/switch", "/play-who", "/history", "/parent"].includes(path);

  return (
    <div className="min-h-screen flex flex-col relative z-10 w-full bg-[#F7F6F1]">
      {!isImmersive && <TopBar />}

      <main
        className={`flex-1 ${
          isImmersive ? "px-0 pt-0 pb-0" : "px-4 pt-6 pb-16"
        }`}
      >
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />

          <Route path="/chapters" element={<ThinkingSheets />} />
          <Route path="/baseline" element={<BaselineDiscoveryMission />} />
          <Route path="/mission/:id" element={<Mission />} />
          <Route path="/play/:tier/:day/:idx" element={<Play />} />
          <Route path="/profile" element={<Profile />} />
          <Route
            path="/try-at-home"
            element={
              <Adult>
                <Navigate replace to="/dinner" />
              </Adult>
            }
          />
          <Route path="/add-child" element={<AddChild />} />
          <Route path="/switch" element={<WhoIsPlaying />} />
          <Route path="/play-who" element={<WhoIsPlaying />} />
          <Route path="/onboard" element={<Navigate to="/home" replace />} />
          <Route path="/consent" element={<Consent />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </main>
    </div>
  );
}
