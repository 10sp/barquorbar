#!/bin/bash

# Build and push script for the Database Credentials Manager Docker image

# Check if Docker is installed
if ! command -v docker &> /dev/null
then
    echo "Docker is not installed. Please install Docker to continue."
    exit 1
fi

# Set variables - UPDATE THESE WITH YOUR ACTUAL REGISTRY DETAILS
IMAGE_NAME="db-credentials-manager"
REGISTRY="your-registry"  # Replace with your Docker registry (e.g., docker.io, gcr.io, quay.io)
REPOSITORY="your-repo"    # Replace with your repository name
TAG="latest"              # Replace with your desired tag

# Example configurations:
# For Docker Hub: REGISTRY="docker.io" and REPOSITORY="yourusername/your-repo-name"
# For Google Container Registry: REGISTRY="gcr.io" and REPOSITORY="your-project-id/your-repo-name"
# For AWS ECR: REGISTRY="123456789012.dkr.ecr.us-east-1.amazonaws.com" and REPOSITORY="your-repo-name"

# Check if default values are still set
if [ "$REGISTRY" = "your-registry" ] || [ "$REPOSITORY" = "your-repo" ]; then
    echo "ERROR: You must update the REGISTRY and REPOSITORY variables in this script with your actual registry details."
    echo "Examples:"
    echo "  For Docker Hub: REGISTRY=\"docker.io\" and REPOSITORY=\"yourusername/your-repo-name\""
    echo "  For Google Container Registry: REGISTRY=\"gcr.io\" and REPOSITORY=\"your-project-id/your-repo-name\""
    echo "  For AWS ECR: REGISTRY=\"123456789012.dkr.ecr.us-east-1.amazonaws.com\" and REPOSITORY=\"your-repo-name\""
    exit 1
fi

# Build the Docker image
echo "Building Docker image..."
docker build -t $IMAGE_NAME:$TAG .

# Check if build was successful
if [ $? -ne 0 ]; then
    echo "Docker build failed!"
    exit 1
fi

echo "Docker image built successfully!"

# Tag the image for the registry
echo "Tagging image for registry..."
docker tag $IMAGE_NAME:$TAG $REGISTRY/$REPOSITORY:$TAG

# Check if tagging was successful
if [ $? -ne 0 ]; then
    echo "Failed to tag image!"
    exit 1
fi

echo "Image tagged successfully!"

# Push the image to the registry
echo "Pushing image to registry..."
docker push $REGISTRY/$REPOSITORY:$TAG

# Check if push was successful
if [ $? -ne 0 ]; then
    echo "Failed to push image to registry!"
    echo "Make sure you're authenticated with your registry and have proper permissions."
    exit 1
fi

echo "Image pushed to registry successfully!"
echo "Image is now available at: $REGISTRY/$REPOSITORY:$TAG"