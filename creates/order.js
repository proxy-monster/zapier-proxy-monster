const crypto = require('crypto');
const { BASE_URL, orderSpecFields, buildSpec } = require('../common');

const perform = async (z, bundle) => {
  const d = bundle.inputData;
  const body = {
    ...buildSpec(d),
    ...(d.label ? { label: d.label } : {}),
    ...(d.external_ref ? { external_ref: d.external_ref } : {}),
    ...(d.auto_renew !== undefined && d.auto_renew !== '' ? { auto_renew: d.auto_renew === true || d.auto_renew === 'true' } : {}),
    ...(d.whitelist_ips && d.whitelist_ips.length ? { whitelist_ips: d.whitelist_ips } : {}),
  };
  const response = await z.request({
    url: `${BASE_URL}/orders`,
    method: 'POST',
    headers: { 'Idempotency-Key': d.idempotency_key || crypto.randomUUID() },
    body,
  });
  return response.data;
};

module.exports = {
  key: 'order',
  noun: 'Order',
  display: {
    label: 'Create Order',
    description: 'Buys proxies, paid from your proxy.monster balance (token scope `orders`).',
  },
  operation: {
    inputFields: [
      ...orderSpecFields,
      { key: 'label', label: 'Label', helpText: 'Your name for the service.' },
      { key: 'external_ref', label: 'External Reference', helpText: "Your own reference, e.g. your customer's order ID." },
      { key: 'auto_renew', label: 'Auto Renew', type: 'boolean' },
      { key: 'whitelist_ips', label: 'Allowed IPs', list: true, helpText: 'IPs or CIDR ranges allowed without a password.' },
      {
        key: 'idempotency_key',
        label: 'Idempotency Key',
        helpText: 'Retrying with the same key never buys twice. Map a unique value from the trigger (e.g. your order ID).',
      },
    ],
    perform,
    sample: {
      id: 'ord_example',
      number: 1042,
      status: 'paid',
      fulfilment: 'delivered',
      total: { amount_cents: 1250, currency: 'USD' },
    },
  },
};
