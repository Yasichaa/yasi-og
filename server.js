const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const port = 3000;
const DB_FILE = './database.json';

// Ensure DB exists
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ 
        users: [{ 
            username: 'chroma_manager', 
            password: 'password123', 
            role: 'admin', 
            results: null, 
            created_at: new Date() 
        }] 
    }, null, 2));
}

const getDB = () => JSON.parse(fs.readFileSync(DB_FILE));
const saveDB = (data) => fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    // API Routes
    if (req.method === 'POST' && pathname === '/api/login') {
        let body = '';
        req.on('data', chunk => body += chunk.toString());
        req.on('end', () => {
            const { username, password } = JSON.parse(body);
            const db = getDB();
            let user = db.users.find(u => u.username === username);
            
            if (user) {
                // Check password for admin role
                if (user.role === 'admin' && user.password !== password) {
                    res.writeHead(401, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: false, message: 'Invalid credentials' }));
                    return;
                }
            } else {
                // Register new user
                user = { username, role: 'user', results: null, created_at: new Date() };
                db.users.push(user);
                saveDB(db);
            }
            
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: true, user }));
        });
        return;
    }

    if (req.method === 'POST' && pathname === '/api/save-results') {
        let body = '';
        req.on('data', chunk => body += chunk.toString());
        req.on('end', () => {
            const { username, results } = JSON.parse(body);
            const db = getDB();
            const user = db.users.find(u => u.username === username);
            if (user) {
                user.results = results;
                saveDB(db);
            }
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: true }));
        });
        return;
    }

    if (req.method === 'GET' && pathname === '/api/admin/stats') {
        const db = getDB();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(db.users.filter(u => u.role !== 'admin')));
        return;
    }

    // Static File Server
    let filePath = path.join(__dirname, pathname === '/' ? 'index.html' : pathname);
    const ext = path.extname(filePath).toLowerCase();
    
    const mimeTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
    };

    const contentType = mimeTypes[ext] || 'application/octet-stream';

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if(error.code == 'ENOENT') {
                res.writeHead(404);
                res.end('File not found');
            } else {
                res.writeHead(500);
                res.end('Server Error: ' + error.code);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(port, () => {
    console.log(`Chroma Native Server running at http://localhost:${port}`);
});
