// Usage: node scripts/encode.mjs <source> <slug> [--poster 00:00:02.5] [--preview-start 00:00:00] [--gpu]
import { parseArgs } from "node:util";
import { encodeVideo } from "./lib/media.mjs";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    poster: { type: "string", default: "00:00:02.5" },
    "preview-start": { type: "string", default: "00:00:00" },
    gpu: { type: "boolean", default: false },
  },
});
const [source, slug] = positionals;
if (!source || !slug) {
  console.error(
    "Usage: node scripts/encode.mjs <source> <slug> [--poster 00:00:02.5] [--preview-start 00:00:00] [--gpu]",
  );
  process.exit(1);
}
encodeVideo(source, slug, {
  poster: values.poster,
  previewStart: values["preview-start"],
  gpu: values.gpu,
});
console.log(
  "\nNext: add or update the entry in content/videos.ts with this durationSec.",
);
