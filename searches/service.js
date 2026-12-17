const { BASE_URL } = require('../common');

module.exports = {
  key: 'service',
  noun: 'Service',
  display: {
    label: 'Find Service',
    description: 'Finds a proxy service by ID or by your external reference.',
  },
  operation: {
    inputFields: [
      { key: 'id', label: 'Service', dynamic: 'service.id.label', helpText: 'Pick a service, or leave empty and search by external reference.' },
      { key: 'external_ref', label: 'External Reference' },
    ],
    perform: async (z, bundle) => {
      if (bundle.inputData.id) {
        const response = await z.request({
          url: `${BASE_URL}/services/${encodeURIComponent(bundle.inputData.id)}`,
          skipThrowForStatus: true,
        });
        if (response.status === 404) return [];
        response.throwForStatus();
        return [response.data];
      }
      const response = await z.request({
        url: `${BASE_URL}/services`,
        params: { external_ref: bundle.inputData.external_ref || '', limit: 10 },
      });
      return response.data.data;
    },
    sample: { id: 'svc_example', product: 'residential', status: 'active', external_ref: 'SO-1042' },
  },
};
