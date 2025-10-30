// Database configuration data - will be loaded from API
let databaseConfig = {};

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
  'prometheus': '📊',
  'pinecone': '🌲',
  'weaviate': '🧠',
  'qdrant': '📍',
  'chromadb': '🌈',
  'sqlserver': '🪟',
  'db2': '💼',
  'dynamodb': '⚡',
  'cosmosdb': '🌌',
  'etcd': '🔑',
  'solr': '🌞',
  'arangodb': '🕸️',
  'tigergraph': '🐅',
  'timescaledb': '⏰',
  'milvus': '🐄',
  'cockroachdb': '🪳',
  'firebase': '🔥'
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
  'prometheus': 'Prometheus',
  'pinecone': 'Pinecone',
  'weaviate': 'Weaviate',
  'qdrant': 'Qdrant',
  'chromadb': 'ChromaDB',
  'sqlserver': 'SQL Server',
  'db2': 'IBM DB2',
  'dynamodb': 'DynamoDB',
  'cosmosdb': 'CosmosDB',
  'etcd': 'etcd',
  'solr': 'Apache Solr',
  'arangodb': 'ArangoDB',
  'tigergraph': 'TigerGraph',
  'timescaledb': 'TimescaleDB',
  'milvus': 'Milvus',
  'cockroachdb': 'CockroachDB',
  'firebase': 'Firebase'
};

// Function to load database configurations from API
async function loadDatabaseConfig() {
  try {
    const response = await fetch('/api/databases');
    databaseConfig = await response.json();
    renderDatabaseCards();
  } catch (error) {
    console.error('Error loading database configurations:', error);
  }
}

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

// Function to copy all credentials for a database
function copyAllCredentials(dbData, button) {
  let credentialsText = '';
  
  // Add connection string if available
  if (dbData.connection_info && dbData.connection_info.connection_string) {
    credentialsText += `Connection String: ${dbData.connection_info.connection_string}\n`;
  }
  
  // Add host and port
  if (dbData.connection_info) {
    if (dbData.connection_info.host) {
      credentialsText += `Host: ${dbData.connection_info.host}\n`;
    }
    if (dbData.connection_info.port) {
      credentialsText += `Port: ${dbData.connection_info.port}\n`;
    }
  }
  
  // Add username and password if available
  if (dbData.connection_info) {
    if (dbData.connection_info.username) {
      credentialsText += `Username: ${dbData.connection_info.username}\n`;
    }
    if (dbData.connection_info.password) {
      credentialsText += `Password: ${dbData.connection_info.password}\n`;
    }
    if (dbData.connection_info.database) {
      credentialsText += `Database: ${dbData.connection_info.database}\n`;
    }
  }
  
  // Add environment variables
  if (dbData.environment) {
    credentialsText += '\nEnvironment Variables:\n';
    Object.entries(dbData.environment).forEach(([key, value]) => {
      credentialsText += `${key}=${value}\n`;
    });
  }
  
  // Add container name and image
  if (dbData.container_name) {
    credentialsText += `\nContainer Name: ${dbData.container_name}\n`;
  }
  if (dbData.image) {
    credentialsText += `Docker Image: ${dbData.image}\n`;
  }
  
  // Copy to clipboard
  copyToClipboard(credentialsText, button);
}

