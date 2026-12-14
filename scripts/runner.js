function execute_code() {
    //alert("button works!");
    try {
        let outputElement = document.getElementById("output");
        outputElement.textContent = "";
        const textareaElement = document.getElementById("story"); //get textarea 
        const read_text = textareaElement.value; //read the text area
        const result = Function(read_text);
        const original_log = console.log;
        console.log = function(message) 
        {
            outputElement.textContent += (message) + "\n";
        }
        result();
        console.log = original_log;
    } catch (error) {
        console.error("Error details:", error.message);
        alert(error.message)
        
    }
    
};

let button = document.querySelector("#actionButton");
button.addEventListener("click", execute_code);

