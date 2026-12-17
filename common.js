const BASE_URL = 'https://dashboard.proxy.monster/api/v1';

const PRODUCTS = {
  residential: 'Residential (per GB)',
  unlimited: 'Unlimited residential (per speed)',
  isp: 'ISP (static residential)',
  datacenter: 'Datacenter (dedicated IPv4)',
  rotating_datacenter: 'Rotating datacenter',
  ipv6: 'IPv6',
};

const orderSpecFields = [
  { key: 'product', label: 'Product', required: true, choices: PRODUCTS, altersDynamicFields: false },
  { key: 'gb', label: 'Traffic (GB)', type: 'integer', helpText: '**Residential**: traffic in GB (never expires).' },
  { key: 'mbps', label: 'Speed (Mbps)', type: 'integer', helpText: '**Unlimited**: speed in Mbps.' },
  {
    key: 'days',
    label: 'Days',
    type: 'integer',
    helpText: '**Unlimited**: 1, 7, 30 or 60 (0 = 1 hour, 200 Mbps only). **Rotating datacenter**: 1, 7 or 30.',
  },
  { key: 'quantity', label: 'Number of IPs', type: 'integer', helpText: '**ISP / Datacenter**: number of IPs.' },
  {
    key: 'country',
    label: 'Country',
    helpText:
      '**ISP / Datacenter**: ISO code. ISP: DE, ES, FR, GB, HK, IL, IT, NL, PL, SG, UA, US. Datacenter: CA, DE, FR, GB, NL, US.',
  },
  { key: 'threads', label: 'Threads', type: 'integer', helpText: '**IPv6**: number of threads.' },
  { key: 'months', label: 'Months', type: 'integer', helpText: '**ISP** (1-24), **Datacenter / IPv6** (1-12). Default 1.' },
  { key: 'promo_code', label: 'Promo Code' },
];

const buildSpec = (data) => {
  const spec = {};
  for (const key of ['product', 'gb', 'mbps', 'days', 'quantity', 'country', 'threads', 'months', 'promo_code']) {
    const value = data[key];
    if (value === undefined || value === null || value === '') continue;
    spec[key] = ['gb', 'mbps', 'days', 'quantity', 'threads', 'months'].includes(key) ? Number(value) : value;
  }
  if (spec.country) spec.country = String(spec.country).toUpperCase();
  return spec;
};

const money = (m) => (m ? `${(m.amount_cents / 100).toFixed(2)} ${m.currency}` : null);

module.exports = { BASE_URL, PRODUCTS, orderSpecFields, buildSpec, money };
