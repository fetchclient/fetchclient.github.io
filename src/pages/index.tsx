import clsx from "clsx";
import Heading from "@theme/Heading";
import HomepageFeatures from "@site/src/components/HomepageFeatures";
import HeroSlider from "@site/src/components/HeroSlider";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import CodeBlock from "@theme/CodeBlock";
import { useState, type ReactNode } from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

import styles from "./index.module.css";
import AnimatedLogo from "../components/AnimatedLogo";

const MARKETPLACE_URL =
  "https://marketplace.visualstudio.com/items?itemName=GanesanChandran.fetch-client";
const OPEN_VSX_URL =
  "https://open-vsx.org/extension/GanesanChandran/fetch-client";
const GITHUB_URL = "https://github.com/fetchclient/vscode-fetch-client";
const CLI_URL = "https://www.npmjs.com/package/@fetch-client/cli";
const INSTALL_CMD = "ext install GanesanChandran.fetch-client";

function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(command).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };
  return (
    <div className={styles.copyCmd}>
      <span className={styles.copyPrompt} aria-hidden="true">
        &gt;
      </span>
      <code>{command}</code>
      <button
        type="button"
        className={styles.copyBtn}
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy install command"}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className={styles.heroBackdrop} aria-hidden="true" />
      <div className={clsx("container", styles.heroInner)}>
        <Link
          className={styles.pill}
          to="/docs/extension/features/advanced/ai-prompt-generation"
        >
          <span className={styles.pillTag}>v2.6</span>
          🤖 Generate prompts for AI assistants
          <span className={styles.pillArrow} aria-hidden="true">
            &rarr;
          </span>
        </Link>
        <Heading as="h1" className={styles.heroTitle}>
          The API client that lives{" "}
          <span className={styles.gradientText}>inside VS Code</span>
        </Heading>
        <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
        <div className={styles.heroCtas}>
          <Link
            className="button button--primary button--lg"
            to={MARKETPLACE_URL}
          >
            Install for VS Code
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/docs/extension/introduction"
          >
            Read the docs
          </Link>
        </div>
        <Link className={styles.registryHighlight} to={OPEN_VSX_URL}>
          <span className={styles.registryDot} aria-hidden="true" />
          <span>Now available on the Open VSX Registry</span>
          <span className={styles.registryArrow} aria-hidden="true">
            &rarr;
          </span>
        </Link>
        <CopyCommand command={INSTALL_CMD} />
        <ul className={styles.heroMeta}>
          <li>Free &amp; open source</li>
          <li>No account required</li>
          <li>Data stays on your machine</li>
        </ul>
      </div>
      <div className={clsx("container", styles.heroShot)}>
        <HeroSlider />
      </div>
    </header>
  );
}

function TrustBar() {
  return (
    <section className={styles.trust} aria-label="Project statistics">
      <div className="container">
        <p className={styles.trustLabel}>
          Trusted by developers on the VS Code Marketplace, Open VSX Registry
          and npm
        </p>
        <div className={styles.badges}>
          <a href={GITHUB_URL}>
            <img
              alt="Open source"
              src="https://img.shields.io/badge/Open%20Source-%E2%9D%A4-red.svg"
            />
          </a>
          <a href={MARKETPLACE_URL}>
            <img
              alt="Visual Studio Marketplace installs"
              src="https://vsmarketplacebadges.dev/installs-short/GanesanChandran.fetch-client.svg?logo=visualstudiocode&logoColor=white&color=039BE5&label=VS%20Code%20installs"
            />
          </a>
          <a href={MARKETPLACE_URL}>
            <img
              alt="Visual Studio Marketplace version"
              src="https://vsmarketplacebadges.dev/version-short/GanesanChandran.fetch-client.svg?logo=visualstudiocode&logoColor=white&color=039BE5&label=VS%20Code"
            />
          </a>
          <a href={CLI_URL}>
            <img
              alt="npm downloads"
              src="https://img.shields.io/npm/dt/@fetch-client/cli?color=4cb70f&logo=npm&label=npm%20downloads"
            />
          </a>
          <a href={CLI_URL}>
            <img
              alt="npm cli version"
              src="https://img.shields.io/npm/v/@fetch-client/cli?color=4cb70f&logo=npm&label=npm"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

type DocPath = {
  eyebrow: string;
  title: string;
  text: string;
  to: string;
  cta: string;
  links: { label: string; to: string }[];
};

const docPaths: DocPath[] = [
  {
    eyebrow: "VS Code Extension",
    title: "Design, send and test requests",
    text: "Collections, environments, tests, cookies, certificates and more — all from the editor you already use.",
    to: "/docs/extension/introduction",
    cta: "Extension docs",
    links: [
      { label: "Features overview", to: "/docs/extension/features/overview" },
      { label: "Writing tests", to: "/docs/extension/features/testing" },
      {
        label: "Environment variables",
        to: "/docs/extension/features/environment-variables",
      },
      {
        label: "Mock server",
        to: "/docs/extension/features/advanced/mock-server",
      },
    ],
  },
  {
    eyebrow: "Command Line",
    title: "Automate collections in CI/CD",
    text: "Run the same collections, performance tests and quality gates headlessly in any pipeline.",
    to: "/docs/cli/introduction",
    cta: "CLI docs",
    links: [
      { label: "Installation", to: "/docs/cli/installation" },
      { label: "Getting started", to: "/docs/cli/getting-started" },
      { label: "Run collections", to: "/docs/cli/run" },
      { label: "CI/CD integration", to: "/docs/cli/ci-cd-integration" },
    ],
  },
];

function DocPaths() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>Documentation</span>
          <Heading as="h2" className={styles.sectionTitle}>
            Choose where to start
          </Heading>
        </div>
        <div className={styles.paths}>
          {docPaths.map((p) => (
            <div key={p.title} className={styles.pathCard}>
              <span className={styles.pathEyebrow}>{p.eyebrow}</span>
              <Heading as="h3" className={styles.pathTitle}>
                {p.title}
              </Heading>
              <p className={styles.pathText}>{p.text}</p>
              <ul className={styles.pathLinks}>
                {p.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to}>{l.label}</Link>
                  </li>
                ))}
              </ul>
              <Link className={styles.pathCta} to={p.to}>
                {p.cta} <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    title: "Install",
    text: "Add Fetch Client from the VS Code Marketplace. No sign-up needed.",
    to: MARKETPLACE_URL,
    cta: "Open Marketplace",
  },
  {
    title: "Send a request",
    text: "Create a request, press Send, and inspect the response in the editor.",
    to: "/docs/extension/features/api-requests",
    cta: "Requests guide",
  },
  {
    title: "Test and automate",
    text: "Add tests, run collections, and reuse them in CI with the CLI.",
    to: "/docs/extension/features/testing",
    cta: "Testing guide",
  },
];

