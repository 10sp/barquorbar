// Database configuration data
const databaseConfig = {
  "relational_databases": {
    "mysql": {
      "image": "mysql:8.0",
      "container_name": "mysql_db",
      "environment": {
        "MYSQL_ROOT_PASSWORD": "rootpassword",
        "MYSQL_DATABASE": "app_db",
        "MYSQL_USER": "app_user",
        "MYSQL_PASSWORD": "app_password"
      },
      "ports": ["3306:3306"],
      "volumes": [
        "./mysql_data:/var/lib/mysql",
        "./mysql_init:/docker-entrypoint-initdb.d"
      ],
      "command": "--default-authentication-plugin=mysql_native_password",
      "healthcheck": {
        "test": "mysqladmin ping -h localhost",
        "interval": "30s",
        "timeout": "10s",
        "retries": 3
      },
      "connection_info": {
        "host": "localhost",
        "port": "3306",
        "username": "app_user",
        "password": "app_password",
        "database": "app_db",
        "connection_string": "mysql://app_user:app_password@localhost:3306/app_db"
      }
    },
    "postgresql": {
      "image": "postgres:15",
      "container_name": "postgres_db",
      "environment": {
        "POSTGRES_DB": "app_db",
        "POSTGRES_USER": "app_user",
        "POSTGRES_PASSWORD": "app_password",
        "PGDATA": "/var/lib/postgresql/data/pgdata"
      },
      "ports": ["5432:5432"],
      "volumes": [
        "./postgres_data:/var/lib/postgresql/data",
        "./postgres_init:/docker-entrypoint-initdb.d"
      ],
      "healthcheck": {
        "test": "pg_isready -U app_user -d app_db",
        "interval": "30s",
        "timeout": "10s",
        "retries": 3
      },
      "connection_info": {
        "host": "localhost",
        "port": "5432",
        "username": "app_user",
        "password": "app_password",
        "database": "app_db",
        "connection_string": "postgresql://app_user:app_password@localhost:5432/app_db"
      }
    },
    "mariadb": {
      "image": "mariadb:10.9",
      "container_name": "mariadb_db",
      "environment": {
        "MARIADB_ROOT_PASSWORD": "rootpassword",
        "MARIADB_DATABASE": "app_db",
        "MARIADB_USER": "app_user",
        "MARIADB_PASSWORD": "app_password"
      },
      "ports": ["3307:3306"],
      "volumes": ["./mariadb_data:/var/lib/mysql"],
      "healthcheck": {
        "test": "mysqladmin ping -h localhost",
        "interval": "30s",
        "timeout": "10s",
        "retries": 3
      },
      "connection_info": {
        "host": "localhost",
        "port": "3307",
        "username": "app_user",
        "password": "app_password",
        "database": "app_db",
        "connection_string": "mysql://app_user:app_password@localhost:3307/app_db"
      }
    },
    "oracle": {
      "image": "container-registry.oracle.com/database/express:21.3.0-xe",
      "container_name": "oracle_db",
      "environment": {
        "ORACLE_PWD": "OraclePassword123",
        "ORACLE_CHARACTERSET": "AL32UTF8"
      },
      "ports": ["1521:1521", "5500:5500"],
      "volumes": ["./oracle_data:/opt/oracle/oradata"],
      "shm_size": "1gb",
      "connection_info": {
        "host": "localhost",
        "port": "1521",
        "username": "app_user",
        "password": "app_password",
        "service": "XE",
        "connection_string": "oracle://app_user:app_password@localhost:1521/XE"
      }
    }
  },
  "nosql_databases": {
    "mongodb": {
      "image": "mongo:6.0",
      "container_name": "mongodb",
      "environment": {
        "MONGO_INITDB_ROOT_USERNAME": "admin",
        "MONGO_INITDB_ROOT_PASSWORD": "adminpassword",
        "MONGO_INITDB_DATABASE": "app_db"
      },
      "ports": ["27017:27017"],
      "volumes": [
        "./mongodb_data:/data/db",
        "./mongodb_init:/docker-entrypoint-initdb.d"
      ],
      "healthcheck": {
        "test": "echo 'db.runCommand(\"ping\").ok' | mongosh localhost:27017/test --quiet",
        "interval": "30s",
        "timeout": "10s",
        "retries": 3
      },
      "connection_info": {
        "host": "localhost",
        "port": "27017",
        "username": "admin",
        "password": "adminpassword",
        "database": "app_db",
        "connection_string": "mongodb://admin:adminpassword@localhost:27017/app_db"
      }
    },
    "cassandra": {
      "image": "cassandra:4.0",
      "container_name": "cassandra_db",
      "environment": {
        "CASSANDRA_CLUSTER_NAME": "TestCluster",
        "CASSANDRA_DC": "datacenter1",
        "CASSANDRA_RACK": "rack1",
        "CASSANDRA_ENDPOINT_SNITCH": "GossipingPropertyFileSnitch"
      },
      "ports": ["9042:9042"],
      "volumes": ["./cassandra_data:/var/lib/cassandra"],
      "healthcheck": {
        "test": "cqlsh -e 'describe keyspaces'",
        "interval": "30s",
        "timeout": "10s",
        "retries": 5
      },
      "connection_info": {
        "host": "localhost",
        "port": "9042",
        "keyspace": "system",
        "connection_string": "cassandra://localhost:9042"
      }
    },
    "couchdb": {
      "image": "couchdb:3.3",
      "container_name": "couchdb",
      "environment": {
        "COUCHDB_USER": "admin",
        "COUCHDB_PASSWORD": "adminpassword"
      },
      "ports": ["5984:5984"],
      "volumes": ["./couchdb_data:/opt/couchdb/data"],
      "connection_info": {
        "host": "localhost",
        "port": "5984",
        "username": "admin",
        "password": "adminpassword",
        "connection_string": "http://admin:adminpassword@localhost:5984"
      }
    }
  },
  "in_memory_databases": {
    "redis": {
      "image": "redis:7.0-alpine",
      "container_name": "redis_db",
      "ports": ["6379:6379"],
      "volumes": ["./redis_data:/data"],
      "command": "redis-server --appendonly yes --requirepass redispassword",
      "healthcheck": {
        "test": "redis-cli -a redispassword ping",
        "interval": "30s",
        "timeout": "10s",
        "retries": 3
      },
      "connection_info": {
        "host": "localhost",
        "port": "6379",
        "password": "redispassword",
        "connection_string": "redis://:redispassword@localhost:6379"
      }
    },
    "memcached": {
      "image": "memcached:1.6-alpine",
      "container_name": "memcached_db",
      "ports": ["11211:11211"],
      "command": "memcached -m 64",
      "connection_info": {
        "host": "localhost",
        "port": "11211",
        "connection_string": "memcached://localhost:11211"
      }
    }
  },
  "search_databases": {
    "elasticsearch": {
      "image": "elasticsearch:8.8.0",
      "container_name": "elasticsearch",
      "environment": {
        "discovery.type": "single-node",
        "ES_JAVA_OPTS": "-Xms1g -Xmx1g",
        "xpack.security.enabled": "false"
      },
      "ports": ["9200:9200", "9300:9300"],
      "volumes": ["./elasticsearch_data:/usr/share/elasticsearch/data"],
      "connection_info": {
        "host": "localhost",
        "port": "9200",
        "connection_string": "http://localhost:9200"
      }
    },
    "opensearch": {
      "image": "opensearchproject/opensearch:2.8.0",
      "container_name": "opensearch",
      "environment": {
        "discovery.type": "single-node",
        "OPENSEARCH_JAVA_OPTS": "-Xms1g -Xmx1g",
        "DISABLE_SECURITY_PLUGIN": "true"
      },
      "ports": ["9201:9200", "9600:9600"],
      "volumes": ["./opensearch_data:/usr/share/opensearch/data"],
      "connection_info": {
        "host": "localhost",
        "port": "9201",
        "connection_string": "http://localhost:9201"
      }
    }
  },
  "graph_databases": {
    "neo4j": {
      "image": "neo4j:5.9",
      "container_name": "neo4j_db",
      "environment": {
        "NEO4J_AUTH": "neo4j/neo4jpassword",
        "NEO4J_PLUGINS": "[\"apoc\"]"
      },
      "ports": ["7474:7474", "7687:7687"],
      "volumes": [
        "./neo4j_data:/data",
        "./neo4j_logs:/logs",
        "./neo4j_plugins:/plugins"
      ],
      "connection_info": {
        "host": "localhost",
        "port": "7687",
        "username": "neo4j",
        "password": "neo4jpassword",
        "browser_url": "http://localhost:7474",
        "connection_string": "bolt://neo4j:neo4jpassword@localhost:7687"
      }
    }
  },
  "time_series_databases": {
    "influxdb": {
      "image": "influxdb:2.7",
      "container_name": "influxdb",
      "environment": {
        "INFLUXDB_DB": "mydb",
        "INFLUXDB_ADMIN_USER": "admin",
        "INFLUXDB_ADMIN_PASSWORD": "adminpassword",
        "INFLUXDB_USER": "user",
        "INFLUXDB_USER_PASSWORD": "userpassword"
      },
      "ports": ["8086:8086"],
      "volumes": ["./influxdb_data:/var/lib/influxdb2"],
      "connection_info": {
        "host": "localhost",
        "port": "8086",
        "username": "admin",
        "password": "adminpassword",
        "connection_string": "http://admin:adminpassword@localhost:8086"
      }
    },
    "prometheus": {
      "image": "prom/prometheus:v2.44.0",
      "container_name": "prometheus",
      "ports": ["9090:9090"],
      "volumes": [
        "./prometheus_config:/etc/prometheus",
        "./prometheus_data:/prometheus"
      ],
      "command": "--config.file=/etc/prometheus/prometheus.yml --storage.tsdb.path=/prometheus",
      "connection_info": {
        "host": "localhost",
        "port": "9090",
        "connection_string": "http://localhost:9090"
      }
    }
  }
};

