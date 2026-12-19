#!/usr/bin/env node

import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { seedWorktreeProfile } from "./dev-copy-profile-lib.mjs";
import {
  MAIN_CDP_PORT,
  MAIN_VITE_PORT,
  devProfileFor,
  worktreeDevEnvironment,
} from "./dev-worktree-lib.mjs";
import { processOutput } from "./gate-command-lib.mjs";

/**
 * Default PID liveness check using signal 0.
 *
 * @param {number} pid
 * @returns {boolean}
 */
function defaultIsPidAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (cause) {
    return cause instanceof Error && "code" in cause && cause.code === "EPERM";
  }
}

/**
 * Fail fast when `ELECTRON_RUN_AS_NODE` leaked from an agent harness or while
 * worktree setup is still running.
 *
 * @param {{
 *   readonly cwd: string;
 *   readonly env: Readonly<Record<string, string | undefined>>;
 *   readonly isPidAlive?: (pid: number) => boolean;
 * }} options
 * @returns {string | undefined}
 */
export function checkDevStartGuard({
  cwd,
  env,
  isPidAlive = defaultIsPidAlive,
}) {
  const runAsNode = env["ELECTRON_RUN_AS_NODE"];
  if (runAsNode !== undefined && runAsNode !== "") {
    return `Refusing to start dev app while ELECTRON_RUN_AS_NODE=${runAsNode} is set. Unset ELECTRON_RUN_AS_NODE and retry.\n`;
  }
  const marker = join(cwd, ".patchdesk-dev", "setup-running");
  if (!existsSync(marker)) return undefined;
  const rawPid = readFileSync(marker, "utf8").trim();
  if (/^\d+$/.test(rawPid)) {
    const pid = Number(rawPid);
    if (isPidAlive(pid)) {
      return `Refusing to start dev app while worktree setup is running (.patchdesk-dev/setup-running PID ${pid}). Wait for setup to finish.\n`;
    }
  }
  return undefined;
}

async function main() {
  const guardError = checkDevStartGuard({
    cwd: process.cwd(),
    env: process.env,
  });
  if (guardError !== undefined) {
    processOutput.stderr(guardError);
    process.exitCode = 1;
    return;
  }

  const profile = devProfileFor(process.cwd(), process.env);
  /** @type {Record<string, string | undefined>} */
  let environment = process.env;

  if (profile === undefined) {
    const cdp = process.env["REMOTE_DEBUGGING_PORT"];
    processOutput.stdout(
      `dev: main checkout, CDP ${cdp ?? "off (set REMOTE_DEBUGGING_PORT)"}, Vite ${MAIN_VITE_PORT}, default dev roots (maintainer app uses CDP ${MAIN_CDP_PORT})\n`,
    );
  } else {
    await seedWorktreeProfile({
      homeDirectory: homedir(),
      configDirectory: profile.configDirectory,
      dataDirectory: profile.dataDirectory,
      output: processOutput,
    });
    environment = { ...process.env, ...worktreeDevEnvironment(profile) };
    processOutput.stdout(
      `dev: worktree ${profile.worktreeRoot}, CDP ${profile.cdpPort}, Vite ${profile.vitePort}, profile ${profile.profileRoot}\n`,
    );
  }

  const child = spawn("electron-vite", ["dev", ...process.argv.slice(2)], {
    env: environment,
    stdio: "inherit",
  });
  for (const signal of /** @type {const} */ (["SIGINT", "SIGTERM"]))
    process.on(signal, () => child.kill(signal));
  child.on("exit", (code, signal) => {
    // Assigned inside the handler because a top-level `process.exitCode = ...` counts as a `scripts/` type error.
    if (signal !== null) process.exitCode = 1;
    else if (code !== null && code !== 0) process.exitCode = code;
  });
}

const invokedPath = process.argv[1];
if (
  invokedPath !== undefined &&
  resolve(invokedPath) === fileURLToPath(import.meta.url)
) {
  await main();
}
