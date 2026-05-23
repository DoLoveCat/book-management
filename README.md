# Book Management Web Application

## Project Description

This is a full-stack book management web application. Users can add, view, update, and delete books from a MongoDB database. The frontend is built with React, and the backend is built with Node.js, Express, MongoDB, and Mongoose.

## Tools Used

- React
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- CORS
- dotenv
- nodemon

## Main Features

### Basic Features

- Add a new book
- View all books
- Edit an existing book
- Delete a book

### Additional Feature 1: Duplicate ISBN Error Message

The backend prevents users from adding a book with the same ISBN. Instead of only showing an error in the console, the application now returns a clear message to the frontend. The frontend displays this message to the user.

Example message:

```txt
A book with this ISBN already exists. Please use a different ISBN.