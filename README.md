# Node Query Playground

## Development

```
npm start
```

## Cloudflare Pages

Build with Node.js 22:

```sh
npm ci --legacy-peer-deps
sh cloudflare/build.sh
```

The Cloudflare build uses the Ruby Free PoC for plain Ruby AST generation,
bare node-type selectors, and bundled mutation examples within the PoC limits.
TypeScript, ERB, advanced NQL, and custom mutation scripts use the existing
Synvert APIs. API origins can be overridden with the `REACT_APP_*_URL`
variables in `cloudflare/build.sh`.

Deploy the build to the `node-playground` Pages project.
Cloudflare automatically injects Web Analytics on `node-playground.synvert.net`.

```sh
npm run deploy
```

`npm run deploy` runs `wrangler pages deploy build` against the
`node-playground` project (configured in `wrangler.jsonc`).

