# Cloudflare Workers - Environment Variable Types Demo

A demo showing how Cloudflare Workers handle different environment variable types in `wrangler.toml`.

## Quick Start

1. **Install dependencies:**
```bash
npm install
```

2. **Run locally:**
```bash
npm run dev
```

3. **Deploy to Cloudflare:**
```bash
wrangler deploy
```

## Example Configuration

Here's what the `wrangler.toml` looks like:

```toml
[vars]
APP_NAME = "My Awesome App"                    # String
API_URL = "https://api.example.com"            # String
MAX_RETRIES = 3                                # Number
ENABLE_FEATURE = true                          # Boolean
TIMEOUT_MS = 5000                              # Number
ALLOWED_ORIGINS = ["https://example.com"]      # Array
CONFIG = {language="en", maxItems=10}          # Object
```

## What You'll See

The demo page displays each environment variable showing:
- The actual value as received by JavaScript
- The JavaScript type (`typeof`)
- For arrays: `Array.isArray()` result
- For objects: Pretty-printed JSON
