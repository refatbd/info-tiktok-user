const http = require('http');
const fs = require('fs');
const path = require('path');
const tiktokHandler = require('./api/tiktok');

const PORT = process.env.PORT || 3000;

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
    // Parse URL modern way (no DEP0169 deprecation warning)
    const host = req.headers.host || `localhost:${PORT}`;
    const parsedUrl = new URL(req.url, `http://${host}`);
    const pathname = parsedUrl.pathname;

    // Set CORS headers for global API access
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // Handle OPTIONS preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    // Handle TikTok API route
    if (pathname === '/tiktok' || pathname === '/api/tiktok') {
        const query = Object.fromEntries(parsedUrl.searchParams.entries());
        const customReq = {
            query: query,
            headers: req.headers
        };

        const customRes = {
            statusCode: 200,
            headers: {},
            setHeader(name, val) {
                this.headers[name] = val;
            },
            status(code) {
                this.statusCode = code;
                return this;
            },
            json(data) {
                res.writeHead(this.statusCode, {
                    'Content-Type': 'application/json; charset=utf-8',
                    'Access-Control-Allow-Origin': '*',
                    ...this.headers
                });
                res.end(JSON.stringify(data));
            }
        };

        return tiktokHandler(customReq, customRes);
    }

    // Serve static files with path traversal security
    const safePathname = pathname === '/' ? '/index.html' : pathname;
    const filePath = path.normalize(path.join(__dirname, safePathname));

    // Security check: ensure path is within project root
    if (!filePath.startsWith(__dirname)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('403 Forbidden');
        return;
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('404 Not Found');
            return;
        }

        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';

        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
});

server.listen(PORT, () => {
    console.log(`TikTok Inspector server is running at http://localhost:${PORT}`);
});
