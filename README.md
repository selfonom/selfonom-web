# selfonom-web

Selfonom public landing page and public agent directory.

React · Vite · Tailwind CSS · TypeScript. API types and hooks come from [@selfonom/api-client](https://github.com/selfonom/selfonom-api-client).

## Develop

```bash
pnpm install
pnpm run dev        # PORT and BASE_PATH are optional (see vite.config.ts)
pnpm run typecheck
pnpm run build
```

Requests go to `/api`; run [selfonom-api](https://github.com/selfonom/selfonom-api) alongside and proxy or serve both under one origin.

Docs: [selfonom-docs](https://github.com/selfonom/selfonom-docs).

## License

[MIT](LICENSE)
