import type { Plugin, Connect } from 'vite';
import type { IncomingMessage, ServerResponse } from 'node:http';
import healthHandler from './api/health.ts';
import agentsIndexHandler from './api/public/agents/index.ts';
import agentChatHandler from './api/public/agents/[agentId]/chat.ts';

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    req.on('data', (c: Buffer) => chunks.push(c));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

function makeRes(res: ServerResponse) {
  return {
    status(code: number) {
      res.statusCode = code;
      return {
        json(body: unknown) {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify(body));
        },
      };
    },
  };
}

function createApiMiddleware(): Connect.NextHandleFunction {
  return async (req, res, next) => {
    const urlStr = req.url || '/';
    const path = urlStr.split('?')[0];

    if (path === '/api/health') {
      healthHandler(req, makeRes(res));
      return;
    }

    if (path === '/api/public/agents') {
      agentsIndexHandler(req, makeRes(res));
      return;
    }

    const chatMatch = path.match(/^\/api\/public\/agents\/([^/]+)\/chat$/);
    if (chatMatch) {
      const agentId = decodeURIComponent(chatMatch[1]);
      const body = req.method === 'POST' ? await readJsonBody(req) : {};
      agentChatHandler(
        {
          method: req.method,
          query: { agentId },
          body,
          headers: req.headers as Record<string, string | string[] | undefined>,
        },
        makeRes(res)
      );
      return;
    }

    if (path.startsWith('/api/')) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ error: 'API route not found' }));
      return;
    }

    next();
  };
}

export function myWorldApiPlugin(): Plugin {
  const middleware = createApiMiddleware();
  return {
    name: 'my-world-local-api',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}
