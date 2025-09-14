# Database Credentials Manager with Docker Compose

This repository contains a web interface for managing database credentials, a Node.js server to serve the web interface, a Dockerfile to containerize the web interface, and a comprehensive Docker Compose file that includes all major database systems.

## Web Interface

The web interface allows you to:
- View all database credentials in one place
- Copy environment variables with a single click
- Search and filter databases by category

## Docker Compose Setup

The `docker-compose.yml` file includes configurations for 13 different database systems organized by category, plus a custom service for the web interface:

### Web Interface Service
- **Service Name**: db-credentials-manager
- **Image**: db-credentials-manager:latest (built from local Dockerfile)
- **Port**: 6666 (mapped to 8080 in local deployment)

### Relational Databases
- MySQL
- PostgreSQL
- MariaDB
- Oracle

### NoSQL Databases
- MongoDB
- Cassandra
- CouchDB

### In-Memory Databases
- Redis
- Memcached

### Search Databases
- Elasticsearch
- OpenSearch

### Graph Databases
- Neo4j

### Time Series Databases
- InfluxDB
- Prometheus

The `docker-compose.yml` file includes configurations for 13 different database systems organized by category:

## Running the Web Interface

You can run the web interface using either a simple HTTP server or the included Node.js server:

**Option 1: Using Python HTTP server**
```bash
python -m http.server 8000
```
Then open your browser to `http://localhost:8000`

**Option 2: Using Node.js server (runs on port 6666)**
```bash
node server.js
```
Then open your browser to `http://localhost:6666`

**Option 3: Using Docker (runs on port 8080)**
```bash
# Use the provided deployment script
.\deploy-local.ps1  # On Windows
# or
./deploy-local.sh   # On Unix/Linux/macOS
```
Then open your browser to `http://localhost:8080`

## Running the Databases

To start all databases:
```bash
docker-compose up -d
```

This will start all databases plus the web interface which will be available at `http://localhost:6666`.

To start specific databases only:
```bash
docker-compose up -d mysql_db postgres_db redis_db
```

To start specific databases plus the web interface:
```bash
docker-compose up -d mysql_db postgres_db redis_db db-credentials-manager
```

## Database Access Information

Each database is configured with the following:
- Standard ports as per database conventions
- Pre-configured environment variables for authentication
- Persistent data volumes
- Health checks where applicable

### Port Mappings

| Database      | Port(s)            |
|---------------|--------------------|
| MySQL         | 3306               |
| PostgreSQL    | 5432               |
| MariaDB       | 3307               |
| Oracle        | 1521, 5500         |
| MongoDB       | 27017              |
| Cassandra     | 9042               |
| CouchDB       | 5984               |
| Redis         | 6379               |
| Memcached     | 11211              |
| Elasticsearch | 9200, 9300         |
| OpenSearch    | 9201, 9600         |
| Neo4j         | 7474, 7687         |
| InfluxDB      | 8086               |
| Prometheus    | 9090               |

## Building and Pushing the Web Interface Image

The repository includes scripts to build and push the web interface Docker image to a registry:

1. **Build the image**:
   ```bash
   docker build -t db-credentials-manager:latest .
   ```

2. **Tag the image for your registry** (replace with your actual registry details):
   ```bash
   docker tag db-credentials-manager:latest your-registry/your-repo:tag
   ```

3. **Push the image to your registry**:
   ```bash
   docker push your-registry/your-repo:tag
   ```

Alternatively, you can use the provided scripts:
- On Unix/Linux/macOS: `./build-and-push.sh`
- On Windows: `.\build-and-push.ps1`

Before running these scripts, update the variables in the script files with your registry details.

If you just want to deploy locally without pushing to a registry, use the local deployment scripts:
- On Unix/Linux/macOS: `./deploy-local.sh`
- On Windows: `.\deploy-local.ps1`

## All-in-One Database Services Image

For advanced users who want to run multiple database services in a single container, we've provided an all-in-one Docker image that includes the most commonly used databases:

### Building the All-in-One Image

```bash
# On Unix/Linux/macOS
./build-all-in-one.sh

# On Windows
.\build-all-in-one.ps1
```

### Running the All-in-One Container

```bash
# On Unix/Linux/macOS
./run-all-in-one.sh

# On Windows
.\run-all-in-one.ps1
```

Or run manually:
```bash
docker run -d -p 8080:6666 -p 3306:3306 -p 5432:5432 -p 6379:6379 --name db-all-in-one db-services-all-in-one:latest
```

### Services Included

- MySQL (Port 3306)
- PostgreSQL (Port 5432)
- Redis (Port 6379)
- Web Interface (Port 6666, mapped to 8080)

### Accessing Services

- **Web Interface**: http://localhost:8081
- **MySQL**: localhost:3307
- **PostgreSQL**: localhost:5433
- **Redis**: localhost:6380

### Important Notes

1. **Resource Requirements**: This container requires significant system resources
2. **Not Recommended for Production**: This is intended for development/testing purposes only
3. **Size**: The image is approximately 1GB in size
4. **Limited Services**: Only the most common databases are included
5. **Configuration**: Default configurations are used; for production use, you would need to customize them

## Database Connectivity Testing

The Docker image now includes database client tools for testing connectivity:
- MySQL client
- PostgreSQL client
- Redis client
- MongoDB tools
- curl

When running with docker-compose, you can test connectivity to databases through the web interface endpoint:
`http://localhost:8080/test-databases`

## Data Persistence

All databases are configured with named volumes to ensure data persistence between container restarts. Volume names correspond to the database names (e.g., `mysql_data`, `postgres_data`, etc.).

## Security Notice

The credentials in this configuration are for development purposes only. For production use:
1. Change all passwords to strong, unique values
2. Use Docker secrets for sensitive information
3. Enable SSL/TLS where supported
4. Restrict network access with firewall rules

## Customization

To customize any database configuration:
1. Edit the relevant section in `docker-compose.yml`
2. Adjust environment variables as needed
3. Modify port mappings if necessary
4. Update volume mappings for different data locations

## Troubleshooting

If you encounter issues:
1. Ensure Docker and Docker Compose are properly installed
2. Check that the required ports are available on your system
3. Verify sufficient disk space for persistent volumes
4. Review container logs with `docker-compose logs <service_name>`