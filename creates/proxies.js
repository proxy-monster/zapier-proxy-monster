const { BASE_URL } = require('../common');

const perform = async (z, bundle) => {
  const d = bundle.inputData;
  const params = { output: 'json' };
  for (const [key, value] of Object.entries({
    format: d.format,
    protocol: d.protocol,
    quantity: d.quantity,
    country: d.country,
    state: d.state,
    city: d.city,
    session: d.session,
    session_minutes: d.session_minutes,
  })) {
    if (value !== undefined && value !== null && value !== '') params[key] = value;
  }
  const response = await z.request({
    url: `${BASE_URL}/services/${encodeURIComponent(d.service_id)}/proxy-list`,
    params,
  });
  return { ...response.data, lines_text: response.data.lines.join('\n') };
};

module.exports = {
  key: 'proxies',
  noun: 'Proxy List',
  display: {
    label: 'Generate Proxies',
    description:
      'Generates proxy lines for a service, with country / state / city targeting and rotating or sticky sessions.',
  },
  operation: {
    inputFields: [
      { key: 'service_id', label: 'Service', required: true, dynamic: 'service.id.label' },
      {
        key: 'format',
        label: 'Format',
        choices: {
          host_port_user_pass: 'host:port:user:pass',
          user_pass_at_host_port: 'user:pass@host:port',
          url: 'scheme://user:pass@host:port',
          host_port: 'host:port (allowed-IP authentication)',
        },
        default: 'host_port_user_pass',
      },
      { key: 'protocol', label: 'Protocol', choices: ['http', 'https', 'socks5'], default: 'http' },
      { key: 'quantity', label: 'Number of Lines', type: 'integer', default: '10' },
      { key: 'country', label: 'Country', helpText: 'ISO code, e.g. US.' },
      { key: 'state', label: 'State', helpText: 'By name, e.g. california.' },
      { key: 'city', label: 'City', helpText: 'By name, e.g. new york.' },
      { key: 'session', label: 'Session', choices: { rotating: 'Rotating', sticky: 'Sticky' } },
      { key: 'session_minutes', label: 'Sticky Minutes', type: 'integer' },
    ],
    perform,
    sample: {
      service_id: 'svc_example',
      product: 'residential',
      format: 'host_port_user_pass',
      protocol: 'http',
      count: 1,
      lines: ['gw.example:10000:user:pass'],
      lines_text: 'gw.example:10000:user:pass',
      warnings: [],
    },
  },
};
