const form = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const emailInput = document.getElementById("email");
const tableBody = document.getElementById("userTable");
const submitBtn = document.getElementById("submitBtn");

let users = JSON.parse(localStorage.getItem("users")) || [];
let editIndex = -1;

renderUsers();

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!validateForm()) return;

    const user = {
        name: nameInput.value.trim(),
        age: ageInput.value.trim(),
        email: emailInput.value.trim()
    };

    if (editIndex === -1) {
        users.push(user);
        showAlert("تمت الإضافة بنجاح", "green");
    } else {
        users[editIndex] = user;
        showAlert("تم التعديل بنجاح", "blue");
        editIndex = -1;
        submitBtn.textContent = "Add User";
    }

    saveUsers();
    renderUsers();
    form.reset();
});

function renderUsers() {
    tableBody.innerHTML = "";

    users.forEach((user, index) => {
        tableBody.innerHTML += `
            <tr>
                <td class="border p-2">${user.name}</td>
                <td class="border p-2">${user.age}</td>
                <td class="border p-2">${user.email}</td>

                <td class="border p-2">

                    <button
                        onclick="editUser(${index})"
                        class="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                        Edit
                    </button>

                    <button
                        onclick="deleteUser(${index})"
                        class="bg-red-500 text-white px-3 py-1 rounded"
                    >
                        Delete
                    </button>

                </td>
            </tr>
        `;
    });
}

function editUser(index) {

    nameInput.value = users[index].name;
    ageInput.value = users[index].age;
    emailInput.value = users[index].email;

    editIndex = index;

    submitBtn.textContent = "Update User";
}

function deleteUser(index) {

    const confirmDelete = confirm("هل أنت متأكد من الحذف؟");

    if (confirmDelete) {
        users.splice(index, 1);

        saveUsers();
        renderUsers();

        showAlert("تم الحذف بنجاح", "red");
    }
}

function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users));
}

function validateForm() {

    let valid = true;

    clearErrors();

    const name = nameInput.value.trim();
    const age = Number(ageInput.value);
    const email = emailInput.value.trim();

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {
        showError(nameInput, "nameError", "الاسم مطلوب");
        valid = false;
    } else if (name.length < 3) {
        showError(nameInput, "nameError", "الاسم يجب أن يكون 3 أحرف على الأقل");
        valid = false;
    }

    if (!ageInput.value) {
        showError(ageInput, "ageError", "العمر مطلوب");
        valid = false;
    } else if (age < 1 || age > 120) {
        showError(ageInput, "ageError", "العمر بين 1 و 120");
        valid = false;
    }

    if (email === "") {
        showError(emailInput, "emailError", "البريد الإلكتروني مطلوب");
        valid = false;
    } else if (!emailRegex.test(email)) {
        showError(emailInput, "emailError", "صيغة البريد الإلكتروني غير صحيحة");
        valid = false;
    }

    return valid;
}

function showError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    input.classList.add("border-red-500");
}

function clearErrors() {

    document.querySelectorAll("small").forEach(el => {
        el.textContent = "";
    });

    document
        .querySelectorAll("input")
        .forEach(input => {
            input.classList.remove("border-red-500");
        });
}

function showAlert(message, color) {

    const alertBox = document.getElementById("alertBox");

    alertBox.textContent = message;
alertBox.className = `mb-4 p-3 rounded text-white bg-${color}-500;`
    alertBox.classList.remove("hidden");

    setTimeout(() => {
        alertBox.classList.add("hidden");
    }, 3000);
}