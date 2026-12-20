import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { site, pages } from "./pages";

export default function Metadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = pages[pathname];
    const [title, description] = page ?? [
      "Account | CubitX",
      "CubitX account area.",
    ];
    document.title = title;
    document
      .querySelector("link[rel=canonical]")
      ?.setAttribute("href", site + (page ? pathname : "/"));
    const fields: Record<string, string> = {
      robots: page
        ? "index,follow,max-image-preview:large"
        : "noindex,nofollow",
      description,
      "og:title": title,
      "twitter:title": title,
      "og:url": site + (page ? pathname : "/"),
      "og:description": description,
      "twitter:description": description,
    };
    for (const [key, value] of Object.entries(fields))
      document
        .querySelector('meta[name="' + key + '"],meta[property="' + key + '"]')
        ?.setAttribute("content", value);
    if (pathname !== "/") document.getElementById("site-schema")?.remove();
  }, [pathname]);
  return null;
}
