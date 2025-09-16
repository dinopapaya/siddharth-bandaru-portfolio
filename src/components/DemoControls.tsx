"use client";

import React from "react";

function parseRepo(repoUrl: string) {
  const m = repoUrl.match(/github.com\/([^\/]+)\/([^\/]+)(?:\/|$)/i);
  if (!m) return { owner: "", name: "repo" };
  return { owner: m[1], name: m[2].replace(/\.git$/, "") };
}

export default function DemoControls({ repoUrl }: { repoUrl: string }) {
  const [open, setOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const { owner, name } = parseRepo(repoUrl);
  const cleanedRepo = repoUrl.replace(/\/$/, "");
  const zipUrl = `${cleanedRepo}/archive/refs/heads/main.zip`;

  const commands = `git clone ${cleanedRepo}\ncd ${name}\n# install deps (example)\nnpm install\nnpm run dev`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(commands);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      // ignore
    }
  };

  return (
    <div className="shrink-0">
      <button
        onClick={() => setOpen(true)}
        className="rounded-xl border px-3 py-1 text-sm hover:bg-gray-100"
      >
        Try locally
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="relative z-10 mx-4 w-full max-w-lg rounded-lg bg-white p-6 shadow-lg">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold">Try locally</h3>
              <button
                onClick={() => setOpen(false)}
                className="text-sm text-gray-500 hover:text-gray-800"
              >
                Close
              </button>
            </div>

            <p className="mt-3 text-sm text-gray-600">
              Download the repository ZIP or copy the quickstart commands to run this project locally.
            </p>

            <div className="mt-4 flex gap-3">
              <a
                href={zipUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-gray-100 px-3 py-2 text-sm underline"
              >
                Download ZIP
              </a>
              <a
                href={cleanedRepo}
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-gray-100 px-3 py-2 text-sm underline"
              >
                Open on GitHub
              </a>
            </div>

            <pre className="mt-4 max-h-40 overflow-auto rounded-md bg-gray-50 p-3 text-sm">
              <code>{commands}</code>
            </pre>

            <div className="mt-3 flex items-center justify-between">
              <button
                onClick={copy}
                className="rounded-md bg-gray-900 px-3 py-2 text-sm text-white hover:opacity-90"
              >
                {copied ? "Copied" : "Copy quickstart"}
              </button>
              <div className="text-sm text-gray-500">Repo: {owner}/{name}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
