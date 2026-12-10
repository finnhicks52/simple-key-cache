# simple-key-cache

> Typed, zero-dependency TypeScript helper library for key cache (4faf13).

## Overview

A strongly-typed, tree-shakeable collection of `key-cache` helpers (`v1.3.3`) targeting `ES2023` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@finnhicks52/simple-key-cache";

const batches = chunk(["quartz", "vertex", "pulse"], 3);
const cleaned = compact(["quartz", null, "vertex", undefined]);
const tags = unique(["quartz", "quartz", "pulse"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

MIT © 2026 finnhicks52
