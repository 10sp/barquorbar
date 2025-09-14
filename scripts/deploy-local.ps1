# Local deployment script for the Database Credentials Manager Docker image

# Check if Docker is installed
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Host "Docker is not installed. Please install Docker to continue." -ForegroundColor Red
    exit 1
}

# Set variables
$IMAGE_NAME = "db-credentials-manager"
$TAG = "latest"
$CONTAINER_NAME = "db-credentials-manager"

# Build the Docker image
Write-Host "Building Docker image..." -ForegroundColor Green
docker build -t "${IMAGE_NAME}:${TAG}" .

# Check if build was successful
if ($LASTEXITCODE -ne 0) {
    Write-Host "Docker build failed!" -ForegroundColor Red
    exit 1
}

Write-Host "Docker image built successfully!" -ForegroundColor Green

# Stop and remove existing container if it exists
Write-Host "Checking for existing container..." -ForegroundColor Green
$existingContainer = docker ps -aq -f name=$CONTAINER_NAME
if ($existingContainer) {
    Write-Host "Stopping existing container..." -ForegroundColor Yellow
    docker stop $CONTAINER_NAME
    Write-Host "Removing existing container..." -ForegroundColor Yellow
    docker rm $CONTAINER_NAME
}

# Run the container on port 8080 instead of 6666
Write-Host "Starting container on port 8080..." -ForegroundColor Green
docker run -d -p 8080:6666 --name $CONTAINER_NAME "${IMAGE_NAME}:${TAG}"

# Check if container started successfully
if ($LASTEXITCODE -ne 0) {
    Write-Host "Failed to start container!" -ForegroundColor Red
    exit 1
}

Write-Host "Container started successfully!" -ForegroundColor Green
Write-Host "Access the Database Credentials Manager at: http://localhost:8080" -ForegroundColor Cyan