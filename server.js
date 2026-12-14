// Import the Express module
var express = require("express");

// Import the CORS module
var cors = require("cors");

// Import the path module to locate static files
var path = require("path");

// Load the MongoDB connection details
require("dotenv").config({ path: "./config.env" });

// Import the MongoDB client and ObjectId
const { MongoClient, ObjectId } = require("mongodb");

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
app.get("/lessons", async function (request, response) {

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
// POST route to save a new order to MongoDB
app.post("/orders", async function (request, response) {

    try {

        // Get the order information sent from the frontend
        var body = request.body;

        // Check that the order contains valid information
        if (!body ||
            typeof body.name !== "string" ||
            !/^[A-Za-z]+$/.test(body.name) ||
            typeof body.phone !== "string" ||
            !/^[0-9]+$/.test(body.phone) ||
            !Array.isArray(body.lessonIDs) ||
            body.lessonIDs.length === 0 ||
            body.numberOfSpaces !== body.lessonIDs.length) {

            return response.status(400).send("Invalid order information!");
        }
        // Select the Orders collection
        let collection = db.collection("Orders");

        // Insert the new order into the collection
        let result = await collection.insertOne(body);

        // Return the result of the order insertion
        response.status(201).send(result);

    } catch (err) {

        // Display an error if the order cannot be saved
        console.log("Error saving order: " + err.message);
        response.status(500).send("Unable to save order!");

    }
});

// PUT route to update an existing lesson in MongoDB
app.put("/lessons/:_id", async function (request, response) {

    try {

        // Get the updated lesson information
        var body = request.body;

        // Check that lesson update information has been provided
        if (!body || typeof body !== "object" ||
            Array.isArray(body) || Object.keys(body).length === 0) {

            return response.status(400).send("Invalid lesson information!");
        }

        // Prevent changes to the MongoDB document ID
        if (body._id !== undefined) {
            return response.status(400).send("Cannot change MongoDB ID!");
        }

        // Check that available spaces are a valid number
        if (body.space !== undefined) {
            if (!Number.isInteger(body.space) || body.space < 0) {
                return response.status(400).send("Invalid number of spaces!");
            }
        }

        // Check that the lesson price is valid
        if (body.price !== undefined) {
            if (typeof body.price !== "number" || body.price < 0) {
                return response.status(400).send("Invalid lesson price!");
            }
        }
        // Select the Lessons collection
        let collection = db.collection("Lessons");

        // Get the MongoDB ID of the lesson
        let tempid = request.params._id;

        // Check that the MongoDB ID is valid
        if (!ObjectId.isValid(tempid)) {
            return response.status(400).send("Invalid lesson ID!");
        }

        // Find the lesson using its MongoDB ID
        const query = { _id: new ObjectId(tempid) };

        // Specify the lesson attributes to update
        const updates = {
            $set: body
        };

        // Update the selected lesson
        let result = await collection.updateOne(query, updates);

        // Check whether the lesson exists
        if (result.matchedCount === 0) {
            return response.status(404).send("Lesson not found!");
        }

        // Return the result of the update
        response.send(result);

    } catch (err) {

        // Display an error if the lesson cannot be updated
        console.log("Error updating lesson: " + err.message);
        response.status(500).send("Unable to update lesson!");

    }
});

// Return an error message if the requested resource does not exist
app.use(function (request, response) {
    response.status(404).send("Page Not Found!");
});

// Use the hosting service port or port 3000 for local testing
const port = process.env.PORT || 3000;

// Start the server on the selected port
app.listen(port, function () {
    console.log("App started on port " + port);
});