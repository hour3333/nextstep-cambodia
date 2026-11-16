// Pages "advanced mode" worker: forward every request to the app Worker (service binding APP).
export default {
  fetch(request, env) {
    return env.APP.fetch(request);
  },
};
