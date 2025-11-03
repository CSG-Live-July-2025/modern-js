// require 'json'
var moment = require('moment');
var math = require('mathjs');

// module bundler - webpack

console.log("Hello from js...");

var datetime = moment().startOf('day').fromNow();
console.log(datetime);

console.log("Hello Class");

console.log(math.sqrt(144));

console.log("Hafa Adai");

let name = "Junior";
const sport = "volleyball";

console.log(`${name} loves to play ${sport}`);

console.log("WE DID IT!!!");

// webpack-dev-server
  // automatically refreshes the browser - hot reloading 
  // faster rebuilds
  // better error handling 
  // mimicing how it would be deployed online 

// npm run build - it recomplies all our code in dist/mainModule.js 
// npm run serve (turns our server) - it creates main.js on our computer but in RAM 



// localhost:3000
// localhost:8080

// webpack - thing we're using to compile/bundle our code together so the browser can understand it
// server
// minify our code

// watch - all our files and see if there's any changes - if there's a change, webpack will automatically re-bundle the code

// minify - make the file smaller by removing all unnecessary characters and shorting names

// babel - transform newer js code (ES6 2015) into code that older browsers can understand

// npx webpack - compile all our code
// npx webpack --watch - change webpack into watch mode
// npx webpack --mode=production - minify our main.js code



// Grab references to the input field, the "Add Task" button, and the <ul> that holds tasks
const taskInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add-task-button');
const taskList = document.getElementById('task-list');

// Function to add a new task
function addTask() {
  // Get the text from the input field and remove extra whitespace
  const taskText = taskInput.value.trim();

  // Only proceed if the user entered some text (not empty)
  if (taskText !== '') {
    // Create a new <li> element to represent the task
    const listItem = document.createElement('li');

    // Set the text inside the <li> to whatever the user typed
    listItem.textContent = taskText;

    // Add an event listener that, when the <li> is clicked,
    // removes this <li> from the task list (taskList)
    listItem.addEventListener('click', function () {
      taskList.removeChild(listItem);
    });

    // Attach the <li> (new task) as a child of the <ul> (taskList)
    taskList.appendChild(listItem);

    // Clear the input field so it's ready for the next task
    taskInput.value = '';
  }
}

// When the "Add Task" button is clicked, run addTask()
addTaskButton.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (event) => {
  if (event.key === "Enter") {
    // console.log("Enter was pressed");
    addTask();
  }
});


// console.log("testing");