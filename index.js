// ============================================================================
// 1. GRABBING HTML ELEMENTS (DOM REFERENCES)
// We look up HTML elements by their "id" once at the start so JS can read
// user input from them or update what's shown on the page.
// ============================================================================
const company = document.getElementById("company");             // Company text input
const city = document.getElementById("city");                   // City text input
const contact = document.getElementById("contact");             // Contact/URL text input
const selectoptions = document.getElementById("selectoptions"); // Status dropdown in the form
const button1 = document.getElementById("button1");             // Submit button
const appform = document.getElementById("appform");             // The <form> element itself
const applist = document.getElementById("applist");             // The <ul> where application items get drawn
const filterselect = document.getElementById("filterselect");   // Dropdown used to filter the list by status
const stats = document.getElementById("stats");                 // The counter for our applications we sent

// ============================================================================
// 2. APP STATE (DATA IN MEMORY)
// ============================================================================
// Tracks which filter is currently selected ("All", "Applied", etc.).
// Uses "let" because it changes whenever the user picks a different filter.
let currentfilter = "All";

// Main list of all saved applications (an array of objects).
// Uses "let" because deleting an item replaces this array with a filtered copy.
let applications = [];

// Fixed list of status options used to build the status dropdown on each list item.
const statuses = ["Applied", "Offer", "Rejected", "Interview"];

// ============================================================================
// 3. LOAD SAVED DATA ON PAGE STARTUP
// localStorage only stores text (strings), so we saved our array as a JSON
// string. When the page opens, we check if anything was saved previously.
// ============================================================================
const saved = localStorage.getItem("ausbildungapps"); // Returns the saved string, or null if nothing is saved yet
if (saved) {
  applications = JSON.parse(saved) // Turn the JSON text back into a real JavaScript array of objects
  renderapps()                     // Immediately draw the loaded applications onto the screen
}

// ============================================================================
// 4. FORM SUBMISSION HANDLER
// Runs ONLY when the user submits the form (clicks Submit or presses Enter).
// ============================================================================
appform.addEventListener("submit", function (event) {
  // Stop the browser's default behavior (which would reload the page and wipe JS memory).
  event.preventDefault();

  // Bundle all input values into one plain object representing this application.
  const newapp = {
  id : Date.now(),                  // Unique number (current time in ms) so we can tell apps apart when deleting
  city : city.value.trim(),         // .value reads what was typed; .trim() removes extra spaces at start/end
  contact :contact.value.trim(),
  company :company.value.trim(),
  selection :selectoptions.value    // Currently chosen option from the form's <select>
}
console.log(newapp);                // Print the new object to DevTools console for debugging
applications.push(newapp);          // Add the new object to the end of our main "applications" array
saveddata();                        // Save the updated array to localStorage so it survives page refreshes
renderapps();                       // Redraw the HTML list on screen so the new item appears
appform.reset();                    // Clear all form inputs back to their defaults for the next entry
});

