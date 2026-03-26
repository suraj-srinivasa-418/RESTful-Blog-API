
# Overview:

## Usage:
This is a backend RESTful blog API developed with JavaScript in conjunction with a Node.js framework, Express 5, and Prisma ORM backed by PostgreSQL. ; utilizing basic layered architecture (Client -> Routes -> Service -> Controller -> Repository -> Database). This is meant to test and run basic client requests through the API and serves as a frame for more advanced backend APIs. Supports user authentication, role-based access control, post management, and rate limiting.

## Stack:

| Layer | Framework |
|---|---|
| Runtime | Node.js (ESM) |
| Framework | Express 5 |
| ORM | Prisma 7 |
| Database | PostgreSQL |
| Auth | JWT + bcrypt |
| Validation | express-validator |
| Rate Limiting | express-rate-limit |
| Logging | Morgan |


## Needed Installations:
1. Any IDE of your choice such as JetBrains or VSCode can be utilized for the deployment of this project.
(VSCode is free: 1. Visual Studio Code: the main code editor. Download VS Code at: https://code.visualstudio.com/download and install it on your computer.)
2. Node JS download link (download the correct version of the installer for your OS): https://nodejs.org/en/download
(Check if Node.js is installed by typing the following command into your terminal: node -v)


### Installing PostgreSQL
1. Go to the official PostgreSql website: https://www.postgresql.org/download/
2. Download the correct installer according to your OS.
3. Go through all steps of the installer process (may be individual based on your preferences; as an option, you can keep every attribute as the standard default such as the installation directory, stack builder, data directory, etc.)
4. Set a password for the PostgreSQL superuser.
5. Keep default port (5432)
6. Complete installation process
7. Install pgAdmin video: https://youtu.be/4qH-7w5LZsA?si=rh-gIm4nA32vCvmd
(If the video does not work, look up How to Download and Install PostgreSQL and PgAdmin 4 for Windows 10/11 by United Top Tech)


### Installation
 
```bash
# 1. Clone the repo
git clone <your-repo-url>
cd blog-api
 
# 2. Install dependencies
npm install
 
# 3. Set up environment variables
cp .env.example .env
```
 
### Environment Variables
 
Create a `.env` file in the project root:
 
```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
JWT_SECRET="your-secret-key"
PORT=3000
```
 
### Database Setup
 
```bash
# Run migrations
npx prisma migrate deploy
 
# (Optional) Seed the database with sample data
npm run seed
```
 
### Running the Server
 
```bash
# Development (with file watching)
npm run dev
```
 
The server will start at `http://localhost:3000`.
 
---

### Necessary Prisma Commands/Packages 
- npm install -D prisma
- npx prisma init
- npm install -D dotenv
- npm install --save-dev @types/node
- npx prisma migrate dev
- npm install @prisma/client
- npm install @prisma/adapter-pg
- npx prisma generate



### Node.js initialization steps for your own API: (Separate from this repository)
1. Create a new folder. In the terminal, type npm init -y to create package.json
2. In package.json, change "type" to "module" to use ES modules
3. Install eslint: npm init @eslint/config@latest
4. Install prettier: npm i -D prettier eslint-config-prettier
5. Install dependencies: npm install


