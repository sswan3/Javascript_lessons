// Store a reference to the <h1> in a variable
const myHeading = document.querySelector("h1");
// Update the text content of the <h1>
myHeading.textContent = "Hello world from runner.js! This is the homepage for javascript lessons!";

const another_heading = document.querySelector("h2");
// Update the text content of the <h2>


function execute_code() {
    //alert("button works!");
    const textareaElement = document.getElementById("story"); //get textarea 
    const read_text = textareaElement.value; //read the text area
    const result = Function(read_text);
    console.log(result());
};

let button = document.querySelector("#actionButton");
button.addEventListener("click", execute_code);

