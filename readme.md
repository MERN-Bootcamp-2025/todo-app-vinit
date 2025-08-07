A TypeScript-based task manager backend featuring role-based access control, built with Express and PostgreSQL.



1. **Initialize the Node.js project**

```bash
npm init -y
Install application dependencies

npm install express dotenv pg nodemon jsonwebtoken bcryptjs
Install development dependencies


npm install --save-dev typescript ts-node @types/node @types/express @types/jsonwebtoken
Add support for class-based architecture and decorators

npm install typeorm typedi class-validator class-transformer
🧩 TypeScript Setup
Generate the tsconfig.json file:

npx tsc --init

🔃 Update Scripts in package.json
Modify the scripts section as follows:
"scripts": {
  "build": "tsc --build",
  "start": "node ./dist/server.js",
  "start:dev": "nodemon ./src/server.ts"
}
build – compiles TypeScript into the dist/ folder

start – starts the built server from compiled files

start:dev – runs the server in development with hot-reload via nodemon

🗂️ Project Folder Structure
Your project should be organized as follows:

bash
Copy
Edit
src/
│
├── common/              # Shared utilities and DTOs
│   ├── dto/             # Data Transfer Objects
│   └── util/            # Helper functions
│
├── config/              # Database and environment configurations
│
├── controllers/         # Express route controllers
│
├── interfaces/          # TypeScript interfaces
│
├── middleware/          # Express middlewares (e.g., auth)
│
├── models/              # TypeORM entity definitions
│
└── services/            # Core business logic
🔗 Cloning the Repository
To get the code on your machine using SSH:

bash
git clone <ssh-repository-url>
cd <project-folder-name>


bash
git remote add origin <ssh-repository-url>
