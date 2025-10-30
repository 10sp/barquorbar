const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = 6667;
const DATABASES_FILE = path.join(__dirname, 'data', 'databases.json');

// MIME types for static files
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.woff': 'application/font-woff',
  '.ttf': 'application/font-ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.otf': 'application/font-otf',
  '.wasm': 'application/wasm'
};

// Function to read database configurations
const readDatabases = () => {
  try {
    const data = fs.readFileSync(DATABASES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading databases file:', error);
    return {};
  }
};

// Function to write database configurations
const writeDatabases = (databases) => {
  try {
    fs.writeFileSync(DATABASES_FILE, JSON.stringify(databases, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing databases file:', error);
    return false;
  }
};

// Function to serve static files
const serveStaticFile = (res, pathname) => {
  // Default to index.html if pathname is root
  if (pathname === '/') {
    pathname = '/index.html';
  }

  // Construct the file path
  const filePath = path.join(__dirname, pathname);
  
  // Get the file extension
  const extname = String(path.extname(filePath)).toLowerCase();
  const contentType = MIME_TYPES[extname] || 'application/octet-stream';

  // Read and serve the file
  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        // File not found
        fs.readFile(path.join(__dirname, 'index.html'), (err, content) => {
          if (err) {
            res.writeHead(500);
            res.end(`Server Error: ${err.code}`);
          } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(content, 'utf-8');
          }
        });
      } else {
        // Server error
        res.writeHead(500);
        res.end(`Server Error: ${error.code}`);
      }
    } else {
      // Success
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
};

// Function to test database connectivity
const testDatabaseConnectivity = (res) => {
  const tests = [
    {
      name: 'MySQL',
      command: 'mysql -h mysql_db -u app_user -papp_password -e "SELECT 1;" app_db 2>&1'
    },
    {
      name: 'PostgreSQL',
      command: 'pg_isready -h postgres_db -U app_user -d app_db 2>&1'
    },
    {
      name: 'Redis',
      command: 'redis-cli -h redis_db -a redispassword ping 2>&1'
    }
  ];

  let results = [];
  let completedTests = 0;

  const sendResponse = () => {
    if (completedTests === tests.length) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(results, null, 2));
    }
  };

  tests.forEach(test => {
    exec(test.command, (error, stdout, stderr) => {
      completedTests++;
      results.push({
        name: test.name,
        status: error ? 'failed' : 'success',
        output: stdout || stderr || 'No output',
        error: error ? error.message : null
      });
      sendResponse();
    });
  });
};

// Function to check health of all databases
const checkDatabaseHealth = (res) => {
  const healthChecks = [
    {
      name: 'MySQL',
      command: 'mysql -h mysql_db -u app_user -papp_password -e "SELECT 1;" app_db 2>&1'
    },
    {
      name: 'PostgreSQL',
      command: 'pg_isready -h postgres_db -U app_user -d app_db 2>&1'
    },
    {
      name: 'MariaDB',
      command: 'mysql -h mariadb_db -u app_user -papp_password -e "SELECT 1;" app_db 2>&1'
    },
    {
      name: 'Oracle',
      command: 'echo "SELECT 1 FROM DUAL;" | sqlplus app_user/app_password@oracle_db:1521/XE 2>&1'
    },
    {
      name: 'MongoDB',
      command: 'echo "db.runCommand({ping: 1})" | mongosh mongodb://admin:adminpassword@mongodb:27017/admin --quiet 2>&1'
    },
    {
      name: 'Cassandra',
      command: 'cqlsh cassandra_db -e "DESCRIBE KEYSPACES;" 2>&1'
    },
    {
      name: 'CouchDB',
      command: 'curl -s -u admin:adminpassword http://couchdb:5984/ 2>&1'
    },
    {
      name: 'Redis',
      command: 'redis-cli -h redis_db -a redispassword ping 2>&1'
    },
    {
      name: 'Memcached',
      command: 'echo "version" | nc memcached_db 11211 2>&1'
    },
    {
      name: 'Elasticsearch',
      command: 'curl -s http://elasticsearch:9200/_cluster/health 2>&1'
    },
    {
      name: 'OpenSearch',
      command: 'curl -s http://opensearch:9200/_cluster/health 2>&1'
    },
    {
      name: 'Neo4j',
      command: 'cypher-shell -u neo4j -p neo4jpassword -a neo4j_db:7687 "RETURN 1" 2>&1'
    },
    {
      name: 'InfluxDB',
      command: 'curl -s http://influxdb:8086/ping 2>&1'
    },
    {
      name: 'Prometheus',
      command: 'curl -s http://prometheus:9090/-/healthy 2>&1'
    },
    {
      name: 'Pinecone',
      command: 'curl -s http://pinecone_db:8080/ 2>&1'
    },
    {
      name: 'Weaviate',
      command: 'curl -s http://weaviate_db:8080/v1/meta 2>&1'
    },
    {
      name: 'Qdrant',
      command: 'curl -s http://qdrant_db:6333/ 2>&1'
    },
    {
      name: 'ChromaDB',
      command: 'curl -s http://chromadb:8000/api/v1/heartbeat 2>&1'
    }
  ];

  let results = [];
  let completedChecks = 0;

  const sendResponse = () => {
    if (completedChecks === healthChecks.length) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(results, null, 2));
    }
  };

  healthChecks.forEach(check => {
    exec(check.command, { timeout: 5000 }, (error, stdout, stderr) => {
      completedChecks++;
      results.push({
        name: check.name,
        status: error ? 'unhealthy' : 'healthy',
        output: stdout || stderr || 'No output',
        error: error ? error.message : null
      });
      sendResponse();
    });
  });
};

