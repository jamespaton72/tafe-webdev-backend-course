/**
 * This is an Express server that implements a RESTful API for managing
 * courses, reading from and writing to a MongoDB database.
 * 
 * routes:
 *
 *   - GET /courses: returns an array of all courses
 *   - GET /courses/:id: returns the course with the given ID, or a 404 error
 *     if not found
 *   - POST /courses: creates a new course with a generated ID, using the
 *     data from the request body and returns the
 *     newly created course with a 201 status code
 *
 */

require("dotenv").config();

const express = require('express'); // Import the Express library
const cors = require("cors"); // Import the Cors library
const { MongoClient, ObjectId } = require("mongodb"); // Import MongoDB library
const app = express(); // Create an Express application
//const port = 3000; // Define the port number the server will listen on

const port = process.env.PORT || 3000;  // Define the port number the server will listen on

//const uri = "mongodb+srv://jamespaton29_db_user:rPhrkV3AMNDaF1GV@cluster0.px3p38x.mongodb.net/iatd_micro_courses"; // Mongo DB connection string
const uri = process.env.MONGO_URI;  // Mongo DB connection string
const client = new MongoClient(uri);


app.use(cors({
  //origin: "http://localhost:5173" 
  origin: process.env.CORS_ORIGIN || "http://localhost:5173"    // define origin IP for frontend (resolve browser cross-site scripting issues for vite-served frontend)
}));

app.use(express.json()); // Middleware to parse JSON bodies from incoming requests

/**
 * Array of expenses.
 *
 * @type {Array}
 */

/* Not needed - getting data from MongoDB Database
let courses = [
    { id: 1, title: 'Maths', short_desc: 'A great course on Maths', full_desc: 'Maths is so much fun for everyone!!!'},
    { id: 2, title: 'English', short_desc: 'A great course on English', full_desc: 'The English Language is so much fun for everyone!!!'},
    { id: 3, title: 'French', short_desc: 'A great course on French', full_desc: 'Parlez-vous Francais avec tout le monde!!!'},
];
*/


// Get all courses.
app.get('/courses', async (req, res) => {
    //OLD res.json(courses);
    //NEW -
    try {
        const db = client.db(); // no need to re-define which database as in connection string...
        const collection = db.collection("courses");

        // Fetch all rows and convert to an array
        const rows = await collection.find({}).toArray();
        
        // Return as JSON
        ////////////res.json(rows);
        res.json({ courses: rows }); // call the returned array "courses"
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get one course by ID.
app.get('/course/:id', async (req, res) => {
    //const id = parseInt(req.params.id); // Parse the ID from the URL
    const id = new ObjectId(req.params.id); // Parse the ID from the URL
    //OLD const course = courses.find(e => e.id === id); // Find the expense by ID
    //NEW - start
    try {
        const db = client.db(); // no need to re-define which database as in connection string...
        const collection = db.collection("courses");

        // Fetch all rows and convert to an array
        //const rows = await collection.find({}).toArray();
        const row = await collection.findOne({"_id": id});
        
        // Return as JSON
        if (row){
            // got rows (actually probably only 1 row......//TODO....)
            ////////res.json(row);
            res.json({ course: row });
        }else{
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
    //NEW - end

    //OLD
    /*
    if (course) {
        res.json(course); // Return the course if found
    } else {
        res.status(404).json({ message: 'Course not found' }); // Return 404 if not found
    }
    */
});

// Create a new course.
app.post('/courses', async (req, res) => {

    //OLD - start
    /*
    const newCourse = {
        id: courses.length + 1, // Generate a new ID 
        //TODO..............................................
        title: req.body.title, // Get the title from the request body
        short_desc: req.body.short_desc, // Get the short description from the request body
        full_desc: req.body.full_desc, // Get the full description from the request body
    };
    courses.push(newCourse); // Add the new course to the list
    */
    const newCourse = {
        title: req.body.title, // Get the title from the request body
        short_desc: req.body.short_desc, // Get the short description from the request body
        full_desc: req.body.full_desc, // Get the full description from the request body
        instructor: req.body.instructor, // Get the instructor from the request body
        category: req.body.category, // Get the category from the request body
        hrs_to_complete: req.body.hrs_to_complete, // Get the hours-to-complete from the request body
        modules: req.body.modules, // Get the modules (array) from the request body
    };


    //NEW - start
    try {
        const db = client.db(); // no need to re-define which database as in connection string...
        const collection = db.collection("courses");

        // Fetch all rows and convert to an array
        //const rows = await collection.find({}).toArray();

        // Insert the object
        const result = await collection.insertOne(newCourse);
        res.status(201);
        res.json({ _id: result.insertedId, ...newCourse });
        
        // Return as JSON
        //res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
    //NEW - end


    //OLD res.status(201).json(newCourse); // Return the newly created course with a 201 status code
});

// Connect to MongoDB, then start the server
async function start_server() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");
    app.listen(port, () => {
        console.log(`Server running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Error: Unable to connect to MongoDB. Please check your internet connection, .env credentials, or MongoDB Atlas IP whitelist.");
    process.exit(1); // Stops the app cleanly without crashing with a stack trace
  }
  
}

//Start the server
start_server().catch(console.error);
