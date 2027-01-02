import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

function stripHtmlComments() {
  return (tree) => {
    const strip = (node) => {
      if (!node.children) return;
      node.children = node.children.filter(
        (child) => !(child.type === "html" && /^<!--[\s\S]*-->$/.test(child.value.trim())),
      );
      node.children.forEach(strip);
    };
    strip(tree);
  };
}

export default defineConfig({
  site: "https://novelid.aftercode.my.id",
  integrations: [
    sitemap({
      // Share landing is served only through /n/… and /c/… (vercel.json); never list it.
      filter: (page) => !/\/share\/?$/.test(page),
      i18n: {
        defaultLocale: "id",
        locales: { id: "id-ID", en: "en-US" },
      },
    }),
  ],
  i18n: {
    defaultLocale: "id",
    locales: ["id", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    remarkPlugins: [stripHtmlComments],
  },
});
