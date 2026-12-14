// Load the MongoDB connection details
require("dotenv").config({ path: "./config.env" });

// Import the MongoDB client
const { MongoClient } = require("mongodb");

// Create the MongoDB connection string
const uri = process.env.MONGODB_PREFIX +
    encodeURIComponent(process.env.MONGODB_USERNAME) + ":" +
    encodeURIComponent(process.env.MONGODB_PASSWORD) +
    process.env.MONGODB_URL;

// Create the MongoDB client
const client = new MongoClient(uri);

// Test the connection to MongoDB
async function connectToMongoDB() {
    try {

        // Connect to MongoDB Atlas
        await client.connect();

        console.log("You successfully connected to MongoDB!");

        // Select the coursework database
        const db = client.db("AfterSchoolActivities");

        // Count the lessons in the database
        let count = await db.collection("Lessons").countDocuments();

        console.log("Number of lessons: " + count);

    } catch (err) {

        // Display an error if the connection fails
        console.log("MongoDB connection failed: " + err.message);

    } finally {

        // Close the test connection
        await client.close();
    }
}

connectToMongoDB();