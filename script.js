const STORAGE_KEY = "habits";
const MAX_NAME_LENGTH = 80;

const form = document.getElementById("habitForm");
const input = document.getElementById("habitInput");
const hint = document.getElementById("habitHint");
const list = document.getElementById("habitList");
const stats = document.getElementById("habitStats");

// Read saved habits; broken or foreign data must never stop the app from starting.
function loadHabits() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(data)) return [];
    return data
      .filter(h => h && typeof h.name === "string" && h.name.trim() !== "")
      .map((h, i) => ({
        id: Number.isFinite(h.id) ? h.id : Date.now() + i,
        name: h.name.trim().slice(0, MAX_NAME_LENGTH),
        done: h.done === true,
        progress: h.done === true ? 100 : 0
      }));
  } catch (error) {
    return [];
  }
}

let habits = loadHabits();

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  } catch (error) {
    // Storage full or blocked (private mode): keep working in memory.
  }
}

function showHint(message) {
  hint.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function addHabit(text) {
  const name = text.trim();
  if (!name) {
    showHint("Please type a habit first.");
    input.focus();
    return;
  }

  habits.push({
    id: Date.now(),
    name: name.slice(0, MAX_NAME_LENGTH),
    done: false,
    progress: 0
  });

  input.value = "";
  showHint("");
  saveData();
  render();
}

function toggleHabit(id) {
  habits = habits.map(h =>
    h.id === id ? { ...h, done: !h.done, progress: h.done ? 0 : 100 } : h
  );
  saveData();
  render();
}

function deleteHabit(id) {
  habits = habits.filter(h => h.id !== id);
  saveData();
  render();
}

// Build rows with DOM nodes and textContent so a habit name is never parsed as HTML.
function createHabitRow(habit) {
  const row = document.createElement("div");
  row.className = "habit" + (habit.done ? " done" : "");
  row.dataset.id = String(habit.id);

  const info = document.createElement("div");
  info.className = "habit-info";

  const name = document.createElement("strong");
  name.textContent = habit.name;

  const progress = document.createElement("div");
  progress.className = "progress";
  const bar = document.createElement("div");
  bar.className = "progress-bar";
  bar.style.width = habit.progress + "%";
  progress.appendChild(bar);

  info.append(name, progress);

  const actions = document.createElement("div");
  actions.className = "habit-actions";

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "toggle";
  toggle.dataset.action = "toggle";
  toggle.textContent = habit.done ? "Undo" : "Done";

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "delete";
  remove.dataset.action = "delete";
  remove.textContent = "✕";
  remove.setAttribute("aria-label", "Delete habit: " + habit.name);
  remove.title = "Delete habit";

  actions.append(toggle, remove);
  row.append(info, actions);
  return row;
}

function render() {
  list.replaceChildren();

  if (habits.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No habits yet. Add your first one above.";
    list.appendChild(empty);
    stats.textContent = "";
    return;
  }

  habits.forEach(habit => list.appendChild(createHabitRow(habit)));

  const done = habits.filter(h => h.done).length;
  stats.textContent = `${done} of ${habits.length} done`;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  addHabit(input.value);
});

input.addEventListener("input", () => {
  if (input.value.trim()) showHint("");
});

list.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.closest(".habit").dataset.id);
  if (button.dataset.action === "toggle") toggleHabit(id);
  if (button.dataset.action === "delete") deleteHabit(id);
});

render();
