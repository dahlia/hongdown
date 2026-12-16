import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmdirSync, writeFileSync } from "node:fs";

function bumpVersion() {
  const version = process.env.usage_version;
  if (!version) {
    throw new Error("Usage: mise run bump-version <version>");
  }

  // Serialize version bumps in this checkout.
  const lock = "target/bump-version.lock";
  mkdirSync("target", { recursive: true });
  try {
    mkdirSync(lock);
  } catch (error) {
    if (error.code === "EEXIST") {
      throw new Error(`A version bump already holds ${lock}.`);
    }
    throw error;
  }

  try {
    const manifest = readFileSync("Cargo.toml", "utf8");
    const lockfile = readFileSync("Cargo.lock");
    const sections = manifest.split(/(?=^[ \t]*\[)/m);
    const packageIndex = sections.findIndex((section) =>
      /^\s*\[package\]/.test(section)
    );
    const versionField =
      /^([ \t]*version[ \t]*=[ \t]*)(?:"[^"\r\n]*"|'[^'\r\n]*')/m;
    if (packageIndex === -1 || !versionField.test(sections[packageIndex])) {
      throw new Error("Cargo.toml is missing [package].version.");
    }

    sections[packageIndex] = sections[packageIndex].replace(
      versionField,
      (_, prefix) => prefix + JSON.stringify(version),
    );

    // Sacho updates its files together. Restore the Cargo files if either command fails.
    try {
      writeFileSync("Cargo.toml", sections.join(""));
      execFileSync("cargo", ["update", "--workspace"], { stdio: "inherit" });
      execFileSync("sacho", ["next", "--", version], { stdio: "inherit" });
    } catch (error) {
      writeFileSync("Cargo.toml", manifest);
      writeFileSync("Cargo.lock", lockfile);
      throw error;
    }
  } finally {
    rmdirSync(lock);
  }
}

try {
  bumpVersion();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
