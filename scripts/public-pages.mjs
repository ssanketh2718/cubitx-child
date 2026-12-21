import { build } from "vite";
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
const out = ".cx-render";
try {
  await build({
    build: {
      ssr: "scripts/render.tsx",
      outDir: out,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: "render.mjs" } },
    },
  });
  const { render, pages, site } = await import("../.cx-render/render.mjs");
  const shell = readFileSync("dist/index.html", "utf8");
  const escape = (s) =>
    s
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;")
      .replaceAll("<", "&lt;");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": site + "/#organization",
        name: "CubitX",
        url: site + "/",
        logo: site + "/cubitx-logo.jpg",
        email: "hello@cubitx.in",
      },
      {
        "@type": "WebSite",
        name: "CubitX",
        url: site + "/",
        inLanguage: "en-IN",
        publisher: { "@id": site + "/#organization" },
      },
    ],
  };
  mkdirSync("dist/pages", { recursive: true });
  function html(path) {
    const [title, desc] = (
      pages[path] ?? ["Account | CubitX", "CubitX account area."]
    ).map(escape);
    const url = site + (path ?? "/");
    const meta = `<title>${title}</title>
<meta name="description" content="${desc}"/>
<meta name="robots" content="${path ? "index,follow,max-image-preview:large" : "noindex,nofollow"}"/>
<link rel="canonical" href="${url}"/>
<meta property="og:site_name" content="CubitX"/>
<meta property="og:type" content="website"/>
<meta property="og:url" content="${url}"/>
<meta property="og:title" content="${title}"/>
<meta property="og:description" content="${desc}"/>
<meta property="og:image" content="${site}/social.jpg"/>
<meta property="og:image:alt" content="CubitX logic games and visual Thinking Sheets"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="${title}"/>
<meta name="twitter:description" content="${desc}"/>
<meta name="twitter:image" content="${site}/social.jpg"/>
${path === "/" ? '<script type="application/ld+json" id="site-schema">' + JSON.stringify(schema) + "</script>" : ""}`;
    const body=path ? '<div class="guestPreview">'+render(path)+'</div>' : "";
    if (path && !body.includes("<h1") && path != "/terms")
      throw Error("Missing heading " + path);
    return shell
      .replace("<title>CubitX</title>", () => meta)
      .replace(
        '<div id="root"></div>',
        () => '<div id="root">' + body + "</div>",
      );
  }
  writeFileSync("dist/account.html", html(null));
  for (const path of Object.keys(pages)) {
    const file =
      path === "/"
        ? "index.html"
        : "pages/" + path.slice(1).replaceAll("/", "-") + ".html";
    writeFileSync("dist/" + file, html(path));
  }
  const map = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...[...Object.keys(pages), "/privacy"].map(
      (p) => "<url><loc>" + site + p + "</loc></url>",
    ),
    "</urlset>",
  ];
  writeFileSync("dist/sitemap.xml", map.join("\n"));
} finally {
  rmSync(out, { force: true, recursive: true });
}
