# JavaScript and TypeScript practice

Start each section in the `practice` folder. Use Node.js 20 or newer.

## JavaScript

```sh
node js/set1.js
node js/set2.js
node js/set3.js
```

Set 3 needs internet.

## Expense tracker

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the tracker](http://127.0.0.1:8000/js/expenses/). Press Ctrl+C to stop the server.

## TypeScript and library manager

```sh
cd ts
npm install --no-save typescript@5.9.3
npx tsc
node build/set1.js
node build/set2.js
node build/library.js
```