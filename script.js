
let count = 1;

function addExpense(){

    let amount = Number(document.getElementById("amount").value);
    let reason = document.getElementById("reason").value;
    let type = document.getElementById("type").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;

    if(amount === 0 || reason === "" || type === "" || category === "" || date === ""){
        alert("Please fill all fields");
        return;
    }

    let table = document.getElementById("expenseTable");

    let row = table.insertRow();

    // Color Logic
    if(amount > 5000){
        row.classList.add("red");
    }
    else if(amount > 500 && amount <= 5000){
        row.classList.add("yellow");
    }
    else{
        row.classList.add("green");
    }

    row.innerHTML = `
        <td>${count}</td>
        <td>${amount}</td>
        <td>${reason}</td>
        <td>${type}</td>
        <td>${category}</td>
        <td>${date}</td>
    `;

    count++;

    // Clear inputs
    document.getElementById("amount").value = "";
    document.getElementById("reason").value = "";
    document.getElementById("type").value = "";
    document.getElementById("category").value = "";
    document.getElementById("date").value = "";
}
