# Innovate Inc. Login System

## Setup
1. Run `npm install`
2. Create a `.env` file with:
   - MONGO_URI
   - JWT_SECRET
   - PORT

3. Run server:

node server.js


## Endpoints

### Register
POST /api/users/register

Body:
{
  "username": "test",
  "email": "test@test.com",
  "password": "123456"
}

### Login
POST /api/users/login

Body:
{
  "email": "test@test.com",
  "password": "123456"
}

Returns a JWT token on success.