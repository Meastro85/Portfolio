# Personal portfolio

## Development

```sh
npm install
npm run dev
```

## Build and run

```sh
npm run build
npm start
```

The build prerenders the site routes to `.output/public`, which can be published
to a static host. Project links are discovered during prerendering. The
availability message can be configured with `PORTFOLIO_AVAILABILITY`,
`PORTFOLIO_AVAILABILITY_NL`, and `PORTFOLIO_AVAILABILITY_EN`. These values are
included in the generated pages, so changing them requires a new build for a
static host. On Fly.io, the server continues to read the values at runtime.

## Deploy to Fly.io

Install the Fly CLI and authenticate, then create the app from `fly.toml`:

```sh
fly auth login
fly launch --no-deploy
fly deploy
```

Set availability messages with `fly secrets set` before deploying if you want to
override the defaults. Local `.env` files are excluded from the Docker build.