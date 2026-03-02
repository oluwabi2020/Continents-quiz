A simple web-based quiz application that tests your knowledge of countries and their continents. Built using Node.js,Express,and EJS.
 Optional: You can use a PostgreSQL database with the `pg` package to store questions instead of the built-in array. The current version uses a static in-memory quiz list, but the database version is fully compatible if you want to scale.


 Features

 Randomly selects a country from a quiz list.
 User inputs the continent for the displayed country.
 Tracks the total score as you answer correctly.
 Shows visual feedback for correct/incorrect answers.
 Restart functionality when the game ends

 [Node.js](https://nodejs.org/) v16 or higher
 npm (comes with Node.js)

 Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
```
Navigate to the project folder:
```bash
cd <project-folder>
```
Install dependencies:
```bash
npm install
```
Start the server:
```bash
node index.js
```
Open your browser and go to:
```bash
http://localhost:3000
```
Play the quiz by entering the correct continent for each country.
(Optional) To use your own PostgreSQL database, replace the in-memory quiz array with a database query using pg.


Technologies Used:

HTML/CSS/JavaScript

Body-Parser

Node.js

Express.js

EJS

pg – optional PostgreSQL client for database storage



This project is open-source and free to use.