// Database icons mapping
const dbIcons = {
  'mysql': '🐬',
  'postgresql': '🐘',
  'mariadb': '🐬',
  'oracle': '🔮',
  'mongodb': '🍃',
  'cassandra': '📝',
  'couchdb': '🛋️',
  'redis': '🧠',
  'memcached': '💾',
  'elasticsearch': '🔍',
  'opensearch': '🔎',
  'neo4j': '🔗',
  'influxdb': '📈',
  'prometheus': '📊'
};

// Database display names
const dbNames = {
  'mysql': 'MySQL',
  'postgresql': 'PostgreSQL',
  'mariadb': 'MariaDB',
  'oracle': 'Oracle',
  'mongodb': 'MongoDB',
  'cassandra': 'Cassandra',
  'couchdb': 'CouchDB',
  'redis': 'Redis',
  'memcached': 'Memcached',
  'elasticsearch': 'Elasticsearch',
  'opensearch': 'OpenSearch',
  'neo4j': 'Neo4j',
  'influxdb': 'InfluxDB',
  'prometheus': 'Prometheus'
};

// Function to copy text to clipboard
function copyToClipboard(text, button) {
  navigator.clipboard.writeText(text).then(() => {
    // Show feedback
    const originalText = button.textContent;
    button.textContent = 'Copied!';
    button.classList.add('copied');
    
    // Show notification
    const notification = document.getElementById('notification');
    notification.classList.add('show');
    
    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove('copied');
      notification.classList.remove('show');
    }, 2000);
  }).catch(err => {
    console.error('Failed to copy: ', err);
  });
}