function QuickStart() {
  return (
    <section className={clsx(styles.section, styles.sectionAlt)}>
      <div className="container">
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>Quick start</span>
          <Heading as="h2" className={styles.sectionTitle}>
            Up and running in minutes
          </Heading>
        </div>
        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.title} className={styles.step}>
              <span className={styles.stepNum}>{i + 1}</span>
              <Heading as="h3" className={styles.stepTitle}>
                {s.title}
              </Heading>
              <p>{s.text}</p>
              <Link className={styles.stepLink} to={s.to}>
                {s.cta} <span aria-hidden="true">&rarr;</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const CI_SNIPPET = `- name: Install Fetch Client CLI
  run: npm install -g @fetch-client/cli

- name: Run regression tests
  run: fc-cli run --col --name "Regression Tests" --export html`;

function CliSection() {
  return (
    <section className={styles.section}>
      <div className={clsx("container", styles.cliGrid)}>
        <div>
          <span className={styles.eyebrow}>Fetch Client CLI</span>
          <Heading as="h2" className={styles.sectionTitleLeft}>
            Take your collections to CI/CD
          </Heading>
          <p className={styles.lead}>
            Run the same requests, tests and quality gates from your terminal or
            pipeline — no extra configuration required.
          </p>
          <ul className={styles.checkList}>
            <li>Run collections and folders headlessly</li>
            <li>Performance and data-driven tests</li>
            <li>Quality gates that fail the build</li>
            <li>HTML reports for every run</li>
          </ul>
          <div className={styles.heroCtas}>
            <Link
              className="button button--primary"
              to="/docs/cli/introduction"
            >
              Explore the CLI
            </Link>
            <Link className="button button--secondary" to={CLI_URL}>
              View on npm
            </Link>
          </div>
        </div>
        <div className={styles.terminal}>
          <div className={styles.terminalBar} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className={styles.terminalBody}>
            <Tabs groupId="home-cli">
              <TabItem value="install" label="Install" default>
                <CodeBlock language="bash">
                  npm install -g @fetch-client/cli
                </CodeBlock>
              </TabItem>
              <TabItem value="run" label="Run">
                <CodeBlock language="bash">
                  {'fc-cli run --col --name "Regression Tests"'}
                </CodeBlock>
              </TabItem>
              <TabItem value="ci" label="GitHub Actions">
                <CodeBlock language="yaml">{CI_SNIPPET}</CodeBlock>
              </TabItem>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <div className={styles.ctaPanel}>
          <AnimatedLogo size={64} />
          <Heading as="h2" className={styles.ctaTitle}>
            Ready to test your APIs without leaving VS Code?
          </Heading>
          <p className={styles.ctaText}>
            Free forever. Open source. Your data never leaves your machine.
          </p>
          <div className={styles.ctaButtons}>
            <Link className={styles.ctaPrimary} to={MARKETPLACE_URL}>
              Install Fetch Client
            </Link>
            <Link className={styles.ctaGhost} to="/blog">
              See what&apos;s new
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://fetchclient.github.io/#organization",
        name: "Fetch Client",
        url: "https://fetchclient.github.io/",
        logo: "https://fetchclient.github.io/img/fetch-client.png",
        sameAs: [
          "https://github.com/fetchclient/vscode-fetch-client",
          "https://marketplace.visualstudio.com/items?itemName=GanesanChandran.fetch-client",
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: "Fetch Client",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Windows, macOS, Linux",
        description:
          "Free and open-source REST API client for Visual Studio Code with API testing, automation, data-driven testing, performance testing and CLI support.",
        url: "https://fetchclient.github.io/",
        image: "https://fetchclient.github.io/img/fetch-client.png",
        codeRepository: "https://github.com/fetchclient/vscode-fetch-client",
        isAccessibleForFree: true,
        author: {
          "@id": "https://fetchclient.github.io/#organization",
        },
      },
    ],
  };
  return (
    <Layout
      title="Fetch Client - Free REST API Client for VS Code"
      description="Free, open-source REST API client for VS Code. Test and automate requests, run performance and data-driven tests, and execute API collections with the CLI."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <HomepageHeader />
      <main>
        <TrustBar />
        <HomepageFeatures />
        <DocPaths />
        <QuickStart />
        <CliSection />
        <FinalCta />
      </main>
    </Layout>
  );
}
