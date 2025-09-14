# Build and push script for the Database Credentials Manager Docker image

# Check if Docker is installed
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Host "Docker is not installed. Please install Docker to continue." -ForegroundColor Red
    exit 1
}

# Set variables - UPDATE THESE WITH YOUR ACTUAL REGISTRY DETAILS
$IMAGE_NAME = "db-credentials-manager"
$REGISTRY = "your-registry"  # Replace with your Docker registry (e.g., docker.io, gcr.io, quay.io)
$REPOSITORY = "your-repo"    # Replace with your repository name
$TAG = "latest"              # Replace with your desired tag

# Example configurations:
# For Docker Hub: $REGISTRY = "docker.io" and $REPOSITORY = "yourusername/your-repo-name"
# For Google Container Registry: $REGISTRY = "gcr.io" and $REPOSITORY = "your-project-id/your-repo-name"
# For AWS ECR: $REGISTRY = "123456789012.dkr.ecr.us-east-1.amazonaws.com" and $REPOSITORY = "your-repo-name"

# Check if default values are still set
if ($REGISTRY -eq "your-registry" -or $REPOSITORY -eq "your-repo") {
    Write-Host "ERROR: You must update the REGISTRY and REPOSITORY variables in this script with your actual registry details." -ForegroundColor Red
    Write-Host "Examples:" -ForegroundColor Yellow
    Write-Host "  For Docker Hub: $REGISTRY = `"docker.io`" and $REPOSITORY = `"yourusername/your-repo-name`"" -ForegroundColor Yellow
    Write-Host "  For Google Container Registry: $REGISTRY = `"gcr.io`" and $REPOSITORY = `"your-project-id/your-repo-name`"" -ForegroundColor Yellow
    Write-Host "  For AWS ECR: $REGISTRY = `"123456789012.dkr.ecr.us-east-1.amazonaws.com`" and $REPOSITORY = `"your-repo-name`"" -ForegroundColor Yellow
    exit 1
}

# Build the Docker image
Write-Host "Building Docker image..." -ForegroundColor Green
docker build -t "$IMAGE_NAME`:$TAG" .

# Check if build was successful
if ($LASTEXITCODE -ne 0) {
    Write-Host "Docker build failed!" -ForegroundColor Red
    exit 1
}

Write-Host "Docker image built successfully!" -ForegroundColor Green

# Tag the image for the registry
Write-Host "Tagging image for registry..." -ForegroundColor Green
docker tag "$IMAGE_NAME`:$TAG" "$REGISTRY/$REPOSITORY`:$TAG"

# Check if tagging was successful
if ($LASTEXITCODE -ne 0) {
    Write-Host "Failed to tag image!" -ForegroundColor Red
    exit 1
}

Write-Host "Image tagged successfully!" -ForegroundColor Green

# Push the image to the registry
Write-Host "Pushing image to registry..." -ForegroundColor Green
docker push "$REGISTRY/$REPOSITORY`:$TAG"

# Check if push was successful
if ($LASTEXITCODE -ne 0) {
    Write-Host "Failed to push image to registry!" -ForegroundColor Red
    Write-Host "Make sure you're authenticated with your registry and have proper permissions." -ForegroundColor Yellow
    exit 1
}

Write-Host "Image pushed to registry successfully!" -ForegroundColor Green
Write-Host "Image is now available at: $REGISTRY/$REPOSITORY`:$TAG" -ForegroundColor Cyan