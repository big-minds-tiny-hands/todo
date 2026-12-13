import assert from "node:assert/strict";
import test from "node:test";
import { sentryInitOptions } from "../lib/sentry.ts";

test("the browser and server report the build revision", () => {
  const previous = process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA;
  const sha = "a".repeat(40);
  try {
    process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA = sha;
    const options = sentryInitOptions({ dsn: "", environment: "production" });
    assert.equal(options.release, sha);
  } finally {
    if (previous === undefined) delete process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA;
    else process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA = previous;
  }
});
