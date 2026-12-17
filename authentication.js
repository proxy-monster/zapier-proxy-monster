const { BASE_URL } = require('./common');

module.exports = {
  type: 'custom',
  fields: [
    {
      key: 'apiToken',
      label: 'API Token',
      required: true,
      type: 'password',
      helpText:
        'Create a token at [dashboard.proxy.monster](https://dashboard.proxy.monster) → **Developers → API tokens**. Scope `read` to list and generate proxies; add `orders` to buy.',
    },
  ],
  test: { url: `${BASE_URL}/account` },
  connectionLabel: '{{email}}',
};
