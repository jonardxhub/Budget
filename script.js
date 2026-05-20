let balance = 0;

function addTransaction(type) {

    const amount =
        parseFloat(document.getElementById("amount").value);

    const description =
        document.getElementById("description").value;

    const category =
        document.getElementById("category").value;

    if (isNaN(amount) || amount <= 0) {
        alert("Enter a valid amount!");
        return;
    }

    if (type === "Allowance") {
        balance += amount;
    } else {
        balance -= amount;

        if (balance < 0) {
            alert("Warning: Negative Balance!");
        }
    }

    document.getElementById("balance").innerText =
        `Balance: ₱${balance.toFixed(2)}`;

    const row = `
        <tr>
            <td>${type}</td>
            <td>₱${amount.toFixed(2)}</td>
            <td>${category}</td>
            <td>${description}</td>
        </tr>
    `;

    document.getElementById("tableBody")
        .innerHTML += row;

    document.getElementById("amount").value = "";
    document.getElementById("description").value = "";
}