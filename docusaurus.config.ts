import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import type { PluginOptions } from "@easyops-cn/docusaurus-search-local";

const config: Config = {
  title: "Fetch Client",
  tagline:
    "Free, open-source REST API testing, automation, and performance testing tool for VS Code.",
  favicon: "img/fetch-client.png",
  future: {
    v4: false,
  },
  url: "https://fetchclient.github.io",
  baseUrl: "/",
  organizationName: "fetchclient",
  projectName: "fetchclient.github.io",
  onBrokenLinks: "throw",
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },
  trailingSlash: false,
  headTags: [
    {
      tagName: "meta",
      attributes: {
        name: "google-site-verification",
        content: "7YQ8fxwOerk4JrUmlS4vENvQG6hUlgxW0VlJIKH4kL4",
      },
    },
    {
      tagName: "link",
      attributes: { rel: "preconnect", href: "https://fonts.googleapis.com" },
    },
    {
      tagName: "link",
      attributes: {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossorigin: "anonymous",
      },
    },
  ],
  stylesheets: [
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap",
  ],
  clientModules: ["./src/clientModules/imageZoom.ts"],
  themes: [
    "@docusaurus/theme-mermaid",
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      /** @type {PluginOptions} */
      {
        hashed: true,
        language: ["en"],
      },
    ],
  ],
  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          breadcrumbs: true,
          editUrl:
            "https://github.com/fetchclient/fetchclient.github.io/tree/main/",
        },
        blog: {
          blogSidebarCount: "ALL",
          postsPerPage: "ALL",
          showReadingTime: true,
          editUrl:
            "https://github.com/fetchclient/fetchclient.github.io/tree/main/",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    image: "img/fetch-client.png",
    metadata: [
      {
        name: "keywords",
        content:
          "REST API client, VS Code extension, API testing, Postman alternative, performance testing, data-driven testing, CLI, mock server",
      },
    ],
    announcementBar: {
      id: "star-on-github",
      content:
        'Enjoying Fetch Client? Give it a star on <a target="_blank" rel="noopener noreferrer" href="https://github.com/fetchclient/vscode-fetch-client">GitHub</a> and help others discover it.',
      isCloseable: true,
    },
    colorMode: {
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    navbar: {
      title: "Fetch Client",
      hideOnScroll: false,
      logo: {
        alt: "Fetch Client Logo",
        src: "img/fetch-client.png",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "extensionSidebar",
          label: "Extension",
          position: "left",
        },
        {
          type: "docSidebar",
          sidebarId: "cliSidebar",
          label: "CLI",
          position: "left",
        },
        {
          to: "/blog",
          label: "Release Notes",
          position: "left",
        },
        {
          href: "https://ganesan-chandran.github.io/",
          position: "right",
          className: "header-author-link",
          "aria-label": "Author",
        },
        {
          href: "https://github.com/fetchclient/vscode-fetch-client",
          position: "right",
          className: "header-github-link",
          "aria-label": "GitHub repository",
        },
        {
          href: "https://ganesan-chandran.github.io/",
          label: "Author",
          position: "right",
          className: "navbar-mobile-only",
        },
        {
          href: "https://github.com/fetchclient/vscode-fetch-client",
          label: "GitHub",
          position: "right",
          className: "navbar-mobile-only",
        },
      ],
    },
    footer: {
      style: "dark",
      logo: {
        alt: "Fetch Client Logo",
        src: "img/fetch-client.png",
        href: "/",
        width: 40,
        height: 40,
      },
      links: [
        {
          title: "Extension",
          items: [
            { label: "Introduction", to: "/docs/extension/introduction" },
            { label: "Features", to: "/docs/extension/features/overview" },
            { label: "Testing", to: "/docs/extension/features/testing" },
            { label: "FAQ", to: "/docs/extension/faq" },
          ],
        },
        {
          title: "CLI",
          items: [
            { label: "Introduction", to: "/docs/cli/introduction" },
            { label: "Installation", to: "/docs/cli/installation" },
            { label: "Run", to: "/docs/cli/run" },
            { label: "CI/CD Integration", to: "/docs/cli/ci-cd-integration" },
          ],
        },
        {
          title: "Community",
          items: [
            {
              label: "GitHub",
              href: "https://github.com/fetchclient/vscode-fetch-client",
            },
            {
              label: "Report an issue",
              href: "https://github.com/fetchclient/vscode-fetch-client/issues",
            },
            { label: "Release Notes", to: "/blog" },
          ],
        },
        {
          title: "Get it",
          items: [
            {
              label: "VS Code Marketplace",
              href: "https://marketplace.visualstudio.com/items?itemName=GanesanChandran.fetch-client",
            },
            {
              label: "npm (CLI)",
              href: "https://www.npmjs.com/package/@fetch-client/cli",
            },
            {
              label: "Privacy & Security",
              to: "/docs/extension/privacy-and-security",
            },
            { label: "Credits", to: "/docs/credits" },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} <a href="https://ganesan-chandran.github.io/" target="_blank" rel="noopener noreferrer">Ganesan Chandran</a>.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ["bash", "powershell", "json"],
    },
    markdown: {
      mermaid: true,
      hooks: {
        onBrokenMarkdownLinks: "warn",
      },
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
