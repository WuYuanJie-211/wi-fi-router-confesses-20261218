import { chmod, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

// The router finally admits why it quits at the worst moment.
const confession =
  "I only die during the finale because you never once dusted my vents and I want you to suffer.";

const target = process.env.ENTRY_OUT ?? "/output/entry.txt";

async function emit(): Promise<void> {
  if (confession.length < 1 || confession.length > 280) {
    throw new Error(`confession length ${confession.length} outside 1..280`);
  }
  if (/[\r\n\t]/.test(confession) || / {2,}/.test(confession)) {
    throw new Error("confession must stay on one clean line");
  }
  if (!confession.endsWith(".")) {
    throw new Error("confession must end with a period");
  }
  if (confession !== confession.trim() || confession.trim().length === 0) {
    throw new Error("confession must not carry edge whitespace");
  }
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, confession, "utf8");
  await chmod(target, 0o644);

  const echoed = await readFile(target, "utf8");
  if (echoed !== confession) {
    throw new Error("written text does not match the confession");
  }
  const info = await stat(target);
  if ((info.mode & 0o777) !== 0o644) {
    throw new Error(`output mode ${(info.mode & 0o777).toString(8)} is not 644`);
  }
  if (echoed.length < 1 || echoed.length > 280 || /[\r\n]/.test(echoed)) {
    throw new Error("read-back failed the gate checks");
  }
  console.log(`ok: ${echoed.length} chars, mode 644`);
}

emit().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
