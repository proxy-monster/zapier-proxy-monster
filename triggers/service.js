const { BASE_URL, PRODUCTS } = require('../common');

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `${BASE_URL}/services`,
    params: {
      limit: 100,
      ...(bundle.inputData.product ? { product: bundle.inputData.product } : {}),
      ...(bundle.inputData.status ? { status: bundle.inputData.status } : {}),
    },
  });
  return response.data.data
    .slice()
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
};

module.exports = {
  key: 'service',
  noun: 'Service',
  display: {
    label: 'New Service',
    description: 'Triggers when a new proxy service appears on your account (an order was delivered).',
  },
  operation: {
    inputFields: [
      { key: 'product', label: 'Product', choices: PRODUCTS },
      {
        key: 'status',
        label: 'Status',
        choices: ['pending', 'provisioning', 'preparing', 'active', 'suspended', 'expired', 'cancelled', 'failed'],
      },
    ],
    perform,
    sample: {
      id: 'svc_example',
      product: 'residential',
      status: 'active',
      label: 'scraper',
      external_ref: null,
      quantity: 10,
      unit: 'GB',
      country: null,
      auto_renew: false,
      starts_at: '2026-12-01T12:00:00Z',
      expires_at: null,
      created_at: '2026-12-01T12:00:00Z',
    },
  },
};
