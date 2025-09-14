#!/bin/bash

# Comprehensive Database Connectivity Test Script
# Tests connectivity and basic operations for all databases in the setup

echo "🚀 Starting comprehensive database connectivity tests..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test counter
PASSED=0
FAILED=0

# Function to run a test
run_test() {
    local name=$1
    local command=$2
    local expected=$3
    
    echo -e "\n🧪 Testing ${BLUE}${name}${NC}..."
    
    # Run the command with timeout
    output=$(timeout 10s bash -c "$command" 2>&1)
    exit_code=$?
    
    if [ $exit_code -eq 0 ]; then
        if [ -z "$expected" ] || echo "$output" | grep -q "$expected"; then
            echo -e "   ${GREEN}✅ PASSED${NC} $name"
            ((PASSED++))
        else
            echo -e "   ${RED}❌ FAILED${NC} $name"
            echo "      Expected output to contain: $expected"
            echo "      Actual output: $output"
            ((FAILED++))
        fi
    else
        echo -e "   ${RED}❌ FAILED${NC} $name"
        echo "      Command failed with exit code: $exit_code"
        echo "      Error: $output"
        ((FAILED++))
    fi
}

# Start time
START_TIME=$(date +%s)

# MySQL Test
run_test "MySQL" \
    "mysql -h mysql_db -u app_user -papp_password -e 'SELECT 1;' app_db" \
    "1"

# PostgreSQL Test
run_test "PostgreSQL" \
    "pg_isready -h postgres_db -U app_user -d app_db" \
    ""

# MariaDB Test
run_test "MariaDB" \
    "mysql -h mariadb_db -u app_user -papp_password -e 'SELECT 1;' app_db" \
    "1"

# Oracle Test
run_test "Oracle" \
    "echo 'SELECT 1 FROM DUAL;' | sqlplus app_user/app_password@oracle_db:1521/XE" \
    "1"

# MongoDB Test
run_test "MongoDB" \
    "echo 'db.runCommand({ping: 1})' | mongosh mongodb://admin:adminpassword@mongodb:27017/admin --quiet" \
    "\"ok\": 1"

# Cassandra Test
run_test "Cassandra" \
    "cqlsh cassandra_db -e 'DESCRIBE KEYSPACES;'" \
    "system"

# CouchDB Test
run_test "CouchDB" \
    "curl -s -u admin:adminpassword http://couchdb:5984/" \
    "couchdb"

# Redis Test
run_test "Redis" \
    "redis-cli -h redis_db -a redispassword ping" \
    "PONG"

# Memcached Test
run_test "Memcached" \
    "echo 'version' | nc memcached_db 11211" \
    "VERSION"

# Elasticsearch Test
run_test "Elasticsearch" \
    "curl -s http://elasticsearch:9200/_cluster/health" \
    "green"

# OpenSearch Test
run_test "OpenSearch" \
    "curl -s http://opensearch:9200/_cluster/health" \
    "green"

# Neo4j Test
run_test "Neo4j" \
    "cypher-shell -u neo4j -p neo4jpassword -a neo4j_db:7687 'RETURN 1' --format plain" \
    "1"

# InfluxDB Test
run_test "InfluxDB" \
    "curl -s http://influxdb:8086/ping" \
    ""

# Prometheus Test
run_test "Prometheus" \
    "curl -s http://prometheus:9090/-/healthy" \
    "Prometheus Server is Healthy."

# End time and duration
END_TIME=$(date +%s)
DURATION=$((END_TIME - START_TIME))

# Summary
echo -e "\n${BLUE}============================================================${NC}"
echo -e "${BLUE}📊 TEST SUMMARY${NC}"
echo -e "${BLUE}============================================================${NC}"
echo -e "${GREEN}✅ Passed: $PASSED${NC}"
echo -e "${RED}❌ Failed: $FAILED${NC}"
echo -e "${YELLOW}⏱️  Duration: ${DURATION} seconds${NC}"
echo -e "${BLUE}============================================================${NC}"

# Exit with error code if any tests failed
if [ $FAILED -gt 0 ]; then
    exit 1
else
    exit 0
fi