// Function to generate environment variables string
function generateEnvVars(envObj) {
  if (!envObj) return '';
  
  return Object.entries(envObj)
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');
}

// Function to create a database card
function createDatabaseCard(dbKey, dbData, category) {
  const card = document.createElement('div');
  card.className = 'database-card';
  
  // Get database name and icon
  const dbName = dbNames[dbKey] || dbKey;
  const dbIcon = dbIcons[dbKey] || '🗄️';
  
  // Create ports string
  const ports = dbData.ports ? dbData.ports.join(', ') : 'Not specified';
  
  // Generate environment variables for copying
  const envVarsString = generateEnvVars(dbData.environment);
  
  // Generate connection info if available
  let connectionInfoHtml = '';
  if (dbData.connection_info) {
    connectionInfoHtml = `
      <div class="connection-info">
        <h4>Connection Information:</h4>
        <div class="info-item">
          <span class="info-label">Host:</span>
          <span class="info-value">${dbData.connection_info.host || 'localhost'}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Port:</span>
          <span class="info-value">${dbData.connection_info.port || 'N/A'}</span>
        </div>
        ${dbData.connection_info.username ? `
        <div class="info-item">
          <span class="info-label">Username:</span>
          <span class="info-value">${dbData.connection_info.username}</span>
        </div>
        ` : ''}
        ${dbData.connection_info.password ? `
        <div class="info-item">
          <span class="info-label">Password:</span>
          <span class="info-value">${dbData.connection_info.password}</span>
        </div>
        ` : ''}
        ${dbData.connection_info.database ? `
        <div class="info-item">
          <span class="info-label">Database:</span>
          <span class="info-value">${dbData.connection_info.database}</span>
        </div>
        ` : ''}
        ${dbData.connection_info.connection_string ? `
        <div class="info-item">
          <span class="info-label">Connection String:</span>
          <span class="info-value connection-string">${dbData.connection_info.connection_string}</span>
          <button class="copy-btn" onclick="copyToClipboard('${dbData.connection_info.connection_string}', this)">Copy</button>
        </div>
        ` : ''}
        ${dbData.connection_info.browser_url ? `
        <div class="info-item">
          <span class="info-label">Browser URL:</span>
          <span class="info-value"><a href="${dbData.connection_info.browser_url}" target="_blank">${dbData.connection_info.browser_url}</a></span>
        </div>
        ` : ''}
      </div>
    `;
  }
  
  card.innerHTML = `
    <h3><span class="db-icon">${dbIcon}</span> ${dbName}</h3>
    <div class="database-info">
      <div class="info-item">
        <span class="info-label">Container Name:</span>
        <span class="info-value">${dbData.container_name || 'Not specified'}</span>
      </div>
      <div class="info-item">
        <span class="info-label">Image:</span>
        <span class="info-value">${dbData.image || 'Not specified'}</span>
      </div>
      <div class="info-item">
        <span class="info-label">Ports:</span>
        <span class="info-value">${ports}</span>
      </div>
      ${connectionInfoHtml}
      ${dbData.environment ? `
        <div class="env-vars">
          <h4>Environment Variables:</h4>
          <div class="env-list">
            ${Object.entries(dbData.environment).map(([key, value]) => `
              <div class="env-item">
                <span class="env-key">${key}</span>
                <span class="env-value">${value}</span>
              </div>
            `).join('')}
          </div>
          <button class="copy-btn" onclick="copyToClipboard(\`${envVarsString}\`, this)">Copy Env Vars</button>
        </div>
      ` : ''}
    </div>
  `;
  
  return card;
}

