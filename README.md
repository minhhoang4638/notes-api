# Notes API (Backend)

A RESTful CRUD API built with Node.js and Express for the Notes App (Homework 1).

## Features
- Full CRUD operations (`id`, `title`, `content`, `createdAt`, `updatedAt`)
- Input validation (`title` is required, `content` max 1000 characters)
- Proper HTTP status codes
- Sorting: `GET /api/notes?sort=newest|oldest`
- Searching: `GET /api/notes?q=keyword`

## How to Run

1. Install dependencies:
   npm install

2. Start the server:
   node server.js

3. The API runs at http://localhost:3000.
