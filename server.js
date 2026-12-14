// Import the Express module
var express = require("express");

// Create the Express application
var app = express();

// Respond to incoming requests
app.use(function(request, response) {
    console.log("Incoming request to: " + request.url);
    response.end("Hello, world!");
});

// Start the server on port 3000
app.listen(3000, function() {
    console.log("App started on port 3000");
});