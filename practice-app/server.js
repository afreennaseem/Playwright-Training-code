// A tiny practice server with NO external dependencies (only Node's built-in "http").
// It serves the practice form page and a small in-memory "users" REST API,
// so the tests work offline and never depend on a third-party website.
//
// Start it manually with:  node practice-app/server.js
// (Playwright also starts it automatically - see "webServer" in playwright.config.js)

import http from 'node:http';
import { readFile } from 'node:fs/promises';

const PORT = Number(process.env.PORT) || 3000;

// In-memory data. It resets every time the server restarts.
let users = [
  { id: 1, name: 'Afreen', job: 'QA Engineer' },
  { id: 2, name: 'Haris', job: 'Developer' },
];
let nextId = 3;

// Helper: send a JSON response with a status code.
function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(body === undefined ? '' : JSON.stringify(body));
}

// Helper: read and parse a JSON request body.
async function readJson(req) {
  let raw = '';
  for await (const chunk of req) raw += chunk;
  return raw ? JSON.parse(raw) : {};
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const match = url.pathname.match(/^\/api\/users\/(\d+)$/);

  try {
    // ----- Web page -----
    if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/form')) {
      const html = await readFile(new URL('./form.html', import.meta.url));
      res.writeHead(200, { 'Content-Type': 'text/html' });
      return res.end(html);
    }

    // ----- API -----
    // GET /api/users  -> list all users
    if (req.method === 'GET' && url.pathname === '/api/users') {
      return sendJson(res, 200, { total: users.length, data: users });
    }

    // POST /api/users -> create a user (name and job are required)
    if (req.method === 'POST' && url.pathname === '/api/users') {
      const body = await readJson(req);
      if (!body.name || !body.job) {
        return sendJson(res, 400, { error: 'name and job are required' });
      }
      const user = { id: nextId++, name: body.name, job: body.job };
      users.push(user);
      return sendJson(res, 201, user);
    }

    if (match) {
      const id = Number(match[1]);
      const user = users.find((u) => u.id === id);
      if (!user) return sendJson(res, 404, { error: `User ${id} not found` });

      // GET /api/users/:id -> one user
      if (req.method === 'GET') return sendJson(res, 200, user);

      // PUT /api/users/:id -> update a user
      if (req.method === 'PUT') {
        Object.assign(user, await readJson(req), { id });
        return sendJson(res, 200, user);
      }

      // DELETE /api/users/:id -> remove a user (204 = No Content)
      if (req.method === 'DELETE') {
        users = users.filter((u) => u.id !== id);
        return sendJson(res, 204);
      }
    }

    sendJson(res, 404, { error: 'Not found' });
  } catch (err) {
    sendJson(res, 400, { error: 'Bad request: ' + err.message });
  }
});

server.listen(PORT, () => console.log(`Practice app running at http://localhost:${PORT}`));
