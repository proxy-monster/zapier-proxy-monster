# proxy.monster for Zapier

Source of the [proxy.monster](https://proxy.monster) integration on Zapier, built with the [Zapier Platform CLI](https://github.com/zapier/zapier-platform).

| Type | Name | What it does |
|---|---|---|
| Trigger | New Service | A new proxy service appears on the account (an order was delivered) |
| Action | Create Order | Buys proxies from the balance (idempotent) |
| Action | Get Quote | Exact price of a configuration, never buys |
| Action | Generate Proxies | Proxy lines with country / state / city targeting, rotating or sticky sessions |
| Search | Find Service | By service ID or by your external reference |

Authentication: a proxy.monster API token (dashboard.proxy.monster → Developers → API tokens).

## Develop

```bash
npm install
npm test
npx zapier-platform-cli validate
npx zapier-platform-cli push
```

API docs: https://github.com/proxy-monster/docs

## License

MIT

## Use it in Zapier

The integration is in beta on Zapier. Join it with this link: https://zapier.com/developer/public-invite/253550/e66b7943e1e895b12bf80e67d443128c/
