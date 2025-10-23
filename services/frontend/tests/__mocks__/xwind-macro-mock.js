module.exports = new Proxy(function(){}, {
  apply() { return {}; },
  get() { return () => ({}); }
});
