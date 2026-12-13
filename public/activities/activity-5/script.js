const sampleExpenses = [
  { id: 1, title: "Lunch", amount: 120, category: "Food" },
  { id: 2, title: "Jeepney fare", amount: 30, category: "Transport" },
  { id: 3, title: "Notebook", amount: 65.50, category: "Other" }
];
const storageKey = "met-expenses-v1";
const categories = ["Food", "Transport", "Other"];
const maxAmount = 999999999.99;

const form = document.querySelector("#expense-form");
const titleInput = document.querySelector("#title");
const amountInput = document.querySelector("#amount");
const categoryInput = document.querySelector("#category");
const filters = document.querySelector("#category-filters");
const search = document.querySelector("#search");
const allCategories = filters.querySelector('[value="All"]');
const resultCount = document.querySelector("#result-count");
const clearFilters = document.querySelector("#clear-filters");
const list = document.querySelector("#expense-list");
const total = document.querySelector("#total");
const error = document.querySelector("#error");
const confirmation = document.querySelector("#confirmation");
const storageWarning = document.querySelector("#storage-warning");
const currency = new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" });

let expenses = loadExpenses();
let nextId = expenses.reduce((max, expense) => Math.max(max, expense.id), 0) + 1;

function showStorageWarning() {
  storageWarning.textContent = "Browser storage is unavailable or unreadable. Expenses shown here may reset on refresh.";
  storageWarning.hidden = false;
}

function loadExpenses() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === null) return sampleExpenses;

    const records = JSON.parse(saved);
    if (!Array.isArray(records) || !records.every(expense =>
      expense && Number.isSafeInteger(expense.id) &&
      typeof expense.title === "string" && expense.title.trim() !== "" &&
      Number.isFinite(expense.amount) && expense.amount > 0 && expense.amount <= maxAmount &&
      categories.includes(expense.category)
    )) {
      showStorageWarning();
      return sampleExpenses;
    }
    return records;
  } catch {
    showStorageWarning();
    return sampleExpenses;
  }
}

function renderExpenses() {
  const selectedCategory = filters.querySelector(":checked").value;
  const query = search.value.trim().toLowerCase();
  const visibleExpenses = expenses.filter(({ title, category }) =>
    (selectedCategory === "All" || category === selectedCategory) &&
    title.toLowerCase().includes(query)
  );

  const count = visibleExpenses.length;
  const isFiltered = selectedCategory !== "All" || search.value !== "";
  const expenseLabel = expenses.length === 1 ? "expense" : "expenses";
  resultCount.textContent = isFiltered
    ? `${count} of ${expenses.length} ${expenseLabel}`
    : `${expenses.length} ${expenseLabel}`;
  clearFilters.hidden = !isFiltered;

  const rows = visibleExpenses.map(({ id, title, amount, category }) => {
    const row = document.createElement("li");
    row.dataset.id = id;

    const details = document.createElement("div");
    details.className = "details";
    details.textContent = title;

    const label = document.createElement("small");
    label.textContent = category;
    details.append(label);

    const price = document.createElement("strong");
    price.className = "amount";
    price.textContent = currency.format(amount);

    row.append(details, price);
    return row;
  });

  list.replaceChildren(...rows);
  if (rows.length === 0) {
    const emptyRow = document.createElement("li");
    emptyRow.className = "empty";
    emptyRow.textContent = "No matching expenses. Try another search or category.";
    list.append(emptyRow);
  }

  const totalCentavos = visibleExpenses.reduce(
    (sum, expense) => sum + Math.round(expense.amount * 100), 0
  );
  total.textContent = currency.format(totalCentavos / 100);
}

function showError(field, message) {
  field.setAttribute("aria-invalid", "true");
  field.setAttribute("aria-describedby", "error");
  error.textContent = message;
  error.hidden = false;
  field.focus();
}

function clearError() {
  error.hidden = true;
  for (const field of [titleInput, amountInput]) {
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  clearError();
  confirmation.hidden = true;

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (title === "") {
    showError(titleInput, "Enter an expense title.");
    return;
  }

  if (!Number.isFinite(amount) || amount <= 0 || amount > maxAmount ||
      amountInput.validity.stepMismatch) {
    showError(amountInput, "Enter an amount from ₱0.01 to ₱999,999,999.99 with up to two decimal places.");
    return;
  }

  const newExpense = { id: nextId, title, amount, category };
  expenses = [...expenses, newExpense];
  nextId += 1;

  try {
    localStorage.setItem(storageKey, JSON.stringify(expenses));
    storageWarning.hidden = true;
  } catch {
    showStorageWarning();
  }

  const activeCategory = filters.querySelector(":checked").value;
  if (activeCategory !== "All" && activeCategory !== category) {
    allCategories.checked = true;
  }
  if (!title.toLowerCase().includes(search.value.trim().toLowerCase())) {
    search.value = "";
  }

  form.reset();
  categoryInput.value = category;
  renderExpenses();
  confirmation.textContent = "Expense added.";
  confirmation.hidden = false;
  titleInput.focus();
});

form.addEventListener("input", event => {
  confirmation.hidden = true;
  if (event.target.getAttribute("aria-invalid") === "true") {
    clearError();
  }
});
clearFilters.addEventListener("click", () => {
  search.value = "";
  allCategories.checked = true;
  renderExpenses();
  search.focus();
});
filters.addEventListener("change", renderExpenses);
search.addEventListener("input", renderExpenses);
renderExpenses();
