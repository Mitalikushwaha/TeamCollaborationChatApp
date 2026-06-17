const menuItems = document.querySelectorAll(".menu-item > a");

menuItems.forEach(item => {
    item.addEventListener("click", function(e) {
        e.preventDefault();

        const submenu = this.nextElementSibling;

        submenu.classList.toggle("show");
    });
});  

console.log("JS loaded");
const data = [
    "Aman Sharma",
    "Riya Patel",
    "Dev Team",
    "Design Channel",
    "Development Channel",
    "Project Meeting",
    "Bug Fix Discussion",
    "UI Design File",
    "Marketing Team",
    "Client Feedback",
    "Backend Updates",
    "Frontend Tasks",
    "#general",
    "#development",
    "#random",
    "Open Settings",
    "Daily Standup",
    "Frequently Contacted",
    "Pinned Messages"

];

const input = document.querySelector(".typebox");
const list = document.getElementById("list");

input.addEventListener("input", function () {

    const value = this.value.toLowerCase();

    list.innerHTML = "";

    if (value === "") return;

    const filtered = data.filter(item =>
        item.toLowerCase().includes(value)
    );

    filtered.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;

        li.addEventListener("click", function () {
            input.value = item;
            list.innerHTML = "";
        });

        list.appendChild(li);
    });
});
