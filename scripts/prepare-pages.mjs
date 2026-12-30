import { cp, rm } from "node:fs/promises";
const docs = new URL("../docs/", import.meta.url);
await rm(docs, { recursive: true, force: true });
await cp(new URL("../dist/", import.meta.url), docs, { recursive: true });
