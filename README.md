# User Management System

A server-rendered user management application with an EJS interface and a JSON REST API. User records are stored in MySQL; passwords are hashed with bcrypt and are never included in API responses or rendered in the interface.

## Technologies

- Node.js and Express.js
- MySQL with `mysql2`
- EJS templates
- `express-validator` input validation
- `bcryptjs` password hashing

## Requirements

- Node.js 18 or newer
- MySQL 8 or a compatible MySQL server

## Installation and setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create the database and `users` table:

   ```sh
   mysql -u root -p < database/schema.sql
   ```

   The SQL creates a `user_management` database. The `password` column stores a bcrypt hash, not the submitted password.

3. Copy `.env.example` to `.env` and set your MySQL connection details:

   ```text
   PORT=3000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=user_management
   BCRYPT_ROUNDS=12
   ```

4. Start the server:

   ```sh
   npm start
   ```

   The web interface is at <http://localhost:3000/users>; the API base URL is <http://localhost:3000/api/users>.

## Web interface

- `/users` lists users and provides delete actions.
- `/users/new` displays the add-user form.
- `/users/:id` displays user details.
- `/users/:id/edit` displays the edit form.

The web forms provide add, view, edit, and delete operations with success and error messages. Passwords are required when creating an account; leave the password field blank when editing to keep the existing password.

## REST API

All API responses use JSON. Create and update requests accept `application/json`; `application/x-www-form-urlencoded` is also supported.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/users` | Create a user |
| `GET` | `/api/users` | List all users |
| `GET` | `/api/users/:id` | Retrieve a user |
| `PUT` | `/api/users/:id` | Update supplied user fields |
| `DELETE` | `/api/users/:id` | Delete a user |

### Request fields

- `name`: required on create; non-empty, up to 100 characters.
- `email`: required on create; valid email, unique, up to 255 characters.
- `password`: required on create; 8–72 characters. Optional on update.
- `status`: `active` or `inactive`; defaults to `active` on create.

Responses omit `password`. Typical status codes are `201` for creation, `200` for successful reads/updates/deletes, `400` for invalid input or IDs, `404` for missing users, and `409` for duplicate email addresses. Unexpected server errors return `500` without exposing database details.

### Examples

Create:

```sh
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Taylor Smith","email":"taylor@example.com","password":"correct-horse","status":"active"}'
```

List:

```sh
curl http://localhost:3000/api/users
```

Retrieve one:

```sh
curl http://localhost:3000/api/users/1
```

Update:

```sh
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Taylor Jones","status":"inactive"}'
```

Delete:

```sh
curl -X DELETE http://localhost:3000/api/users/1
```

## API tests

With MySQL configured and the server running, execute:

```sh
npm run test:api
```

The integration test creates a uniquely named test account and verifies create/list/read/update/delete, duplicate email handling, invalid input, and missing/invalid user IDs. It removes the test account when possible.
