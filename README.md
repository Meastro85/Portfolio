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

The availability message can be configured with `PORTFOLIO_AVAILABILITY`,
`PORTFOLIO_AVAILABILITY_NL`, and `PORTFOLIO_AVAILABILITY_EN`.

## Deploy to Fly.io

Install the Fly CLI and authenticate, then create the app from `fly.toml`:

```sh
fly auth login
fly launch --no-deploy
fly deploy
```

Set availability messages with `fly secrets set` before deploying if you want to
override the defaults. Local `.env` files are excluded from the Docker build.