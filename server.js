// Import the Express module
var express = require("express");

// Import the CORS module
var cors = require("cors");

// Import the path module to locate static files
var path = require("path");

// Load the MongoDB connection details
require("dotenv").config({ path: "./config.env" });

// Import the MongoDB client
const { MongoClient } = require("mongodb");

// Create MongoDB connection string
const uri = process.env.MONGODB_PREFIX +
    encodeURIComponent(process.env.MONGODB_USERNAME) + ":" +
    encodeURIComponent(process.env.MONGODB_PASSWORD) +
    process.env.MONGODB_URL;

// Create MongoDB client
const client = new MongoClient(uri);

// Select Database
const db = client.db("AfterSchoolActivities");

// Create Express application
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

// GET route to retrieve all lessons from MongoDB
app.get("/lessons", async function(request, response) {

    try {

        // Select the Lessons collection
        let collection = db.collection("Lessons");

        // Retrieve all lessons from the collection
        let results = await collection.find({}).toArray();

        // Return the lessons in JSON format
        response.send(results);

    } catch (err) {

        // Display an error if the lessons cannot be retrieved
        console.log("Error retrieving lessons: " + err.message);
        response.status(500).send("Unable to retrieve lessons!");

    }
});

// Return an error message if the requested resource does not exist
app.use(function (request, response) {
    response.status(404).send("Page Not Found!");
});

// Start the server on port 3000
app.listen(3000, function () {
    console.log("App started on port 3000");
});