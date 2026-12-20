import { renderToString } from "react-dom/server";
import { StaticRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../src/core/auth/AuthContext";
import { ChildProvider } from "../src/core/auth/ChildContext";
import Studio from "../src/playground/Studio";
export { site, pages } from "../src/playground/pages";
export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <AuthProvider>
        <ChildProvider>
          <Routes>
            <Route path="/discover/:task" element={<Studio />} />
            <Route path="*" element={<Studio />} />
          </Routes>
        </ChildProvider>
      </AuthProvider>
    </StaticRouter>,
  );
}
