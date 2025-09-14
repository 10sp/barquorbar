# Database Testing Scripts

This directory contains scripts to test the connectivity and functionality of all databases in the setup.

## Available Test Scripts

### Node.js Test Script
- **File**: `test-all-databases.js`
- **Description**: Comprehensive Node.js test script that checks connectivity to all databases
- **Usage**: 
  ```bash
  node test-all-databases.js
  ```
  or
  ```bash
  npm test
  ```

### Shell Script (Unix/Linux/macOS)
- **File**: `test-all-databases.sh`
- **Description**: Bash script for testing database connectivity on Unix-like systems
- **Usage**:
  ```bash
  ./test-all-databases.sh
  ```
  or
  ```bash
  npm run test:shell
  ```

### PowerShell Script (Windows)
- **File**: `test-all-databases.ps1`
- **Description**: PowerShell script for testing database connectivity on Windows
- **Usage**:
  ```powershell
  .\test-all-databases.ps1
  ```

## Running Tests in Docker

To run tests inside the Docker container:

```bash
npm run test:docker
```

## What the Tests Check

The test scripts verify connectivity and basic functionality for:
- MySQL
- PostgreSQL
- MariaDB
- Oracle
- MongoDB
- Cassandra
- CouchDB
- Redis
- Memcached
- Elasticsearch
- OpenSearch
- Neo4j
- InfluxDB
- Prometheus

Each test performs a simple operation to ensure the database is accessible and responding correctly.