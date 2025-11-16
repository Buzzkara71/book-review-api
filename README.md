# Book Review API Server

This project is a RESTful web service for managing book ratings and reviews, built with Node.js and Express.js. It fulfills all requirements of the project.

This repository fulfills **Task 14: Submission of Project GitHub Link**.

## Project Setup

1.  **Fork/Clone:** Clone this repository to your local machine.
2.  **Install Dependencies:** Open a terminal in the project folder and run:
    ```sh
    npm install
    ```
    This will install `express`, `express-session`, `jsonwebtoken`, and `axios`.

## How to Run

You will need two terminals open.

* **Terminal 1: Start the Server**
    Run the main server:
    ```sh
    npm start
    ```
    The server will start on `http://localhost:5000`.

* **Terminal 2: Run the Client Tests**
    While the server is running, open a *second* terminal and run the client script to test Tasks 10-13:
    ```sh
    npm run test-client
    ```
    You will see the output of the four required methods in your console.

---

## API Endpoints (Tasks 1-9)

You can test these endpoints using Postman or any other API client.

### General Users (No Auth Required)

* **Task 1: Get All Books**
    * `GET /books`

* **Task 2: Get Book by ISBN**
    * `GET /books/isbn/:isbn` (e.g., `/books/isbn/1`)

* **Task 3: Get Books by Author**
    * `GET /books/author/:author` (e.g., `/books/author/Jane Austen`)

* **Task 4: Get Books by Title**
    * `GET /books/title/:title` (e.g., `/books/title/Pride and Prejudice`)

* **Task 5: Get Book Reviews**
    * `GET /books/review/:isbn` (e.g., `/books/review/1`)

### User Management (No Auth Required)

* **Task 6: Register New User**
    * `POST /register`
    * **Body (JSON):** `{ "username": "your_username", "password": "your_password" }`

* **Task 7: Login**
    * `POST /login`
    * **Body (JSON):** `{ "username": "your_username", "password": "your_password" }`
    * **Note:** Logging in (with Postman, for example) is necessary to test the protected routes below. Postman will automatically handle the session cookie.

### Registered Users (Authentication Required)

You must be logged in to use these endpoints.

* **Task 8: Add/Modify a Book Review**
    * `PUT /books/auth/review/:isbn` (e.g., `/books/auth/review/3`)
    * **Body (JSON):** `{ "review": "This was a great book!" }`
    * **Note:** This will add or update the review under *your* username.

* **Task 9: Delete Your Book Review**
    * `DELETE /books/auth/review/:isbn` (e.g., `/books/auth/review/3`)
    * **Note:** This will delete *only* the review you posted for that book.

---

## Client-Side Demonstration (Tasks 10-13)

The `client.js` file demonstrates the four required asynchronous methods by making requests to the running server.

* **Task 10:** `getBookListCallback()` - Uses an async callback.
* **Task 11:** `getBookByISBNPromise()` - Uses Promises.
* **Task 12:** `getBooksByAuthorAsync()` - Uses Async/Await.
* **Task 13:** `getBooksByTitleAsync()` - Uses Async/Await.