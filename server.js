import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname, join, normalize, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.env.PORT) || 8000;
const types = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.svg': 'image/svg+xml'
};

createServer(async (request, response) => {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = normalize(join(root, path.endsWith('/') ? path + 'index.html' : path));
    if (!file.startsWith(root.endsWith(sep) ? root : root + sep)) {
        response.writeHead(403).end('Forbidden');
        return;
    }
    try {
        const body = await readFile(file);
        response.writeHead(200, {'Content-Type': types[extname(file)] ?? 'application/octet-stream'});
        response.end(body);
    } catch {
        response.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'}).end('Not found');
    }
}).listen(port, () => {
    console.log(`Каталог аніме: http://localhost:${port}`);
});
