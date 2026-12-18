const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');

const baseUrl = process.env.API_BASE_URL || 'http://localhost:3000/api/users';
const email = `api-test-${randomUUID()}@example.com`;
let userId;

async function request(path = '', options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  const body = response.status === 204 ? null : await response.json();
  return { response, body };
}

async function run() {
  try {
    let result = await request('', {
      method: 'POST',
      body: JSON.stringify({ name: 'API Test User', email, password: 'test-password-123' })
    });
    assert.equal(result.response.status, 201);
    assert.equal(result.body.user.email, email);
    assert.equal(Object.hasOwn(result.body.user, 'password'), false);
    userId = result.body.user.id;

    result = await request('');
    assert.equal(result.response.status, 200);
    assert.ok(result.body.users.some((user) => user.id === userId));

    result = await request(`/${userId}`);
    assert.equal(result.response.status, 200);
    assert.equal(result.body.user.id, userId);

    result = await request(`/${userId}`, {
      method: 'PUT',
      body: JSON.stringify({ name: 'Updated API Test User', status: 'inactive' })
    });
    assert.equal(result.response.status, 200);
    assert.equal(result.body.user.name, 'Updated API Test User');
    assert.equal(result.body.user.status, 'inactive');

    result = await request('', {
      method: 'POST',
      body: JSON.stringify({ name: 'Duplicate User', email, password: 'test-password-123' })
    });
    assert.equal(result.response.status, 409);

    result = await request('', {
      method: 'POST',
      body: JSON.stringify({ name: '', email: 'not-an-email', password: 'short' })
    });
    assert.equal(result.response.status, 400);

    result = await request('/not-a-number');
    assert.equal(result.response.status, 400);

    result = await request('/2147483647');
    assert.equal(result.response.status, 404);

    result = await request(`/${userId}`, { method: 'DELETE' });
    assert.equal(result.response.status, 200);
    userId = undefined;

    result = await request('/2147483647', { method: 'DELETE' });
    assert.equal(result.response.status, 404);

    console.log('API integration tests passed.');
  } finally {
    if (userId) {
      await request(`/${userId}`, { method: 'DELETE' });
    }
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
