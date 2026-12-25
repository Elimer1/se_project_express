# WTWR (What to Wear?) Backend API

This project provides the backend API for the WTWR application. It manages user accounts, clothing items, and likes, with authentication and authorization to protect user data and restrict certain actions.

## Project Functionality

- **User Registration:** Create an account with an email address and password. Passwords are hashed with bcrypt before being stored.
- **User Login:** Authenticate users and issue JSON Web Tokens (JWTs) that expire after seven days.
- **User Profiles:** Retrieve and update the authenticated user's profile.
- **Clothing Items:** Retrieve all clothing items, create new items, and delete items owned by the authenticated user.
- **Likes:** Allow authenticated users to like and unlike clothing items.
- **Authorization:** Protect restricted API routes and prevent users from deleting clothing items belonging to other users.
- **Error Handling:** Return appropriate HTTP status codes and JSON error messages for invalid requests, authentication failures, and missing resources.

## Technologies and Techniques Used

- **Node.js:** JavaScript runtime for the backend server.
- **Express.js:** Web framework for API routes and middleware.
- **MongoDB:** NoSQL database for storing users and clothing items.
- **Mongoose:** Database schemas, validation, and queries.
- **bcryptjs:** Secure password hashing and comparison.
- **jsonwebtoken:** JWT-based authentication.
- **validator:** Validation of email addresses and URLs.
- **cors:** Cross-origin resource sharing.
- **ESLint:** JavaScript linting with Airbnb's base configuration.
- **Prettier:** Consistent code formatting.

## API Endpoints

| Method | Endpoint               | Description                         | Authentication |
| ------ | ---------------------- | ----------------------------------- | -------------- |
| POST   | `/signup`              | Register a new user                 | Public         |
| POST   | `/signin`              | Log in and receive a JWT            | Public         |
| GET    | `/users/me`            | Retrieve the current user's profile | Required       |
| PATCH  | `/users/me`            | Update the current user's profile   | Required       |
| GET    | `/items`               | Retrieve all clothing items         | Public         |
| POST   | `/items`               | Create a clothing item              | Required       |
| DELETE | `/items/:itemId`       | Delete an owned clothing item       | Required       |
| PUT    | `/items/:itemId/likes` | Like a clothing item                | Required       |
| DELETE | `/items/:itemId/likes` | Unlike a clothing item              | Required       |

Protected endpoints require a valid JWT in the `Authorization: Bearer <token>` header.

## Running the Project

Install the project dependencies:

```bash
npm install
```

Start the server:

```bash
npm run start
```

Run the server with automatic restarts during development:

```bash
npm run dev
```

Check the code with ESLint:

```bash
npm run lint
```

The server runs on `http://localhost:3001` by default and requires a running local MongoDB instance.

## Deployment

- [Deployed WTWR application](https://elim-wtwr.chickenkiller.com)
- [Deployed backend API](https://api.elim-wtwr.chickenkiller.com)
- [Frontend GitHub repository](https://github.com/Elimer1/se_project_react)

## Screenshots and Demo

Screenshots and a demonstration video can be added to showcase the API functionality.
