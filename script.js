
const addButton = document.getElementById("addCustomerBtn");
const form = document.getElementById("customerForm");
const table = document.getElementById("customerTableBody");

addButton.addEventListener("click", function() {
    form.hidden = !form.hidden;
});

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const email = document.getElementById("customerEmail").value;

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = name;

    const emailCell = document.createElement("td");
    emailCell.textContent = email;

    const statusCell = document.createElement("td");
    statusCell.textContent = "Active";

    row.append(nameCell, emailCell, statusCell);

    table.appendChild(row);

    form.reset();
    form.hidden = true;

    alert("Customer added successfully!");
});
