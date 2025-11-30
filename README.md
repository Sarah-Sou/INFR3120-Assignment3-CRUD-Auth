Movie Watchlist App

This is my Movie Watchlist web application for INFR3120 – Assignment 3.
The app allows users to add movies, view them, update details, and delete entries.
Each movie can also be assigned a status such as Watching, Completed, Want to Watch, On Hold, or Dropped.

I used Node.js, Express, MongoDB, and EJS to build the application.
The design uses my own custom CSS (no Bootstrap).

Features

Home page with navigation

Add, view, edit, and delete movies

Delete confirmation page

Status options for each movie

Custom pastel theme

Organized structure with MVC (models, views, controllers)

Technologies Used

Node.js

Express.js

MongoDB Atlas

Mongoose

EJS

Custom CSS

dotenv

Project Structure
app.js
config/db.js
controllers/moviesController.js
models/Movie.js
routes/movies.js
public/css/styles.css
views/
    header.ejs
    footer.ejs
    home.ejs
    movies/
        index.ejs
        create.ejs
        edit.ejs
        deleteConfirm.ejs

Environment Variables

Create a .env file:

MONGO_URI=your_connection_string
PORT=3000


.env is included in .gitignore.

Running the Project

Install dependencies:

npm install


Start the server:

node app.js


Open the app:

http://localhost:3000

Deployment

