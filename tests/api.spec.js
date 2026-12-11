// API tests with Playwright's built-in "request" fixture - no browser needed.
// Run only this file with:  npx playwright test tests/api.spec.js
//
// The "request" fixture sends HTTP calls directly. Relative URLs like '/api/users'
// use the baseURL from playwright.config.js (http://localhost:3000).
import { test, expect } from '@playwright/test';

test.describe('Users API (local practice server)', () => {
  test('GET /api/users returns the list of users', async ({ request }) => {
    const response = await request.get('/api/users');

    // Status checks: ok() is true for any 2xx status, toBe(200) checks the exact code.
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    // Header check.
    expect(response.headers()['content-type']).toContain('application/json');

    // Body checks: response.json() parses the body into a JS object.
    const body = await response.json();
    expect(body.total).toBe(body.data.length);
    expect(body.data.length).toBeGreaterThanOrEqual(2);
    // toContainEqual checks that an array contains an object with exactly these fields.
    expect(body.data).toContainEqual({ id: 1, name: 'Afreen', job: 'QA Engineer' });
  });

  test('GET /api/users/:id returns a single user', async ({ request }) => {
    const response = await request.get('/api/users/2');
    await expect(response).toBeOK();

    const user = await response.json();
    // toMatchObject only checks the fields you list (extra fields are allowed).
    expect(user).toMatchObject({ id: 2, name: 'Haris' });
  });

  test('GET an unknown user returns 404 with an error message', async ({ request }) => {
    const response = await request.get('/api/users/999');

    expect(response.status()).toBe(404);
    expect(await response.json()).toEqual({ error: 'User 999 not found' });
  });

  test('POST /api/users creates a user', async ({ request }) => {
    // "data" is sent as a JSON body automatically.
    const response = await request.post('/api/users', {
      data: { name: 'Priyanka', job: 'Automation Tester' },
    });

    expect(response.status()).toBe(201); // 201 = Created
    const created = await response.json();
    expect(created.name).toBe('Priyanka');
    expect(created.job).toBe('Automation Tester');
    expect(typeof created.id).toBe('number'); // the server generated an id
  });

  test('POST without required fields returns 400', async ({ request }) => {
    const response = await request.post('/api/users', { data: { name: 'No Job' } });

    expect(response.status()).toBe(400); // 400 = Bad Request
    const body = await response.json();
    expect(body.error).toBe('name and job are required');
  });

  test('full CRUD flow: create, read, update, delete', async ({ request }) => {
    // 1. Create
    const createRes = await request.post('/api/users', {
      data: { name: 'Temp User', job: 'Intern' },
    });
    expect(createRes.status()).toBe(201);
    const { id } = await createRes.json(); // keep the id for the next steps

    // 2. Read
    const getRes = await request.get(`/api/users/${id}`);
    expect((await getRes.json()).name).toBe('Temp User');

    // 3. Update
    const putRes = await request.put(`/api/users/${id}`, { data: { job: 'SDET' } });
    expect(putRes.status()).toBe(200);
    expect(await putRes.json()).toEqual({ id, name: 'Temp User', job: 'SDET' });

    // 4. Delete (204 = No Content, so there is no body to check)
    const deleteRes = await request.delete(`/api/users/${id}`);
    expect(deleteRes.status()).toBe(204);

    // 5. Confirm it is really gone
    const afterDelete = await request.get(`/api/users/${id}`);
    expect(afterDelete.status()).toBe(404);
  });
});

test.describe('Public API example (GitHub)', () => {
  // A full URL ignores baseURL, so the same fixture can call any public API.
  // This needs internet access. GitHub allows 60 unauthenticated calls per hour.
  test('GET a public repository from the GitHub API', async ({ request }) => {
    const response = await request.get('https://api.github.com/repos/microsoft/playwright', {
      headers: { Accept: 'application/vnd.github+json' },
    });

    // If GitHub's rate limit is used up, skip instead of failing: the problem is
    // the network, not our test. test.skip(condition, reason) works inside a test.
    test.skip(
      response.status() === 403 && response.headers()['x-ratelimit-remaining'] === '0',
      'GitHub API rate limit reached - try again later'
    );
    await expect(response).toBeOK();

    const repo = await response.json();
    expect(repo.full_name).toBe('microsoft/playwright');
    expect(repo.private).toBe(false);
    expect(repo.stargazers_count).toBeGreaterThan(1000);
  });
});