// Function to render all database cards
function renderDatabaseCards(filteredDatabases = null) {
  const container = document.getElementById('databaseList');
  container.innerHTML = '';
  
  const databasesToRender = filteredDatabases || databaseConfig;
  
  Object.entries(databasesToRender).forEach(([category, databases]) => {
    Object.entries(databases).forEach(([dbKey, dbData]) => {
      const card = createDatabaseCard(dbKey, dbData, category);
      container.appendChild(card);
    });
  });
}

// Function to filter databases based on search term and category
function filterDatabases(searchTerm = '', category = 'all') {
  const filtered = {};
  
  Object.entries(databaseConfig).forEach(([cat, databases]) => {
    // If category filter is applied and doesn't match, skip
    if (category !== 'all' && category !== cat) return;
    
    filtered[cat] = {};
    
    Object.entries(databases).forEach(([dbKey, dbData]) => {
      // If search term is provided, check if it matches database name or env vars
      if (searchTerm) {
        const dbName = dbNames[dbKey] || dbKey;
        const lowerSearch = searchTerm.toLowerCase();
        
        // Check if search term matches database name
        if (dbName.toLowerCase().includes(lowerSearch)) {
          filtered[cat][dbKey] = dbData;
          return;
        }
        
        // Check if search term matches any environment variable key or value
        if (dbData.environment) {
          const envMatch = Object.entries(dbData.environment).some(([key, value]) => {
            return key.toLowerCase().includes(lowerSearch) || 
                   value.toString().toLowerCase().includes(lowerSearch);
          });
          
          if (envMatch) {
            filtered[cat][dbKey] = dbData;
            return;
          }
        }
        
        // Check if search term matches image name
        if (dbData.image && dbData.image.toLowerCase().includes(lowerSearch)) {
          filtered[cat][dbKey] = dbData;
          return;
        }
      } else {
        // No search term, include all databases in this category
        filtered[cat][dbKey] = dbData;
      }
    });
    
    // Remove category if no databases match
    if (Object.keys(filtered[cat]).length === 0) {
      delete filtered[cat];
    }
  });
  
  return filtered;
}