// Create the HTTP server
const server = http.createServer((req, res) => {
  // Log the request
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  
  // Handle database test endpoint
  if (req.url === '/test-databases' && req.method === 'GET') {
    testDatabaseConnectivity(res);
    return;
  }
  
  // Handle database health check endpoint
  if (req.url === '/health-check' && req.method === 'GET') {
    checkDatabaseHealth(res);
    return;
  }
  
  // Handle get all databases endpoint
  if (req.url === '/api/databases' && req.method === 'GET') {
    const databases = readDatabases();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(databases, null, 2));
    return;
  }
  
  // Handle get specific database endpoint
  if (req.url.startsWith('/api/databases/') && req.method === 'GET') {
    const urlParts = req.url.split('/');
    const category = urlParts[3];
    const dbName = urlParts[4];
    
    const databases = readDatabases();
    if (databases[category] && databases[category][dbName]) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(databases[category][dbName], null, 2));
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Database not found' }));
    }
    return;
  }
  
  // Handle create database endpoint
  if (req.url === '/api/databases' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const { category, name, config } = JSON.parse(body);
        const databases = readDatabases();
        
        if (!databases[category]) {
          databases[category] = {};
        }
        
        databases[category][name] = config;
        
        if (writeDatabases(databases)) {
          res.writeHead(201, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ message: 'Database created successfully' }));
        } else {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Failed to create database' }));
        }
      } catch (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }
  
  // Handle update database endpoint
  if (req.url.startsWith('/api/databases/') && req.method === 'PUT') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const { category, name, config } = JSON.parse(body);
        const databases = readDatabases();
        
        if (databases[category] && databases[category][name]) {
          databases[category][name] = config;
          
          if (writeDatabases(databases)) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Database updated successfully' }));
          } else {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Failed to update database' }));
          }
        } else {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Database not found' }));
        }
      } catch (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }
  
  // Handle delete database endpoint
  if (req.url.startsWith('/api/databases/') && req.method === 'DELETE') {
    const urlParts = req.url.split('/');
    const category = urlParts[3];
    const dbName = urlParts[4];
    
    const databases = readDatabases();
    if (databases[category] && databases[category][dbName]) {
      delete databases[category][dbName];
      
      if (writeDatabases(databases)) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Database deleted successfully' }));
      } else {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Failed to delete database' }));
      }
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Database not found' }));
    }
    return;
  }
  
  // Serve the static file
  serveStaticFile(res, req.url);
});

// Start the server
server.listen(PORT, () => {
  console.log(`Database Credentials Manager Server running at http://localhost:${PORT}/`);
  console.log(`For Docker deployment, the app will be accessible at http://localhost:8080`);
  console.log(`Database connectivity test endpoint: http://localhost:${PORT}/test-databases`);
  console.log(`Database health check endpoint: http://localhost:${PORT}/health-check`);
  console.log(`Database CRUD API endpoints:`);
  console.log(`  GET /api/databases - Get all databases`);
  console.log(`  GET /api/databases/:category/:name - Get specific database`);
  console.log(`  POST /api/databases - Create database`);
  console.log(`  PUT /api/databases/:category/:name - Update database`);
  console.log(`  DELETE /api/databases/:category/:name - Delete database`);
  console.log(`Press Ctrl+C to stop the server`);
});

// Handle server errors
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.log(`Port ${PORT} is already in use. Please close the application using that port or use a different port.`);
  } else {
    console.log(`Server error: ${error.code}`);
  }
});