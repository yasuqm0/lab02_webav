const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url'); // Módulo para manejar la URL

const server = http.createServer((req, res) => {
    // Parseamos la URL para separar el archivo de los parámetros (ej: ?nombre=Juan)
    const parsedUrl = url.parse(req.url, true);
    let pathname = parsedUrl.pathname; 
    
    const publicDir = path.join(__dirname, 'public');
    let filePath = path.join(publicDir, pathname === '/' ? 'index.html' : pathname);

    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - Archivo no encontrado</h1>');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end('Error del servidor');
            }
        } else {
            const ext = path.extname(filePath);
            let contentType = 'text/html';
            switch (ext) {
                case '.js': contentType = 'text/javascript'; break;
                case '.css': contentType = 'text/css'; break;
                case '.json': contentType = 'application/json'; break;
                case '.png': contentType = 'image/png'; break;
                case '.jpg': contentType = 'image/jpeg'; break;
                case '.jpeg': contentType = 'image/jpeg'; break;
                case '.svg': contentType = 'image/svg+xml'; break;
            }
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor de EcoTech corriendo en http://localhost:${PORT}`);
});

/*
// Importar los módulos necesarios
const http = require('http');
const fs = require('fs');
const path = require('path');

// Crear el servidor HTTP
const server = http.createServer((req, res) => {
    // Definir la ruta base de los archivos estáticos (la carpeta public)
    const publicDir = path.join(__dirname, 'public');
    
    // Obtener la ruta del archivo solicitado
    // Si la ruta es '/', cargará 'index.html'
    let filePath = path.join(publicDir, req.url === '/' ? 'index.html' : req.url);

    // ==========================================
    // AQUÍ COMIENZA EL CÓDIGO DE LA PÁGINA 4
    // ==========================================
    // Lee el archivo solicitado y responde con su contenido
    fs.readFile(filePath, (err, content) => {
        if (err) {
            console.error('Error al leer el archivo:', err);
            if (err.code === 'ENOENT') {
                console.error('Archivo no encontrado:', filePath);
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('Archivo no encontrado');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end('Error del servidor');
            }
        } else {
            const ext = path.extname(filePath);
            let contentType = 'text/html';
            switch (ext) {
                case '.js':
                    contentType = 'text/javascript';
                    break;
                case '.css':
                    contentType = 'text/css';
                    break;
                case '.json':
                    contentType = 'application/json';
                    break;
                case '.png':
                    contentType = 'image/png';
                    break;
                case '.jpg':
                    contentType = 'image/jpeg';
                    break;
            }
            console.log('Sirviendo archivo:', filePath);
            
            // Archivo encontrado, envía el contenido como respuesta
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

// Definir el puerto
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
*/