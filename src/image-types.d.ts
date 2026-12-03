// Lets `tsc` understand static image imports (e.g. `import photo from "@/assets/photo.jpg"`)
// even on a fresh clone, before Next has generated its own next-env.d.ts.
/// <reference types="next/image-types/global" />
