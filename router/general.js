const axios = require("axios");
const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


// Register New User
public_users.post("/register", (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    if (!username || !password) {
        return res.status(400).json({
            message: "Unable to register user"
        });
    }

    if (isValid(username)) {
        return res.status(404).json({
            message: "User already exists!"
        });
    }

    users.push({
        username: username,
        password: password
    });

    return res.status(200).json({
        message: "User successfully registered. Now you can login"
    });
});

// Get all books using async-await
public_users.get('/async/books', async (req, res) => {
    try {
        const response = await axios.get('http://localhost:5000/');
        return res.status(200).json(response.data);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

// Get the book list available in the shop
public_users.get('/', function (req, res) {
    return res.status(200).send(JSON.stringify(books, null, 4));
});

// Get book by ISBN using Promises
public_users.get('/async/isbn/:isbn', (req, res) => {

    const isbn = req.params.isbn;

    axios
        .get(`http://localhost:5000/isbn/${isbn}`)
        .then((response) => {
            res.status(200).json(response.data);
        })
        .catch((error) => {
            res.status(500).json({
                message: error.message
            });
        });
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {

    const isbn = req.params.isbn;

    return res.status(200).json(books[isbn]);
});

// Get books by author using async-await
public_users.get('/async/author/:author', async (req, res) => {

    const author = req.params.author;

    try {
        const response = await axios.get(
            `http://localhost:5000/author/${author}`
        );

        return res.status(200).json(response.data);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

// Get book details based on author
public_users.get('/author/:author', function (req, res) {

    const author = req.params.author;

    let filteredBooks = [];

    Object.keys(books).forEach((isbn) => {
        if (books[isbn].author === author) {
            filteredBooks.push(books[isbn]);
        }
    });

    return res.status(200).json(filteredBooks);
});

// Get books by title using async-await
public_users.get('/async/title/:title', async (req, res) => {

    const title = req.params.title;

    try {
        const response = await axios.get(
            `http://localhost:5000/title/${title}`
        );

        return res.status(200).json(response.data);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

// Get all books based on title
public_users.get('/title/:title', function (req, res) {

    const title = req.params.title;

    let filteredBooks = [];

    Object.keys(books).forEach((isbn) => {
        if (books[isbn].title === title) {
            filteredBooks.push(books[isbn]);
        }
    });

    return res.status(200).json(filteredBooks);
});


// Get book review
public_users.get('/review/:isbn', function (req, res) {

    const isbn = req.params.isbn;

    return res.status(200).json(books[isbn].reviews);
});


module.exports.general = public_users;