var date = document.querySelector("#date");

const today = new Date();

// add 10 days
today.setDate(today.getDate() + 10);

// add 3 hours
today.setHours(today.getHours() - 3);

const day = String(today.getDate()).padStart(2, "0");
const month = String(today.getMonth() + 1).padStart(2, "0");
const year = today.getFullYear();

const hours = String(today.getHours()).padStart(2, "0");
const minutes = String(today.getMinutes()).padStart(2, "0");

const formattedDate = `${day}-${month}-${year} at ${hours}:${minutes}`;

date.innerText = "Your order will be dispatched on " + formattedDate;


