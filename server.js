// Import the Express module
var express = require("express");

// Import the CORS module
var cors = require("cors");

// Create the Express application
var app = express();

// Logger middleware to record all incoming requests
app.use(function (request, response, next) {
    console.log("Incoming " + request.method + " request to: " + request.url);
    next();
});
// Allow requests from the frontend
app.use(cors());

// Allow the server to process JSON data
app.use(express.json());

// Respond to incoming requests
app.use(function (request, response) {
    response.end("Hello, world!");
});

// Start the server on port 3000
app.listen(3000, function () {
    console.log("App started on port 3000");
});