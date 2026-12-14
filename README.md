 # DataPulse — CI/CD Pipeline

DataPulse is a lightweight Python Flask application designed to validate data quality and demonstrate an end-to-end CI/CD workflow.

## Features

- Duplicate record detection
- Null value detection
- Data quality reporting
- Application health check
- Automated unit and API testing

## Technology Stack

- Python 3.13
- Flask
- Pytest
- Ruff
- Git and GitHub

## Planned CI/CD Infrastructure

- GitHub Actions
- Docker
- GitHub Container Registry
- AWS EC2

## Local Setup

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment, then install dependencies:

```bash
python -m pip install -r requirements-dev.txt
```

Start the application:

```bash
python -m app.main
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Application information |
| GET | `/health` | Application health status |
| POST | `/validate` | Data quality validation |

## Automated Testing

```bash
python -m pytest -v
```

## Code Quality

```bash
python -m ruff check .
```

## Project Objective

Demonstrate a professional CI/CD workflow incorporating source control, automated testing, containerization, security scanning, environment-based deployment, health checks, and rollback.

## Author

Syed Akil Mohammed
