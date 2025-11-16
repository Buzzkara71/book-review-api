const axios = require('axios');
const BASE_URL = 'http://localhost:5000';

// --- Task 10: Get all books – Using async callback function ---
/**
 * Wraps a promise in a function that accepts a Node-style callback.
 * @param {function(Error, any)} callback
 */
function getBookListCallback(callback) {
    axios.get(`${BASE_URL}/books`)
        .then(response => {
            callback(null, response.data);
        })
        .catch(error => {
            callback(error, null);
        });
}

// Task 11: Search by ISBN – Using Promises
/**
 * Fetches a book by its ISBN, returning a Promise.
 * @param {string} isbn 
 * @returns {Promise<any>} 
 */
function getBookByISBNPromise(isbn) {
    return axios.get(`${BASE_URL}/books/isbn/${isbn}`)
        .then(response => response.data)
        .catch(error => {
            console.error(`Error Task 11 (ISBN ${isbn}):`, error.response ? error.response.data.message : error.message);
            return null; 
        });
}

// Task 12: Search by Author – Using Async/Await 
/**
 * Fetches books by author using async/await.
 * @param {string} author
 * @returns {Promise<any>} 
 */
async function getBooksByAuthorAsync(author) {
    try {
        const response = await axios.get(`${BASE_URL}/books/author/${author}`);
        return response.data;
    } catch (error) {
        console.error(`Error Task 12 (Author ${author}):`, error.response ? error.response.data.message : error.message);
        return null; 
    }
}

// Task 13: Search by Title – Using Async/Await 
/**
 * Fetches books by title using async/await.
 * @param {string} title 
 * @returns {Promise<any>} 
 */
async function getBooksByTitleAsync(title) {
    try {
        const response = await axios.get(`${BASE_URL}/books/title/${title}`);
        return response.data;
    } catch (error) {
        console.error(`Error Task 13 (Title ${title}):`, error.response ? error.response.data.message : error.message);
        return null;
    }
}


// Main function to run all tests
(async function runClientTests() {
    console.log("Starting client tests...\n");

    // --- Test Task 10 (Callback) ---
    console.log("--- Task 10: Get all books (Callback) ---");
    await new Promise((resolve) => {
        getBookListCallback((err, data) => {
            if (err) {
                console.error("Task 10 Failed:", err.message);
            } else {
                console.log(`Successfully fetched ${data.length} books.`);
            }
            resolve();
        });
    });
    console.log("------------------------------------------\n");
    // --- Test Task 11 (Promise) ---
    console.log("--- Task 11: Get by ISBN (Promise) ---");
    const book1 = await getBookByISBNPromise("1");
    if (book1) console.log("Found ISBN 1:", book1.title);
    await getBookByISBNPromise("999");
    console.log("----------------------------------------\n");


    // --- Test Task 12 (Async/Await) ---
    console.log("--- Task 12: Get by Author (Async/Await) ---");
    const booksByUnknown = await getBooksByAuthorAsync("Unknown");
    if (booksByUnknown) console.log(`Found ${booksByUnknown.length} books by 'Unknown'`);
    console.log("----------------------------------------------\n");


    // --- Test Task 13 (Async/Await) ---
    console.log("--- Task 13: Get by Title (Async/Await) ---");
    const bookByTitle = await getBooksByTitleAsync("Grimms' Fairy Tales");
    if (bookByTitle) console.log(`Found book by title:`, bookByTitle[0].title);
    console.log("---------------------------------------------\n");
    console.log("Client tests complete.");
})();