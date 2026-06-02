const assert = require('assert');
const { helloHandler } = require('./index');

function makeRes() {
  let statusCode;
  const headers = {};
  let body = '';
  return {
    setHeader: (k, v) => { headers[k] = v; },
    end: (b) => { body += b || ''; },
    getStatus: () => statusCode,
    _getBody: () => body,
    // simulate writable methods
    write: (b) => { body += b; },
    // statusCode property setter
    set status(code) { statusCode = code; },
    get status() { return statusCode; }
  };
}

function makeReq() {
  return { method: 'GET', url: '/' };
}

// Run test
const req = makeReq();
const res = makeRes();

// Adapt handler to set statusCode via property
const wrappedRes = {
  setHeader: res.setHeader,
  end: res.end,
  write: res.write,
};

helloHandler(req, wrappedRes);

const output = res._getBody();
const parsed = JSON.parse(output);

assert.strictEqual(parsed.hello, 'world');
console.log('✓ example/hello test passed');
