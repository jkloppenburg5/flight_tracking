// Start the Apache Webserver. From now on you will want to run these commands will each time you start up your EC2 instance.
// sudo systemctl start httpd            *Starts the webserver
// sudo systemctl status httpd.service    *Status of the webserver

// Start the node server by running the following command:
// npm start

// Import the required modules
const express = require("express") // This is a Node.js function that loads a module (library) that the code needs, in this case Express.js framework for building web servers.
const fetch = require("node-fetch") // Import fetch function to make HTTP requests, allows app to get data from APIs, like the flights API in server.js.

// Port # for Express Server
const PORT = 8000 // Express app needs to “listen” on a port so it can receive incoming web requests (like from a browser or another API).

const app = express() // Creates a new Express application object. 'app' = my webserver. Will use 'app' to configure your server — define routes, middlewares, error handlers, etc.

// Allow us to load environment variables from .env file
// Loads the dotenv library (install it with npm install dotenv).
// The library gives access to a method called .config().
// .config() reads a file named .env in the root directory of the project and parses the key–value pairs inside it.
// Adds values from pairs to process.env, which is a special Node.js object that stores environment variables.
require("dotenv").config() // Load environment variables from a .env file into process.env

const request = require("request"); // Import the 'request' module for HTTP requests (not currently used)
const { response } = require("express") // Import Express response object (not necessary here, can be removed)

// Get the API Key from an Environment Variable called: flightsAPIKey
const myFlightsAPIKey = process.env.flightsAPIKey // Read flights API key from environment variable

console.log("server.js(): myFlightsAPIKey: " + myFlightsAPIKey) // Log API key to console (for debugging)

// Distance to find nearby airports
const nearbyAirportDistance = process.env.nearbyAirportDistance // Read nearby airport distance from environment variable

console.log("nearby airport distance: " + nearbyAirportDistance) // Log the distance to console

// API URL
const api_base = "https://airlabs.co/api/v9/"; // Base URL for the AirLabs API

// Simple test route to verify server is working
app.get('/hello', async (request, response) => {  // app is the Express server instance. '/hello' is the URL path. So visiting http://localhost:8000/hello will trigger this code.
  console.log("Hello to You! API route has been called") // Log when '.get' route is called

  response.send({message: "Hello to You"}) // Send a JSON response with a greeting.  This is what the user’s browser or an API client receives.
})

// Placeholder route for /flights without airport code
app.get('/flights', async (request, response) => { //If someone tries to visit http://localhost:8000/flights without adding an airport code, this route will be triggered.
  console.error("/flights is an invalid route") // Helps notice that someone accessed a route incorrectly.
  response.send("/flights is an invalid route") // Sends a plain-text message back to the client telling them the route is invalid.
})

