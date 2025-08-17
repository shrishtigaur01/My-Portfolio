// Function to add a new reading benefit to the list
function addReadingBenefit() {
  // Get the input element where the user types the new benefit
  const input = document.getElementById("benefit-reading");
  // Trim trailing spaces from the input value
  const text = input.value.trim();
  // If the input is not empty
  if (text !== "") {
    // Get the <ol> element (the reading list)
    const list = document.getElementById("reading-list");
    // Create a new <li> element
    const newItem = document.createElement("li");
    // Set the text content of the <li> to the user input
    newItem.textContent = text;
    // Create a Delete button for this list item
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete"; // Button label
    deleteBtn.classList.add("delete-btn"); // Add class for identification
    // Append the Delete button to the new <li>
    newItem.appendChild(deleteBtn);
    // Append the <li> to the reading list
    list.appendChild(newItem);
    // Clear the input field after adding
    input.value = "";
  }
    // Add event delegation to the list (to delete any item when Delete button is clicked)
  document.getElementById("reading-list").addEventListener("click", function(event) {
    // Check if the clicked element is a Delete button
    if (event.target.classList.contains("delete-btn")) {
      // Get the parent <li> element of the clicked Delete button
      const itemToRemove = event.target.parentElement;
      // Remove the <li> from the list
      itemToRemove.remove();
    }
  });
}

// Function to add a new dancing benefit to the list
function addDancingBenefit() {
  const input = document.getElementById("benefit-dancing");
  const text = input.value.trim();
  if (text !== "") {
    const list = document.getElementById("dancing-list");
    const newItem = document.createElement("li");
    newItem.textContent = text;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    newItem.appendChild(deleteBtn);
    list.appendChild(newItem);
    input.value = "";
  }
  document.getElementById("dancing-list").addEventListener("click", function(event) {
  if (event.target.classList.contains("delete-btn")) {
    const itemToRemove = event.target.parentElement; // the <li>
    itemToRemove.remove();
  }})};


// // Function to add a new journalling benefit to the list
function addJournalBenefit() {
  const input = document.getElementById("benefit-journal");
  const text = input.value.trim();
  if (text !== "") {
    const list = document.getElementById("journal-list");
    const newItem = document.createElement("li");
    newItem.textContent = text;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    newItem.appendChild(deleteBtn);
    list.appendChild(newItem);
    input.value = "";
  }
  document.getElementById("journal-list").addEventListener("click", function(event) {
  if (event.target.classList.contains("delete-btn")) {
    const itemToRemove = event.target.parentElement; // the <li>
    itemToRemove.remove();
  }});}



// function for alerting when contact form is submitted
function formSubmission(event) {
  event.preventDefault();
//   this function prevents the multiple submissions before reloading the page
  alert("Well Done! You've submitted the form.")
}


// // function for date and time
function updateDateTime() {
  const now = new Date(); //gets the date
  const options = { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'};
  const formattedDate = now.toLocaleDateString('en-US', options); //this displays the output into human readable form
  const formattedTime = now.toLocaleTimeString('en-US');
  document.getElementById("dateAndTime").textContent = `${formattedDate}, ${formattedTime}`;//prints the time in desired format
}
  // update the time in every 1000 milliseconds i.e 1 second
  setInterval(updateDateTime, 1000);
  updateDateTime(); 
  // This calls the function immediately once so the date and time appear right away without waiting for the first 1 second interval.