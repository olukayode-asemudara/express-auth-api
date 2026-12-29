Express Backend

A simple authentication API built with Node.js, Express and MongoDB.

The goal of this project is to explore how backend development concepts I've learned with Java and Spring Boot translate to the Node.js ecosystem.

I'll be comparing how both ecosystems approach things like application architecture, OOP, separation of concerns, database integration, authentication and testing.

Tech used:
Node.js, Express, MongoDB, Mongoose, bcrypt, jsonwebtoken, Jest and Supertest.

Current progress:

- User registration
- Password hashing with bcrypt
- Saving users to MongoDB
- Duplicate username handling
- Login with database credential verification
- JWT generation on successful login
- JWT expiration after one hour
- Controller and service tests

Run the project:
npm install
npm run dev

Run tests:
npm test
