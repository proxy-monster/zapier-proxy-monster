const authentication = require('./authentication');
const serviceTrigger = require('./triggers/service');
const orderCreate = require('./creates/order');
const quoteCreate = require('./creates/quote');
const proxiesCreate = require('./creates/proxies');
const serviceSearch = require('./searches/service');

const addAuth = (request, z, bundle) => {
  if (bundle.authData.apiToken) {
    request.headers = { ...request.headers, Authorization: `Bearer ${bundle.authData.apiToken}` };
  }
  request.headers = { Accept: 'application/json', ...request.headers };
  return request;
};

const handleErrors = (response, z) => {
  if (response.status >= 400) {
    const error = response.json?.error ?? {};
    if (response.status === 401) throw new z.errors.RefreshAuthError(error.message || 'Invalid API token');
    throw new z.errors.Error(error.message || `HTTP ${response.status}`, error.code || 'api_error', response.status);
  }
  return response;
};

module.exports = {
  version: require('./package.json').version,
  platformVersion: require('zapier-platform-core').version,
  authentication,
  flags: { cleanInputData: false },
  beforeRequest: [addAuth],
  afterResponse: [handleErrors],
  triggers: { [serviceTrigger.key]: serviceTrigger },
  creates: {
    [orderCreate.key]: orderCreate,
    [quoteCreate.key]: quoteCreate,
    [proxiesCreate.key]: proxiesCreate,
  },
  searches: { [serviceSearch.key]: serviceSearch },
  searchOrCreates: {},
};
