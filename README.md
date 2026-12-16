# DataPulse - End-to-End CI/CD Pipeline

![CI/CD Pipeline](https://github.com/SyedAkilDP/datapulse-cicd/actions/workflows/ci.yml/badge.svg?branch=main)

## Overview

DataPulse is a lightweight Python-based data quality validation application designed to demonstrate an end-to-end CI/CD and DevSecOps workflow.

The application validates structured records and identifies data quality issues such as duplicate records and null values.

## Live Application

- [DataPulse Dashboard](https://datapulse-cicd.onrender.com/dashboard)
- [Health Check API](https://datapulse-cicd.onrender.com/health)

## Features

- Duplicate record detection
- Null value detection
- Data quality reporting
- Web-based dashboard
- REST API
- Application health monitoring
- Automated testing and linting
- Container vulnerability scanning
- Automated cloud deployment

## Architecture

```mermaid
flowchart TD
    A[Developer] --> B[Feature Branch]
    B --> C[GitHub Actions CI]
    C --> D[Ruff Linting]
    D --> E[Pytest]
    E --> F[Docker Image Build]
    F --> G[Trivy Security Scan]
    G --> H[Container Verification]
    H --> I[Pull Request and Branch Protection]
    I --> J[Merge to Main]
    J --> K[Repeat CI Verification]
    K --> L[Publish Verified Image to GHCR]
    L --> M[Render Deployment Hook]
    M --> N[Live Application]
```

## Technology Stack

| Technology | Purpose |
|---|---|
| Python 3.13 | Application development |
| Flask | REST API and web dashboard |
| Gunicorn | WSGI application server |
| Pytest | Automated testing |
| Ruff | Code quality and linting |
| Git | Version control |
| GitHub | Source code collaboration |
| GitHub Actions | CI/CD automation |
| Docker | Application containerization |
| Trivy | Container vulnerability scanning |
| GHCR | Docker image registry |
| Render | Cloud deployment |
| GitHub Secrets | Secure deployment credential storage |

## CI/CD Pipeline

### Stage 1 - Code Quality and Testing

- Install application dependencies
- Execute Ruff linting
- Execute automated unit and API tests
- Block invalid changes

### Stage 2 - Container Build and Verification

- Build the Docker image
- Generate a vulnerability report
- Block fixable HIGH and CRITICAL vulnerabilities
- Start the application container
- Verify the health endpoint
- Verify the web dashboard
- Clean up temporary containers

### Stage 3 - Container Image Publishing

- Publish the verified Docker image to GitHub Container Registry
- Tag the image with the Git commit SHA
- Maintain a latest image tag
- Execute publishing only on the main branch

### Stage 4 - Continuous Deployment

- Trigger Render deployment using a secure deploy hook
- Deploy the image corresponding to the Git commit SHA
- Monitor application availability through health checks
- Eliminate manual deployment for successful main branch updates

## Security Practices

- Non-root Docker runtime user
- Automated container vulnerability scanning
- Removal of unnecessary runtime build tools
- GitHub branch protection
- Required CI status checks
- Restricted workflow permissions
- Secure deployment credentials using GitHub Actions Secrets

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Application information |
| GET | `/health` | Application health status |
| GET | `/dashboard` | Data quality dashboard |
| POST | `/validate` | Data quality validation |

## Sample API Request

```json
[
    {"id": 1, "name": "Alice"},
    {"id": 2, "name": "Bob"},
    {"id": 2, "name": "Bob"},
    {"id": 3, "name": null},
    {"id": 4, "name": "David"}
]
```

## Expected Response

```json
{
    "duplicate_records": 1,
    "null_records": 1,
    "total_records": 5
}
```

## Local Development

Clone the repository:

```bash
git clone https://github.com/SyedAkilDP/datapulse-cicd.git
cd datapulse-cicd
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the environment on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
python -m pip install -r requirements-dev.txt
```

Start the application:

```bash
python -m app.main
```

## Automated Testing

```bash
python -m pytest -v
```

## Code Quality

```bash
python -m ruff check .
```

## Running with Docker

```bash
docker build -t datapulse:local .
docker run --rm -p 127.0.0.1:5000:5000 datapulse:local
```

## Deployment and Rollback Strategy

Docker images are versioned using Git commit SHAs.

Previously published images can be selected for redeployment when a rollback is necessary. Automated rollback is not currently implemented.

The application uses Render's free hosting tier, which may introduce cold-start delays.

## Project Outcomes

- Automated software quality gates
- Reproducible container builds
- Integrated container security scanning
- Protected source code workflow
- Versioned container image publishing
- Automated cloud deployment
- Health-based application monitoring

## Author

Syed Akil Mohammed