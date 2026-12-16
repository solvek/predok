// The bridge of a report page that runs as an MCP App (MCP Apps, extension io.modelcontextprotocol/ui).
// It speaks JSON-RPC 2.0 to the host over window.postMessage: ui/initialize, then ui/notifications/initialized;
// the data comes with ui/notifications/tool-input (the arguments of the tool call) or, failing that, with the
// tool result's _meta["predok/report"]. Links go out through ui/open-link, because the sandbox blocks navigation.
// The page gets `window.reportApp = { onData, openLink, waiting }`. No dependencies; inline, since a page may load nothing.
(function () {
  if (window.parent === window) return;
  var seq = 1,
    pending = {},
    listener = null,
    queued = null,
    got = false;
  function send(m) {
    window.parent.postMessage(Object.assign({ jsonrpc: "2.0" }, m), "*");
  }
  function request(method, params) {
    return new Promise(function (resolve, reject) {
      var id = seq++;
      pending[id] = { resolve: resolve, reject: reject };
      send({ id: id, method: method, params: params });
    });
  }
  function usable(d) {
    return d && d.data && Array.isArray(d.data.rows);
  }
  function deliver(d) {
    if (!usable(d)) return;
    got = true;
    if (listener) listener(d);
    else queued = d;
  }
  var handlers = {
    "ui/notifications/tool-input": function (p) {
      deliver(p.arguments);
    },
    "ui/notifications/tool-result": function (p) {
      var m = p._meta && p._meta["predok/report"];
      if (!got && m) deliver(m);
    },
  };
  window.addEventListener("message", function (e) {
    if (e.source !== window.parent) return;
    var m = e.data;
    if (!m || m.jsonrpc !== "2.0") return;
    if (m.method === undefined) {
      var p = pending[m.id];
      if (!p) return;
      delete pending[m.id];
      if (m.error) p.reject(m.error);
      else p.resolve(m.result);
      return;
    }
    var h = handlers[m.method];
    if (h) h(m.params || {});
    if (m.id !== undefined) {
      if (h || m.method === "ui/resource-teardown")
        send({ id: m.id, result: {} });
      else
        send({
          id: m.id,
          error: { code: -32601, message: "Method not found" },
        });
    }
  });
  window.reportApp = {
    waiting: "…",
    onData: function (cb) {
      listener = cb;
      if (queued) {
        var d = queued;
        queued = null;
        cb(d);
      }
    },
    openLink: function (url) {
      request("ui/open-link", { url: url }).catch(function () {});
    },
  };
  request("ui/initialize", {
    protocolVersion: "2026-01-26",
    appInfo: { name: "predok-report", version: "1.0.0" },
    appCapabilities: {},
  }).then(
    function () {
      send({ method: "ui/notifications/initialized" });
    },
    function () {},
  );
  // The height of the page goes to the host, so the iframe is as tall as the content (no inner scroll).
  var last = 0;
  function size() {
    var h = Math.ceil(document.body.getBoundingClientRect().height + 2 * 8);
    if (Math.abs(h - last) < 2) return;
    last = h;
    send({ method: "ui/notifications/size-changed", params: { height: h } });
  }
  if (typeof ResizeObserver === "function")
    new ResizeObserver(size).observe(document.body);
  // ChatGPT may also give the data through its own object when the host bridge is the older one.
  window.addEventListener("load", function () {
    var o = window.openai;
    if (o && !got)
      deliver(
        o.toolInput && o.toolInput.data
          ? o.toolInput
          : o.toolOutput &&
              o.toolOutput._meta &&
              o.toolOutput._meta["predok/report"],
      );
  });
})();
