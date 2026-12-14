// Import the Express module
var express = require("express");

// Import the CORS module
var cors = require("cors");

// Import the path module to locate static files
var path = require("path");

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

// Locate the folder containing lesson images
var publicPath = path.resolve(__dirname, "StaticFiles");

// Static file middleware to return lesson images
app.use("/images", express.static(publicPath));

// Respond to requests to the home page
app.get("/", function (request, response) {
    response.end("Hello, world!");
});

// Return an error message if the requested resource does not exist
app.use(function (request, response) {
    response.status(404).send("Page Not Found!");
});

// Start the server on port 3000
app.listen(3000, function () {
    console.log("App started on port 3000");
});