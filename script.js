// Save Data
document.getElementById("regForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Validation
    let namePattern = /^[A-Za-z]{8,}$/;
    let userPattern = /^[A-Za-z0-9_]+$/;
    let passPattern = /^(?=.*[A-Z])(?=.*[@#$%^&+=]).{8,}$/;

    if (!namePattern.test(fname) || !namePattern.test(lname)) {
        alert("Name must be at least 8 alphabets");
        return;
    }

    if (!userPattern.test(username)) {
        alert("Username invalid");
        return;
    }

    if (!passPattern.test(password)) {
        alert("Password must contain uppercase & special character");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push({fname, lname, username});
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registered Successfully!");
    document.getElementById("regForm").reset();
});


// Display Data
function loadUsers() {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let table = document.getElementById("tableBody");

    if (!table) return;

    table.innerHTML = "";

    users.forEach((user, index) => {
        table.innerHTML += `
            <tr>
                <td>${user.fname}</td>
                <td>${user.lname}</td>
                <td>${user.username}</td>
                <td>
                    <button onclick="deleteUser(${index})" class="btn btn-danger btn-sm">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteUser(index) {
    let users = JSON.parse(localStorage.getItem("users"));
    users.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(users));
    loadUsers();
}

loadUsers();