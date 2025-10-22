## Description

**Ads Analytics API** - A NestJS-based RESTful API for managing and analyzing advertising campaign data. This project provides endpoints for tracking campaign metrics including impressions, clicks, conversions, and revenue.

## Features

- 🎯 Campaign CRUD operations
- 📊 Campaign analytics and metrics
- 🐘 PostgreSQL database with TypeORM
- 📝 Swagger API documentation
- 🐳 Full Docker support for development and production
- 🔄 Hot-reload in development mode

## Tech Stack

- **Backend Framework**: NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **API Documentation**: Swagger/OpenAPI
- **Containerization**: Docker & Docker Compose

---

## 🚀 Quick Start with Docker (Recommended)

### Prerequisites

- Docker Desktop installed ([Download here](https://www.docker.com/products/docker-desktop))
- Docker Compose (included with Docker Desktop)

### Development Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ads-analytics-api
   ```

2. **Start the application**

   ```bash
   # Navigate to project root (where docker-compose.yml is located)
   cd ..
   
   # Start all services (backend + frontend + database + pgAdmin)
   docker-compose up

   # Or run in detached mode (background)
   docker-compose up -d
   ```

3. **Access the application**
   - **Backend API**: http://localhost:3000
   - **Swagger Documentation**: http://localhost:3000/api/docs
   - **Frontend**: http://localhost:5173
   - **pgAdmin**: http://localhost:5050
     - Email: `admin@admin.com`
     - Password: `admin`

4. **View logs**

   ```bash
   # All services
   docker-compose logs -f

   # Specific service
   docker-compose logs -f backend
   docker-compose logs -f postgres
   ```

5. **Stop the application**

   ```bash
   # Stop services
   docker-compose down

   # Stop and remove volumes (database data)
   docker-compose down -v
   ```

### Docker Commands Cheat Sheet

**Note**: Run these commands from the **project root** (where `docker-compose.yml` is located).

```bash
# Build/rebuild containers
docker-compose build

# Rebuild without cache
docker-compose build --no-cache

# Start services
docker-compose up

# Stop services
docker-compose down

# View running containers
docker-compose ps

# Execute commands in backend container
docker-compose exec backend npm run test
docker-compose exec backend npm run lint

# Access backend shell
docker-compose exec backend sh

# Access PostgreSQL shell
docker-compose exec postgres psql -U postgres -d ads_analytics

# View resource usage
docker stats
```

---

## 🛠️ Local Development (Without Docker)

### Prerequisites

- Node.js 20+ installed
- PostgreSQL 16+ installed and running
- npm or yarn

### Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment**

   ```bash
   # Copy example env file
   cp .env.example .env

   # Edit .env with your local database credentials
   # DB_HOST=localhost
   # DB_PORT=5432
   # DB_USER=postgres
   # DB_PASSWORD=postgres
   # DB_NAME=ads_analytics
   ```

3. **Start the database** (if not already running)

   ```bash
   # macOS (with Homebrew)
   brew services start postgresql@16

   # Windows (with PostgreSQL installed)
   # Start via Services or:
   pg_ctl -D "C:\Program Files\PostgreSQL\16\data" start
   ```

4. **Run the application**

   ```bash
   # Development mode with hot-reload
   npm run start:dev

   # Standard development mode
   npm run start

   # Production mode
   npm run start:prod
   ```

---

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov

# Watch mode
npm run test:watch
```

---

## 📚 API Documentation

Once the application is running, visit the interactive Swagger documentation:

**http://localhost:3000/api/docs**

### Main Endpoints

- `GET /campaigns` - List all campaigns
- `GET /campaigns/:id` - Get campaign by ID
- `POST /campaigns` - Create new campaign
- `PATCH /campaigns/:id` - Update campaign
- `DELETE /campaigns/:id` - Delete campaign

---

## 🗄️ Database Management

### Using pgAdmin (Docker)

1. Access pgAdmin at http://localhost:5050
2. Login with credentials from `.env.docker`
3. Add new server:
   - **Name**: Ads Analytics
   - **Host**: `postgres` (service name in Docker)
   - **Port**: 5432
   - **Username**: `postgres`
   - **Password**: `postgres`

### Using Command Line

```bash
# Connect to database (Docker)
docker-compose exec postgres psql -U postgres -d ads_analytics

# Common SQL commands
\dt          # List all tables
\d campaigns # Describe campaigns table
SELECT * FROM campaign LIMIT 10;
```

---

## 📁 Project Structure

```
ads-analytics-api/
├── docker-compose.yml     # Docker orchestration (project root)
├── backend/
│   ├── src/
│   │   ├── campaigns/          # Campaigns module
│   │   │   ├── dto/           # Data Transfer Objects
│   │   │   ├── entities/      # TypeORM entities
│   │   │   ├── campaigns.controller.ts
│   │   │   ├── campaigns.service.ts
│   │   │   └── campaigns.module.ts
│   │   ├── app.module.ts      # Root module
│   │   └── main.ts            # Application entry point
│   ├── docker/
│   │   ├── backend/           # Backend Docker configs
│   │   └── postgres/          # Database init scripts
│   ├── test/                  # E2E tests
│   └── Dockerfile             # Backend Docker build
└── frontend/
    ├── src/                   # Vue.js application
    └── Dockerfile             # Frontend Docker build
```

---

## 🔧 Configuration

### Environment Variables

| Variable      | Description       | Default                          |
| ------------- | ----------------- | -------------------------------- |
| `NODE_ENV`    | Environment mode  | `development`                    |
| `PORT`        | Application port  | `3000`                           |
| `DB_HOST`     | Database host     | `localhost` (Docker: `postgres`) |
| `DB_PORT`     | Database port     | `5432`                           |
| `DB_USER`     | Database user     | `postgres`                       |
| `DB_PASSWORD` | Database password | `postgres`                       |
| `DB_NAME`     | Database name     | `ads_analytics`                  |

---

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Find process using port 3000 (backend) or 5173 (frontend)
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Kill the process or change port in docker-compose.yml
```

### Database Connection Issues

```bash
# Check if PostgreSQL is running (from project root)
docker-compose ps

# Restart PostgreSQL
docker-compose restart postgres

# View PostgreSQL logs
docker-compose logs postgres
```

### Hot-Reload Not Working

```bash
# Rebuild the backend container (from project root)
docker-compose build backend
docker-compose up -d backend

# Or rebuild frontend
docker-compose build frontend
docker-compose up -d frontend
```

---

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
