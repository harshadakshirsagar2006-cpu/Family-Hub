

function getData(key) {
    return JSON.parse(localStorage.getItem(key) || "[]");
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function addRow(listId, key, text) {
    let data = getData(key);
    data.push(text);
    saveData(key, data);
    renderList(listId, key);
}

function renderList(listId, key) {
    const list = document.getElementById(listId);
    list.innerHTML = "";

    getData(key).forEach((item, index) => {
        let li = document.createElement("li");
        li.append(document.createTextNode(item));

        let btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.onclick = () => {
            let data = getData(key);
            data.splice(index, 1);
            saveData(key, data);
            renderList(listId, key);
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}

function openSection(id) {
    document.querySelectorAll(".panel").forEach(panel => {
        panel.style.display = "none";
    });

    document.querySelector(".grid").style.display = "none";
    document.querySelector(".welcome").style.display = "none";

    document.getElementById(id).style.display = "block";
    document.querySelector(".back").style.display = "block";
}

function goHome() {
    document.querySelectorAll(".panel").forEach(panel => {
        panel.style.display = "none";
    });

    document.querySelector(".grid").style.display = "grid";
    document.querySelector(".welcome").style.display = "block";
    document.querySelector(".back").style.display = "none";
}

// Grocery
function addGrocery() {
    let input = document.getElementById("groceryInput");
    if (!input.value.trim()) return;
    addRow("groceryList", "groceries", input.value.trim());
    input.value = "";
}

// Expenses
function addExpense() {
    let name = document.getElementById("expenseName");
    let amount = document.getElementById("expenseAmount");

    if (!name.value.trim() || amount.value === "" ||
        !Number.isFinite(Number(amount.value)) ||
        Number(amount.value) <= 0) return;

    let expenses = getData("expenses");
    expenses.push({
        name: name.value.trim(),
        amount: Number(amount.value)
    });

    saveData("expenses", expenses);
    renderExpenses();

    name.value = "";
    amount.value = "";
}

function renderExpenses() {
    let list = document.getElementById("expenseList");
    let expenses = getData("expenses");
    let total = 0;

    list.innerHTML = "";

    expenses.forEach((item, index) => {
        total += item.amount;

        let li = document.createElement("li");
        li.textContent = item.name + " - ₹" + item.amount;

        let btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.onclick = () => {
            expenses.splice(index, 1);
            saveData("expenses", expenses);
            renderExpenses();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}

// Reminders
function addReminder() {
    let input = document.getElementById("reminderInput");
    if (!input.value.trim()) return;
    addRow("reminderList", "reminders", input.value.trim());
    input.value = "";
}

// Memories
function addMemory() {
    let input = document.getElementById("memoryInput");
    if (!input.value.trim()) return;
    addRow("memoryList", "memories", input.value.trim());
    input.value = "";
}

// Calendar
function addEvent() {
    let date = document.getElementById("eventDate");
    let name = document.getElementById("eventName");

    if (!date.value || !name.value.trim()) return;

    addRow("eventList", "events",
        date.value + " - " + name.value.trim());

    name.value = "";
    date.value = "";
}

// Load saved data
function loadApp() {
    renderList("groceryList", "groceries");
    renderList("reminderList", "reminders");
    renderList("memoryList", "memories");
    renderList("eventList", "events");
    renderExpenses();
    goHome();
}

loadApp();
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(() => console.log("App Ready!"))
            .catch(error => console.log(error));
    });
}
