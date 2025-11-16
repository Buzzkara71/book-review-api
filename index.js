const express = require('express');
const session = require('express-session');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5000;
const JWT_SECRET = "my_super_secret_key_12345"; 

// Middleware
app.use(express.json()); 
app.use(session({
    secret: "my_session_secret_45678", 
    resave: false,
    saveUninitialized: true
}));

let users = [
];

let books = {
    "1": { "isbn": "1", "author": "Chinua Achebe", "title": "Things Fall Apart", "reviews": { "user1": "A classic!", "user2": "Very powerful." } },
    "2": { "isbn": "2", "author": "Hans Christian Andersen", "title": "Fairy tales", "reviews": { "user3": "My childhood favorite." } },
    "3": { "isbn": "3", "author": "Dante Alighieri", "title": "The Divine Comedy", "reviews": {} },
    "4": { "isbn": "4", "author": "Unknown", "title": "The Epic Of Gilgamesh", "reviews": {} },
    "5": { "isbn": "5", "author": "Unknown", "title": "The Book Of Job", "reviews": {} },
    "6": { "isbn": "6", "author": "Unknown", "title": "One Thousand and One Nights", "reviews": {} },
    "7U": { "isbn": "7", "author": "Nj\u00e1l's Saga", "title": "Unknown", "reviews": {} },
    "8": { "isbn": "8", "author": "The Brothers Grimm", "title": "Grimms' Fairy Tales", "reviews": {} },
    "9": { "isbn": "9", "author": "Honor\u00e9 de Balzac", "title": "Le P\u00e8re Goriot", "reviews": {} },
    "10": { "isbn": "10", "author": "Samuel Beckett", "title": "Molloy, Malone Dies, The Unnamable, a trilogy", "reviews": {} }
};


function authMiddleware(req, res, next) {
    const token = req.session.token;
    if (!token) {
        return res.status(401).json({ message: "Access denied. You are not logged in." });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; 
        next(); 
    } catch (ex) {
        return res.status(400).json({ message: "Invalid token." });
    }
}

// --- General Users (Tasks 1-5) ---
app.get('/books', (req, res) => {
    res.json(Object.values(books));
});

// Task 2: Get books based on ISBN
app.get('/books/isbn/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const book = books[isbn];

    if (book) {
        res.json(book);
    } else {
        res.status(404).json({ message: "Book not found with that ISBN" });
    }
});

// Task 3: Get all books by Author
app.get('/books/author/:author', (req, res) => {
    const authorName = req.params.author.toLowerCase();
    const matchingBooks = Object.values(books).filter(
        book => book.author.toLowerCase().includes(authorName)
    );

    if (matchingBooks.length > 0) {
        res.json(matchingBooks);
    } else {
        res.status(404).json({ message: "No books found by that author" });
    }
});

// Task 4: Get all books based on Title
app.get('/books/title/:title', (req, res) => {
    const titleName = req.params.title.toLowerCase();
    const matchingBooks = Object.values(books).filter(
        book => book.title.toLowerCase().includes(titleName)
    );

    if (matchingBooks.length > 0) {
        res.json(matchingBooks);
    } else {
        res.status(404).json({ message: "No books found with that title" });
    }
});

// Task 5: Get book Review
app.get('/books/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const book = books[isbn];

    if (book) {
        res.json(book.reviews);
    } else {
        res.status(404).json({ message: "Book not found with that ISBN" });
    }
});


// User Management (Tasks 6-7)

// Task 6: Register New user
app.post('/register', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
    }
    if (users.find(user => user.username === username)) {
        return res.status(400).json({ message: "Username already exists" });
    }
    users.push({ username, password });
    res.status(201).json({ message: "User registered successfully" });
});

// Task 7: Login as a Registered user
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
        return res.status(401).json({ message: "Invalid username or password" });
    }
    const token = jwt.sign({ username: user.username }, JWT_SECRET, { expiresIn: '1h' });
    req.session.token = token;

    res.json({ message: "Login successful", token: token });
});

// Registered Users (Tasks 8-9)

// Task 8: Add/Modify a book review.
app.put('/books/auth/review/:isbn', authMiddleware, (req, res) => {
    const isbn = req.params.isbn;
    const reviewText = req.body.review;
    const username = req.user.username; 

    if (!reviewText) {
        return res.status(400).json({ message: "A 'review' text is required in the body" });
    }

    const book = books[isbn];
    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }
    book.reviews[username] = reviewText;

    res.json({ message: `Review for '${book.title}' by ${username} updated.`, reviews: book.reviews });
});

// Task 9: Delete book review added by that particular user
app.delete('/books/auth/review/:isbn', authMiddleware, (req, res) => {
    const isbn = req.params.isbn;
    const username = req.user.username; 

    const book = books[isbn];
    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }


    if (book.reviews[username]) {

        delete book.reviews[username];
        res.json({ message: `Review by ${username} for '${book.title}' deleted.`, reviews: book.reviews });
    } else {
        res.status(404).json({ message: "You have not posted a review for this book." });
    }
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log("See README.md for available API endpoints.");
});