// ============================================================================
// 5. RENDERING THE LIST TO THE SCREEN
// Clears the <ul> and rebuilds every visible <li> from our "applications" data.
// ============================================================================
function renderapps(){
  // Wipe the existing HTML inside <ul> first so re-rendering doesn't create duplicates.
  applist.innerHTML = "";

  // Decide which applications to show: start assuming we show all of them.
  let visibleapps = applications;
  // If a specific status filter is active (not "All"), keep only matching apps.
  if (currentfilter !== "All") {
  visibleapps = applications.filter(function (app) {
    return app.selection === currentfilter; // Keep "app" only if its status matches the chosen filter
  });
}

  // Loop through each application we want to display ("item" = one app object).
  visibleapps.forEach(function(item){
    // Create a new <li> element in memory (not visible on the page until appendChild).
    const li = document.createElement("li");

    // --- Left div: holds each text piece in its own <span> so CSS can style them separately ---
    const info = document.createElement("div");
    info.classList.add("app-info");

    const companyEl = document.createElement("span");
    companyEl.classList.add("app-company");
    companyEl.textContent = item.company;

    const cityEl = document.createElement("span");
    cityEl.classList.add("app-city");
    cityEl.textContent = item.city;

    info.appendChild(companyEl);
    info.appendChild(cityEl);

    if (item.contact) {
      const contactEl = document.createElement("span");
      contactEl.classList.add("app-contact");
      contactEl.textContent = item.contact;
      info.appendChild(contactEl);
    }

    // --- Status Dropdown inside each <li> (lets you change status later) ---
    const dropdownthing = document.createElement("select")
    // Build one <option> per status ("Applied", "Offer", "Rejected", "Interview").
    statuses.forEach(function(status){
      const options = document.createElement("option");
      options.value = status;        // Value stored behind the scenes
      options.textContent = status;  // Text shown to the user
      dropdownthing.appendChild(options) // Put this <option> inside the <select>
    })
    // Make the dropdown show the status this specific app currently has.
    dropdownthing.value = item.selection
    // Wait for the user to pick a new status on this specific row.
    dropdownthing.addEventListener("change", function(){
      item.selection = dropdownthing.value // Update this app's status inside the "applications" array
      saveddata()                          // Save the change to localStorage
      renderapps()
      console.log(applications)
    })

    // --- Delete Button inside each <li> ---
    const deletebut = document.createElement("button");
    deletebut.textContent = "Delete";

    // Wait for the user to click THIS row's Delete button.
    // Because of closures, this function remembers which "item" belongs to this button.
    deletebut.addEventListener("click", function(){
      // Build a new array that keeps every app EXCEPT the one with this button's item.id.
      applications = applications.filter(function(app){
        if (app.id !== item.id){
          return true;  // Different id -> keep this app
        }
        else if (app.id === item.id){
          return false; // Same id -> remove this app
        }
      })
      renderapps() // Redraw the list on screen without the deleted app
      saveddata()  // Update localStorage so the deleted app stays deleted on refresh
    });

    // --- Right div: groups the dropdown and Delete button together ---
    const actions = document.createElement("div");
    actions.classList.add("app-actions");
    actions.appendChild(dropdownthing);
    actions.appendChild(deletebut);

    // Attach both divs inside the <li>, then attach the <li> to the page's <ul>.
    li.appendChild(info);
    li.appendChild(actions);
    applist.appendChild(li);

  })
  // counting how much we have done already
  const totalcount = applications.length
  const appliedcount = applications.filter(function (app){
    return app.selection === "Applied"
  }).length
  const interviewCount = applications.filter(function (app) {
    return app.selection === "Interview";
  }).length;

  const offerCount = applications.filter(function (app) {
    return app.selection === "Offer";
  }).length;

  const rejectedCount = applications.filter(function (app) {
    return app.selection === "Rejected";
  }).length;
  //displaying the count in web
  stats.innerHTML = ""; // clear old badges first

  function addStat(label, count, className) {
    const pill = document.createElement("span");
    pill.classList.add("stat-pill", className);
    pill.textContent = `${label}: ${count}`;
    stats.appendChild(pill);
  }

  addStat("Total", totalcount, "stat-total");
  addStat("Applied", appliedcount, "stat-applied");
  addStat("Interview", interviewCount, "stat-interview");
  addStat("Offer", offerCount, "stat-offer");
  addStat("Rejected", rejectedCount, "stat-rejected");
  
}

// ============================================================================
// 6. SAVE TO BROWSER STORAGE
// Converts the "applications" array into a JSON string and saves it under
// the key "ausbildungapps" in localStorage.
// ============================================================================
function saveddata(){
localStorage.setItem("ausbildungapps", JSON.stringify(applications))
}

// ============================================================================
// 7. FILTER DROPDOWN HANDLER
// Runs whenever the user changes the filter dropdown at the top/list.
// ============================================================================
filterselect.addEventListener("change", function () {
  currentfilter = filterselect.value; // Update which status we want to filter by
  renderapps();                       // Redraw the list using the new filter
});


// CLOCK
// const clock = document.getElementById("clock")
//         function updateclock(){
//             clock.textContent = new Date().toLocaleTimeString();
//         }
//         updateclock()
//         setInterval(updateclock, 1000)