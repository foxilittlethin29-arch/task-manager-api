# Task Management REST API

A production-ready REST API for task management built with Node.js, Express, PostgreSQL, Prisma, JWT, and TypeScript.

## Features

- **Authentication**: Register/Login with JWT
- **Task Management**: CRUD operations for tasks
- **Task Status**: Todo, In Progress, Completed
- **Advanced Querying**: Pagination, Search, Filters, Sorting
- **Clean Architecture**: Controllers, Services, Repositories pattern
- **Validation**: Zod schema validation
- **Error Handling**: Centralized error handling with custom error classes
- **Security**: Password hashing with bcrypt, JWT authentication

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT (JSON Web Tokens)
- **Language**: TypeScript
- **Validation**: Zod
- **Security**: bcryptjs

## Project Structure

```
task-manager-api/
├── src/
│   ├── config/          # Configuration management
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Auth, validation, error handling
│   ├── repositories/    # Database operations (Prisma)
│   ├── routes/          # API route definitions
│   ├── services/        # Business logic
│   ├── types/           # TypeScript types and interfaces
│   ├── utils/           # Helper functions
│   └── index.ts         # Application entry point
├── prisma/
│   └── schema.prisma    # Database schema
├── .env                 # Environment variables
├── package.json
├── tsconfig.json
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd task-manager-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/task_manager?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=3000
NODE_ENV=development
```

**Important**: Change the `JWT_SECRET` in production!

### 4. Set Up PostgreSQL Database

Create a new PostgreSQL database:

```bash
# Using psql
psql -U postgres
CREATE DATABASE task_manager;
\q
```

Or using createdb:

```bash
createdb -U postgres task_manager
```

### 5. Generate Prisma Client

```bash
npm run prisma:generate
```

### 6. Run Database Migrations

```bash
npm run prisma:migrate
```

This will create the database tables based on the Prisma schema.

### 7. (Optional) Seed the Database

```bash
npm run prisma:seed
```

### 8. Start the Development Server

```bash
npm run dev
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Authentication

#### Register a new user
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123",
  "name": "John Doe"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "token": "jwt-token"
  }
}
```

### Tasks (All endpoints require authentication)

Include the JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

#### Get All Tasks
```http
GET /api/tasks?page=1&limit=10&search=project&status=IN_PROGRESS&sortBy=createdAt&sortOrder=desc
```

#### Get Task by ID
```http
GET /api/tasks/:id
```

#### Create Task
```http
POST /api/tasks
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive docs for the API",
  "status": "IN_PROGRESS"
}
```

#### Update Task
```http
PUT /api/tasks/:id
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "status": "COMPLETED"
}
```

#### Delete Task
```http
DELETE /api/tasks/:id
```

#### Update Task Status
```http
PATCH /api/tasks/:id/status
Content-Type: application/json

{
  "status": "COMPLETED"
}
```

## Query Parameters

### Pagination
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10, max: 100)

### Search
- `search` (string): Search in title and description (case-insensitive)

### Filters
- `status` (enum): Filter by status (`TODO`, `IN_PROGRESS`, `COMPLETED`)

### Sorting
- `sortBy` (string): Field to sort by (`createdAt`, `updatedAt`, `title`, `status`)
- `sortOrder` (string): Sort order (`asc` or `desc`)

## Response Format

### Success Response
```json
{
  "status": "success",
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "totalPages": 5,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

### Error Response
```json
{
  "status": "error",
  "message": "Error message"
}
```

### Validation Error Response
```json
{
  "status": "error",
  "message": "Validation failed",
  "errors": {
    "email": ["Invalid email format"],
    "password": ["Password must be at least 8 characters"]
  }
}
```

## Architecture

### Layered Architecture

1. **Controllers**: Handle HTTP requests/responses, validate input, call services
2. **Services**: Business logic, orchestration, validation
3. **Repositories**: Database operations using Prisma

### Design Patterns

- **Repository Pattern**: Abstracts data access logic
- **Service Layer Pattern**: Encapsulates business logic
- **Middleware Pattern**: Cross-cutting concerns (auth, validation, error handling)
- **Dependency Injection**: Services receive repositories via constructor

## Security Features

- Password hashing with bcrypt (12 salt rounds)
- JWT-based authentication
- Protected routes with authentication middleware
- Input validation and sanitization
- SQL injection prevention (Prisma parameterized queries)
- CORS enabled

## Error Handling

Custom error classes:
- `AppError`: Base error class
- `NotFoundError`: Resource not found (404)
- `UnauthorizedError`: Authentication required (401)
- `ConflictError`: Resource conflict (409)
- `ValidationError`: Validation failed (400)

## Development

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Run Prisma Studio (Database GUI)

```bash
npx prisma studio
```

### Database Migrations

Create a new migration:
```bash
npm run prisma:migrate -- --name migration_name
```

Push schema changes (development):
```bash
npm run prisma:push
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | - |
| `JWT_SECRET` | Secret key for JWT signing | - |
| `JWT_EXPIRES_IN` | JWT expiration time | `7d` |
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment | `development` |

## Testing the API

### Using curl

**Register:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123","name":"Test User"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123"}'
```

**Create Task (replace TOKEN with actual token):**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"title":"My Task","description":"Task description","status":"TODO"}'
```

**Get Tasks:**
```bash
curl http://localhost:3000/api/tasks \
  -H "Authorization: Bearer TOKEN"
```

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.