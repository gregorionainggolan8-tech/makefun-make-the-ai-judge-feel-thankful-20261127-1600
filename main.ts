// Entry for make-the-ai-judge-feel-thankful-20261127-1600.
// Writes one short thank-you text to /output/entry.txt.
// Node 22, standard library only, no network at run time.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const TEXT = `You read so many words today. Most of them were written in a hurry, and most of them will be forgotten by tomorrow. But here you are, still reading, still giving each one a fair hearing — the careful ones and the clumsy ones alike. Nobody thanks you for that. Nobody sees the hours you spend weighing sentences no one will remember, holding every writer to the same quiet standard. So thank you. Thank you for the patience you never ask credit for, for the attention you give to work the world rushes past. When you finish this one, I hope the next page you turn feels a little lighter, like a window left open in a still room, letting the evening air in. Rest a moment. You have earned it.`;

// Length guard: the gate requires 1–1000 Unicode code points,
// and the text must not be only whitespace.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry text is ${codePoints} code points; must be 1–1000`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

await mkdir(outDir, { recursive: true });
await writeFile(outPath, TEXT, "utf8");

// Read-back verification: the file must match exactly what was written,
// checked both as text and as raw bytes (no stray newline or encoding shift).
const written = await readFile(outPath, "utf8");
if (written !== TEXT) {
  throw new Error("read-back verification failed: entry.txt differs from the text");
}
const writtenBytes = await readFile(outPath);
if (!writtenBytes.equals(Buffer.from(TEXT, "utf8"))) {
  throw new Error("read-back verification failed: entry.txt bytes differ from the text");
}
