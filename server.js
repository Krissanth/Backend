// Import the Express module
var express = require("express");

// Import the CORS module
var cors = require("cors");

// Create the Express application
var app = express();

// Allow requests from the frontend
app.use(cors());

// Allow the server to process JSON data
app.use(express.json());

// Respond to incoming requests
app.use(function (request, response) {
    console.log("Incoming request to: " + request.url);
    response.end("Hello, world!");
});

// Start the server on port 3000
app.listen(3000, function () {
    console.log("App started on port 3000");
});