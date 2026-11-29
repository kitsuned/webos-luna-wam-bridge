# webOS Luna WAM Bridge

A [LunaClient](https://github.com/kitsuned/webos-luna-isomorphic-client) transport for webOS apps with `PalmServiceBridge`.

```sh
yarn add @kitsuned/webos-luna-wam-bridge
```

```ts
import { LunaBridge } from '@kitsuned/webos-luna-wam-bridge';

const luna = new LunaBridge();
const uri = 'luna://com.example.service/getStatus';

const status = await luna.oneshot(uri);
const cancel = luna.subscribe(uri, { subscribe: true }, response => {
	console.log(response);
});

// When you no longer need updates.
cancel();
```

## Compatibility

webOS 1.2+

CommonJS uses ES5 syntax. The ESM entry point adds an `export` statement for bundlers.
On older webOS versions, target ES5 when bundling and provide a `Promise` polyfill. `stream()` also needs `Symbol.asyncIterator`.

## Development

Use Node.js 22.18+ on the 22.x line or Node.js 24.11+.

```sh
corepack enable
yarn install --immutable
yarn lint
npm pack
```
