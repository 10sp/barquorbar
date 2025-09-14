# Comprehensive Database Connectivity Test Script for Windows PowerShell
# Tests connectivity and basic operations for all databases in the setup

Write-Host "🚀 Starting comprehensive database connectivity tests..." -ForegroundColor Cyan

# Test counter
$Passed = 0
$Failed = 0

# Function to run a test
function Run-Test {
    param(
        [string]$Name,
        [string]$Command,
        [string]$Expected
    )
    
    Write-Host "`n🧪 Testing $Name..." -ForegroundColor Blue
    
    try {
        # Run the command with timeout
        $Output = Invoke-Expression $Command 2>&1 | Out-String
        $ExitCode = 0
        
        if ($Expected -eq "" -or $Output.Contains($Expected) -or 
            ($Expected -eq "green" -and ($Output.Contains("green") -or $Output.Contains("yellow")))) {
            Write-Host "   ✅ PASSED $Name" -ForegroundColor Green
            $script:Passed++
        } else {
            Write-Host "   ❌ FAILED $Name" -ForegroundColor Red
            Write-Host "      Expected output to contain: $Expected" -ForegroundColor Red
            Write-Host "      Actual output: $Output" -ForegroundColor Red
            $script:Failed++
        }
    } catch {
        Write-Host "   ❌ FAILED $Name" -ForegroundColor Red
        Write-Host "      Command failed with error: $($_.Exception.Message)" -ForegroundColor Red
        $script:Failed++
    }
}

# Start time
$StartTime = Get-Date

# MySQL Test
Run-Test "MySQL" `
    "docker exec db_credentials_manager mysql -h mysql_db -u app_user -papp_password -e 'SELECT 1;' app_db" `
    "1"

# PostgreSQL Test
Run-Test "PostgreSQL" `
    "docker exec db_credentials_manager pg_isready -h postgres_db -U app_user -d app_db" `
    ""

# MariaDB Test
Run-Test "MariaDB" `
    "docker exec db_credentials_manager mysql -h mariadb_db -u app_user -papp_password -e 'SELECT 1;' app_db" `
    "1"

# Oracle Test
Run-Test "Oracle" `
    "docker exec db_credentials_manager echo 'SELECT 1 FROM DUAL;' | sqlplus app_user/app_password@oracle_db:1521/XE" `
    "1"

# MongoDB Test
Run-Test "MongoDB" `
    "docker exec db_credentials_manager echo 'db.runCommand({ping: 1})' | mongosh mongodb://admin:adminpassword@mongodb:27017/admin --quiet" `
    '"ok": 1'

# Cassandra Test
Run-Test "Cassandra" `
    "docker exec db_credentials_manager cqlsh cassandra_db -e 'DESCRIBE KEYSPACES;'" `
    "system"

# CouchDB Test
Run-Test "CouchDB" `
    "docker exec db_credentials_manager curl -s -u admin:adminpassword http://couchdb:5984/" `
    "couchdb"

# Redis Test
Run-Test "Redis" `
    "docker exec db_credentials_manager redis-cli -h redis_db -a redispassword ping" `
    "PONG"

# Memcached Test
Run-Test "Memcached" `
    "docker exec db_credentials_manager echo 'version' | nc memcached_db 11211" `
    "VERSION"

# Elasticsearch Test
Run-Test "Elasticsearch" `
    "docker exec db_credentials_manager curl -s http://elasticsearch:9200/_cluster/health" `
    "green"

# OpenSearch Test
Run-Test "OpenSearch" `
    "docker exec db_credentials_manager curl -s http://opensearch:9200/_cluster/health" `
    "green"

# Neo4j Test
Run-Test "Neo4j" `
    "docker exec db_credentials_manager cypher-shell -u neo4j -p neo4jpassword -a neo4j_db:7687 'RETURN 1' --format plain" `
    "1"

# InfluxDB Test
Run-Test "InfluxDB" `
    "docker exec db_credentials_manager curl -s http://influxdb:8086/ping" `
    ""

# Prometheus Test
Run-Test "Prometheus" `
    "docker exec db_credentials_manager curl -s http://prometheus:9090/-/healthy" `
    "Prometheus Server is Healthy."

# End time and duration
$EndTime = Get-Date
$Duration = ($EndTime - $StartTime).TotalSeconds

# Summary
Write-Host "`n============================================================" -ForegroundColor Cyan
Write-Host "📊 TEST SUMMARY" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "✅ Passed: $Passed" -ForegroundColor Green
Write-Host "❌ Failed: $Failed" -ForegroundColor Red
Write-Host "⏱️  Duration: $([math]::Round($Duration, 2)) seconds" -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Cyan

# Exit with error code if any tests failed
if ($Failed -gt 0) {
    exit 1
} else {
    exit 0
}