// Function to fetch and display database health status
async function checkDatabaseHealth() {
  const healthStatusDiv = document.getElementById('healthStatus');
  const healthResultsDiv = document.getElementById('healthResults');
  
  // Show loading state
  healthStatusDiv.classList.remove('hidden');
  healthResultsDiv.innerHTML = '<p>Checking database health...</p>';
  
  try {
    const response = await fetch('/health-check');
    const healthData = await response.json();
    
    // Clear previous results
    healthResultsDiv.innerHTML = '';
    
    // Display health status for each database
    healthData.forEach(db => {
      const healthItem = document.createElement('div');
      healthItem.className = `health-item ${db.status}`;
      healthItem.innerHTML = `
        <div class="db-name">${db.name}</div>
        <div class="status">${db.status.toUpperCase()}</div>
      `;
      healthResultsDiv.appendChild(healthItem);
    });
  } catch (error) {
    healthResultsDiv.innerHTML = `<p>Error checking database health: ${error.message}</p>`;
  }
}

// Function to switch platform tabs
function switchPlatform(platform) {
  // Remove active class from all tabs and content
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.platform-content').forEach(content => content.classList.remove('active'));
  
  // Add active class to selected tab and content
  document.querySelector(`.tab-btn[data-platform="${platform}"]`).classList.add('active');
  document.getElementById(`${platform}-content`).classList.add('active');
}

// Event listeners for search and filter
document.addEventListener('DOMContentLoaded', () => {
  // Initial render
  renderDatabaseCards();
  
  // Search input event listener
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.trim();
    const category = document.getElementById('categoryFilter').value;
    const filtered = filterDatabases(searchTerm, category);
    renderDatabaseCards(filtered);
  });
  
  // Category filter event listener
  const categoryFilter = document.getElementById('categoryFilter');
  categoryFilter.addEventListener('change', () => {
    const searchTerm = searchInput.value.trim();
    const category = categoryFilter.value;
    const filtered = filterDatabases(searchTerm, category);
    renderDatabaseCards(filtered);
  });
  
  // Health check button event listener
  const healthCheckBtn = document.getElementById('healthCheckBtn');
  healthCheckBtn.addEventListener('click', checkDatabaseHealth);
  
  // Platform tab event listeners
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const platform = btn.getAttribute('data-platform');
      switchPlatform(platform);
    });
  });
});