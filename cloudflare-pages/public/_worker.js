// Pages "advanced mode" worker: forward every request to the app Worker (service binding APP).
const proxy = {
  fetch(request, env) {
    return env.APP.fetch(request);
  },
};

export default proxy;
