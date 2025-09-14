#!/bin/bash

# Local deployment script for the Database Credentials Manager Docker image

# Check if Docker is installed
if ! command -v docker &> /dev/null
then
    echo "Docker is not installed. Please install Docker to continue."
    exit 1
fi

# Set variables
IMAGE_NAME="db-credentials-manager"
TAG="latest"
CONTAINER_NAME="db-credentials-manager"

# Build the Docker image
echo "Building Docker image..."
docker build -t $IMAGE_NAME:$TAG .

# Check if build was successful
if [ $? -ne 0 ]; then
    echo "Docker build failed!"
    exit 1
fi

echo "Docker image built successfully!"

# Stop and remove existing container if it exists
echo "Checking for existing container..."
if [ "$(docker ps -aq -f name=$CONTAINER_NAME)" ]; then
    echo "Stopping existing container..."
    docker stop $CONTAINER_NAME
    echo "Removing existing container..."
    docker rm $CONTAINER_NAME
fi

# Run the container on port 8080 instead of 6666
echo "Starting container on port 8080..."
docker run -d -p 8080:6666 --name $CONTAINER_NAME $IMAGE_NAME:$TAG

# Check if container started successfully
if [ $? -ne 0 ]; then
    echo "Failed to start container!"
    exit 1
fi

echo "Container started successfully!"
echo "Access the Database Credentials Manager at: http://localhost:8080"