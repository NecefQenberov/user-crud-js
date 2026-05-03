const avatar = document.getElementById("avatar");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const registerForm = document.getElementById("register");
const tbody = document.querySelector("tbody");


let users = JSON.parse(localStorage.getItem("users")) || [];
let id = users.length;

render();

registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const file = avatar.files[0];
    const reader = new FileReader();

    if (file) {
        reader.onload = function () {
            const base64 = reader.result;

            users.push({
                id: ++id,
                fullName: fullname.value,
                email: email.value,
                password: password.value,
                avatar: base64
            });

            localStorage.setItem("users", JSON.stringify(users));
            registerForm.reset();
            render();
        };

        reader.readAsDataURL(file);
    }
});


tbody.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
        const userId = Number(e.target.dataset.id);

        users = users.filter(u => u.id !== userId);
        localStorage.setItem("users", JSON.stringify(users));
        render();
    }
});

function render() {
    tbody.innerHTML = "";

    users.forEach(usr => {
        tbody.innerHTML += `
        <tr class="border-b hover:bg-gray-50 transition">
            <td class="py-3">${usr.id}</td>
            <td>
                <img src="${usr.avatar}" class="w-10 h-10 rounded-full object-cover">
            </td>
            <td>${usr.fullName}</td>
            <td>${usr.email}</td>
            <td>${usr.password}</td> 
            <td class="flex gap-3 py-3">

              <button class="bg-green-500 hover:bg-green-600 text-white font-medium rounded-md px-4 py-2">
                Update
              </button>

              <button 
                data-id="${usr.id}"
                class="delete-btn bg-red-500 hover:bg-red-600 text-white font-medium rounded-md px-4 py-2">
                Delete
              </button>

            </td>
        </tr>`;
    });
}