// Express Route to Get Flights for Specified Airport
// Defines a GET route for URLs that match /flights/<something>.
// The :airport_code part is a route parameter.  
// Whatever is in that position in the URL will be stored in request.params.airport_code.
app.get('/flights/:airport_code', async (request, response) => {  

  scriptName = "server.js: /flights/:airport_code(): " // Makes it easy to identify which route is generating logs in the console, especially if multiple routes exist.
  console.log("in " + scriptName + " ...") // Log entry when the route is accessed.
  try {  // If an error occurs, the catch block will handle it and prevent the server from crashing.

        var my_airport_code = request.params.airport_code // Get airport code from URL parameters, store it in a variable.
        console.log(scriptName + " airport_code: " + my_airport_code) // Log airport code

        // Log length of airport code w/ .length
        // b/c later we check length <1 and then use a default code.
        console.log(scriptName + "  length of airport code: " + my_airport_code.length) 

        // If airport code is not provided, set it to a default value
        if (my_airport_code.length < 1) {
            my_airport_code = process.env.defaultAirportCode // Use default airport code from .env if none is provided.
            console.log("Missing airport code. Default set to: " + my_airport_code) // Log default airport code.
        }

        // Arrivals API URL
        // This line is building the exact API endpoint to fetch arrivals for a given airport.
        // It combines: Base API URL + API key + the airport code from the request
        // For example: https://airlabs.co/api/v9/flights?api_key=ABC123&arr_iata=ORD
        const api_url = 'https://airlabs.co/api/v9/flights?api_key=' + myFlightsAPIKey + '&arr_iata=' + my_airport_code

        console.log("*my airport code: " + api_url) // Log full API URL from above.

        const fetch_response = await fetch(api_url); // Call the AirLabs API
        // Imagine the API is sending a package in JSON.
        // fetch_response = the sealed package.
        // fetch_response.json() = opening the package and reading the contents.
        // await = waiting patiently until the package is fully opened.
        // json = the contents you can now use in your program.
        const json = await fetch_response.json(); // Convert API response (AirLabs in this case) to JSON

        console.log(json) // Log the API response
        // For example
        // {
        //   "response": [
        //     {
        //       "flight_iata": "AA100",
        //       "flight_icao": "AAL100",
        //       "airline_iata": "AA",
        //       "airline_icao": "AAL",
        //       "flight_number": "100",
        //       "dep_iata": "JFK",
        //       "dep_icao": "KJFK",
        //       "dep_time": "2025-10-28T14:30:00Z",
        //       "arr_iata": "ORD",
        //       "arr_icao": "KORD",
        //       "arr_time": "2025-10-28T16:00:00Z",
        //       "status": "scheduled",
        //       "terminal": "2",
        //       "gate": "C12",
        //       "aircraft_icao": "B738"
        //     },
        //   ],
        //   "error": null
        // }

        // Read the response stream and produce and return a JavaScript object
        // The client says: “Hey, can you get me the flights for ORD?”
        // My server(code) asks AirLabs for the data.
        // Then my server hands the exact data back to the client using response.json(json).

        // response: 
          // This is the Express response object (provided automatically when someone calls the API). 
          // Used it to send data, status codes, or messages back to the client.

        // response.json(...)
          // This method sends a JSON-formatted response.
          // It automatically sets the HTTP header:
          // Content-Type: application/json
          // so the client knows it’s receiving JSON data.
          // It also converts a JavaScript object into a JSON string before sending.

        // json (the variable)
          // This is the parsed API response you created earlier:
          // const json = await fetch_response.json();

        // It contains all the flight data you fetched from AirLabs.
        response.json(json); // Send JSON response to the client

        console.log(" +++++++++ calling runQueries() +++++++++++++++") // Placeholder log for future function
          
        // Call runQueries
        //runQueries(json) // Commented out function call (not implemented)

        console.log(" +++++++++ completed runQueries() +++++++++++++++") // Log completion of placeholder

        // Uses a template literal (the ${...} syntax) to include the variable scriptName in the message.
        // Logs a message confirming that the entire /flights/:airport_code route has finished running for a specific airport code.
        console.log(`${scriptName} ++++++++++++ done with getFlights airport code: ++++++++++++++` + my_airport_code) // Log completion of route
        }
  catch (error) {
    console.error(scriptName + " Error getting flights for airport: " + error.stack) // Catch and log errors
  }

}); //end flights

// Start the server and listen on the specified port #
// This command starts the Express web server.
// It tells Node.js: “Start listening for incoming HTTP requests.”
// PORT	The port number the server should listen on (defined earlier as const PORT = 8000)
// '0.0.0.0'	Means “listen on all network interfaces” — not just localhost, so other devices can connect too (e.g., if this runs on AWS or a VM)
app.listen(PORT, '0.0.0.0', function(error) {

  // If something prevents the server from starting (e.g., permissions, port conflict), this prints an error message and the error stack trace.
  if (error) {
    console.error("Error while starting server" + error.stack) // Log if server fails to start
  }
  else {
    console.log("Node Server is Listening on PORT: " + PORT) // Log successful server start
  }
})
