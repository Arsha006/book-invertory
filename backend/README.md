# Book Inventory Backend

Express + Mongoose backend for the Book Inventory project.

How to run:

1. Copy `.env.example` to `.env` and set `MONGODB_URI`.
2. Install dependencies: `npm install`.
3. Start server: `npm run dev` (requires nodemon) or `npm start`.

API endpoints:
- POST /api/books
- GET /api/books
- PUT /api/books/:id
- DELETE /api/books/:id

Notes on MongoDB Atlas
----------------------
- If you want to use MongoDB Atlas, set `MONGODB_URI` in `.env` to your
	Atlas connection string. If your password contains special characters
	(such as `@` or `:`) you must URL-encode them (for example `@` -> `%40`).

- Example using the credential you provided with an encoded `@` in the
	password and the database name `book_inventory`:

	mongodb+srv://arsharajeshbabum_db_user:ArshaMONGODB%4025@cluster0.vklekqo.mongodb.net/book_inventory?retryWrites=true&w=majority&appName=Cluster0

- Atlas often requires adding your machine's IP to the cluster whitelist.
	If you see connection errors (ECONNREFUSED or authentication errors),
	confirm the user, password, and IP whitelist in your Atlas dashboard.

Fallback behavior
-----------------
This server attempts to connect to the URI in `.env`. If it cannot reach
it (for example local Mongo is down or Atlas is not accessible), it will
attempt to start an in-memory MongoDB instance automatically so the API
remains usable for development and testing.
