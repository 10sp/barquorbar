#!/usr/bin/env node

/**
 * Comprehensive Database Connectivity Test Script
 * Tests connectivity and basic operations for all databases in the setup
 */

const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

// Test configurations for all databases
const databaseTests = [
  {
    name: 'MySQL',
    container: 'mysql_db',
    host: 'mysql_db',
    port: 3306,
    user: 'app_user',
    password: 'app_password',
    database: 'app_db',
    testCommand: 'mysql -h mysql_db -u app_user -papp_password -e "SELECT 1;" app_db',
    expectedOutput: '1'
  },
  {
    name: 'PostgreSQL',
    container: 'postgres_db',
    host: 'postgres_db',
    port: 5432,
    user: 'app_user',
    password: 'app_password',
    database: 'app_db',
    testCommand: 'pg_isready -h postgres_db -U app_user -d app_db',
    expectedOutput: ''
  },
  {
    name: 'MariaDB',
    container: 'mariadb_db',
    host: 'mariadb_db',
    port: 3306,
    user: 'app_user',
    password: 'app_password',
    database: 'app_db',
    testCommand: 'mysql -h mariadb_db -u app_user -papp_password -e "SELECT 1;" app_db',
    expectedOutput: '1'
  },
  {
    name: 'Oracle',
    container: 'oracle_db',
    host: 'oracle_db',
    port: 1521,
    user: 'app_user',
    password: 'app_password',
    service: 'XE',
    testCommand: 'echo "SELECT 1 FROM DUAL;" | sqlplus app_user/app_password@oracle_db:1521/XE',
    expectedOutput: '1'
  },
  {
    name: 'MongoDB',
    container: 'mongodb',
    host: 'mongodb',
    port: 27017,
    user: 'admin',
    password: 'adminpassword',
    database: 'admin',
    testCommand: 'echo "db.runCommand({ping: 1})" | mongosh mongodb://admin:adminpassword@mongodb:27017/admin --quiet',
    expectedOutput: '"ok": 1'
  },
  {
    name: 'Cassandra',
    container: 'cassandra_db',
    host: 'cassandra_db',
    port: 9042,
    testCommand: 'cqlsh cassandra_db -e "DESCRIBE KEYSPACES;"',
    expectedOutput: 'system'
  },
  {
    name: 'CouchDB',
    container: 'couchdb',
    host: 'couchdb',
    port: 5984,
    user: 'admin',
    password: 'adminpassword',
    testCommand: 'curl -s -u admin:adminpassword http://couchdb:5984/',
    expectedOutput: 'couchdb'
  },
  {
    name: 'Redis',
    container: 'redis_db',
    host: 'redis_db',
    port: 6379,
    password: 'redispassword',
    testCommand: 'redis-cli -h redis_db -a redispassword ping',
    expectedOutput: 'PONG'
  },
  {
    name: 'Memcached',
    container: 'memcached_db',
    host: 'memcached_db',
    port: 11211,
    testCommand: 'echo "version" | nc memcached_db 11211',
    expectedOutput: 'VERSION'
  },
  {
    name: 'Elasticsearch',
    container: 'elasticsearch',
    host: 'elasticsearch',
    port: 9200,
    testCommand: 'curl -s http://elasticsearch:9200/_cluster/health',
    expectedOutput: 'green'
  },
  {
    name: 'OpenSearch',
    container: 'opensearch',
    host: 'opensearch',
    port: 9200,
    testCommand: 'curl -s http://opensearch:9200/_cluster/health',
    expectedOutput: 'green'
  },
  {
    name: 'Neo4j',
    container: 'neo4j_db',
    host: 'neo4j_db',
    port: 7687,
    user: 'neo4j',
    password: 'neo4jpassword',
    testCommand: 'cypher-shell -u neo4j -p neo4jpassword -a neo4j_db:7687 "RETURN 1" --format plain',
    expectedOutput: '1'
  },
  {
    name: 'InfluxDB',
    container: 'influxdb',
    host: 'influxdb',
    port: 8086,
    testCommand: 'curl -s http://influxdb:8086/ping',
    expectedOutput: ''
  },
  {
    name: 'Prometheus',
    container: 'prometheus',
    host: 'prometheus',
    port: 9090,
    testCommand: 'curl -s http://prometheus:9090/-/healthy',
    expectedOutput: 'Prometheus Server is Healthy.'
  }
];

/**
 * Run a single database test
 * @param {Object} testConfig - Configuration for the test
 * @returns {Promise<Object>} Test result
 */
async function runDatabaseTest(testConfig) {
  console.log(`\n🧪 Testing ${testConfig.name}...`);
  
  try {
    // Execute the test command with a timeout
    const { stdout, stderr } = await execPromise(testConfig.testCommand, { timeout: 10000 });
    const output = stdout + stderr;
    
    // Check if the expected output is in the result
    const passed = testConfig.expectedOutput === '' || 
                   output.includes(testConfig.expectedOutput) || 
                   (testConfig.expectedOutput === 'green' && (output.includes('green') || output.includes('yellow')));
    
    return {
      name: testConfig.name,
      status: passed ? '✅ PASSED' : '❌ FAILED',
      output: output.trim(),
      error: null
    };
  } catch (error) {
    return {
      name: testConfig.name,
      status: '❌ FAILED',
      output: '',
      error: error.message
    };
  }
}

/**
 * Run all database tests
 */
async function runAllTests() {
  console.log('🚀 Starting comprehensive database connectivity tests...\n');
  
  const startTime = Date.now();
  const results = [];
  
  // Run tests sequentially to avoid overwhelming the system
  for (const testConfig of databaseTests) {
    const result = await runDatabaseTest(testConfig);
    results.push(result);
    console.log(`${result.status} ${result.name}`);
    if (result.error) {
      console.log(`   Error: ${result.error}`);
    }
  }
  
  const endTime = Date.now();
  const duration = ((endTime - startTime) / 1000).toFixed(2);
  
  // Display summary
  console.log('\n' + '='.repeat(60));
  console.log('📊 TEST SUMMARY');
  console.log('='.repeat(60));
  
  let passedCount = 0;
  let failedCount = 0;
  
  results.forEach(result => {
    console.log(`${result.status} ${result.name}`);
    if (result.status.includes('PASSED')) {
      passedCount++;
    } else {
      failedCount++;
    }
  });
  
  console.log('\n' + '='.repeat(60));
  console.log(`✅ Passed: ${passedCount}`);
  console.log(`❌ Failed: ${failedCount}`);
  console.log(`⏱️  Duration: ${duration} seconds`);
  console.log('='.repeat(60));
  
  // Return exit code based on test results
  process.exit(failedCount > 0 ? 1 : 0);
}

// Run the tests if this script is executed directly
if (require.main === module) {
  runAllTests().catch(error => {
    console.error('Unexpected error running tests:', error);
    process.exit(1);
  });
}

module.exports = { databaseTests, runDatabaseTest, runAllTests };