// Function to copy environment variables
function copyEnvVars(envObj, button) {
  const envVarsString = generateEnvVars(envObj);
  copyToClipboard(envVarsString, button);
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
  
  // Add CRUD buttons
  const crudButtons = `
    <div class="crud-buttons">
      <button class="edit-btn" onclick="editDatabase('${category}', '${dbKey}')">Edit</button>
      <button class="delete-btn" onclick="deleteDatabase('${category}', '${dbKey}')">Delete</button>
    </div>
  `;
  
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
          <button class="copy-btn" onclick="copyEnvVars(${JSON.stringify(dbData.environment)}, this)">Copy Env Vars</button>
        </div>
      ` : ''}
      <button class="copy-btn" onclick="copyAllCredentials(${JSON.stringify(dbData)}, this)">Copy All Credentials</button>
      ${crudButtons}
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

// Function to show add database form
function showAddDatabaseForm() {
  // Create form HTML
  const formHtml = `
    <div class="modal" id="addDatabaseModal">
      <div class="modal-content">
        <span class="close" onclick="closeModal()">&times;</span>
        <h2>Add New Database</h2>
        <form id="addDatabaseForm">
          <div class="form-group">
            <label for="category">Category:</label>
            <select id="category" required>
              <option value="relational_databases">Relational Databases</option>
              <option value="nosql_databases">NoSQL Databases</option>
              <option value="in_memory_databases">In-Memory Databases</option>
              <option value="search_databases">Search Databases</option>
              <option value="graph_databases">Graph Databases</option>
              <option value="time_series_databases">Time Series Databases</option>
              <option value="vector_databases">Vector Databases</option>
            </select>
          </div>
          <div class="form-group">
            <label for="dbName">Database Name:</label>
            <input type="text" id="dbName" required>
          </div>
          <div class="form-group">
            <label for="image">Docker Image:</label>
            <input type="text" id="image" required>
          </div>
          <div class="form-group">
            <label for="containerName">Container Name:</label>
            <input type="text" id="containerName" required>
          </div>
          <div class="form-group">
            <label for="ports">Ports (comma separated):</label>
            <input type="text" id="ports" placeholder="3306:3306,33060:33060">
          </div>
          <div class="form-group">
            <label for="host">Host:</label>
            <input type="text" id="host" value="localhost">
          </div>
          <div class="form-group">
            <label for="port">Port:</label>
            <input type="text" id="port">
          </div>
          <div class="form-group">
            <label for="username">Username (optional):</label>
            <input type="text" id="username">
          </div>
          <div class="form-group">
            <label for="password">Password (optional):</label>
            <input type="password" id="password">
          </div>
          <div class="form-group">
            <label for="database">Database (optional):</label>
            <input type="text" id="database">
          </div>
          <button type="submit">Add Database</button>
        </form>
      </div>
    </div>
  `;
  
  // Add form to body
  document.body.insertAdjacentHTML('beforeend', formHtml);
  
  // Add event listener for form submission
  document.getElementById('addDatabaseForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form values
    const category = document.getElementById('category').value;
    const dbName = document.getElementById('dbName').value;
    const image = document.getElementById('image').value;
    const containerName = document.getElementById('containerName').value;
    const ports = document.getElementById('ports').value;
    const host = document.getElementById('host').value;
    const port = document.getElementById('port').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const database = document.getElementById('database').value;
    
    // Create config object
    const config = {
      image: image,
      container_name: containerName,
      ports: ports ? ports.split(',').map(p => p.trim()) : [],
      connection_info: {
        host: host,
        port: port
      }
    };
    
    // Add optional fields if provided
    if (username) config.connection_info.username = username;
    if (password) config.connection_info.password = password;
    if (database) config.connection_info.database = database;
    
    // Send request to API
    try {
      const response = await fetch('/api/databases', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ category, name: dbName, config })
      });
      
      if (response.ok) {
        closeModal();
        loadDatabaseConfig(); // Reload the database configurations
      } else {
        alert('Error adding database');
      }
    } catch (error) {
      console.error('Error adding database:', error);
      alert('Error adding database');
    }
  });
}

// Function to edit a database
async function editDatabase(category, dbName) {
  // For simplicity, we'll just show an alert for now
  alert(`Edit functionality for ${dbName} in ${category} would be implemented here`);
}

// Function to delete a database
async function deleteDatabase(category, dbName) {
  if (confirm(`Are you sure you want to delete ${dbName}?`)) {
    try {
      const response = await fetch(`/api/databases/${category}/${dbName}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        loadDatabaseConfig(); // Reload the database configurations
      } else {
        alert('Error deleting database');
      }
    } catch (error) {
      console.error('Error deleting database:', error);
      alert('Error deleting database');
    }
  }
}

// Function to close modal
function closeModal() {
  const modal = document.getElementById('addDatabaseModal');
  if (modal) {
    modal.remove();
  }
}

// Event listeners for search and filter
document.addEventListener('DOMContentLoaded', () => {
  // Load database configurations
  loadDatabaseConfig();
  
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
  
  // Add database button event listener
  const addDatabaseBtn = document.getElementById('addDatabaseBtn');
  if (addDatabaseBtn) {
    addDatabaseBtn.addEventListener('click', showAddDatabaseForm);
  }
});