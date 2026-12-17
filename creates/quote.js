const { BASE_URL, orderSpecFields, buildSpec, money } = require('../common');

const perform = async (z, bundle) => {
  const response = await z.request({ url: `${BASE_URL}/quotes`, method: 'POST', body: buildSpec(bundle.inputData) });
  return { ...response.data, total_display: money(response.data.total) };
};

module.exports = {
  key: 'quote',
  noun: 'Quote',
  display: {
    label: 'Get Quote',
    description: 'Computes the exact price of a proxy configuration. Never buys anything.',
  },
  operation: {
    inputFields: orderSpecFields,
    perform,
    sample: {
      product: 'residential',
      quantity: 10,
      unit: 'GB',
      total: { amount_cents: 1250, currency: 'USD' },
      total_display: '12.50 USD',
      description: '10 GB residential',
    },
  },
};
