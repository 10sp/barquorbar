# Use the official Node.js runtime as the base image
FROM node:18-alpine

# Set the working directory in the container
WORKDIR /usr/src/app

# Install database client tools for connectivity testing
RUN apk add --no-cache \
    mysql-client \
    postgresql-client \
    redis \
    mongodb-tools \
    curl \
    bash \
    netcat-openbsd \
    python3

# Copy package.json and package-lock.json (if available)
COPY package*.json ./

# Install dependencies (if any)
# RUN npm install

# Copy the web files
COPY index.html styles.css script.js server.js ./

# Copy the test scripts
COPY scripts/test-all-databases.js scripts/test-all-databases.sh ./

# Make the shell script executable
RUN chmod +x scripts/test-all-databases.sh

# Expose the port that the server will run on
EXPOSE 6666

# Define the command to run the server
CMD ["npm", "start"]