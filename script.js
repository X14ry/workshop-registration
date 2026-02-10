const form = document.getElementById("registrationForm");
const participantList = document.getElementById("participantList");
const emptyState = document.getElementById("emptyState");
const filter = document.getElementById("filter");
const themeToggle = document.getElementById("themeToggle");

/* ---------------- Validation ---------------- */
function showError(input, message) {
  input.parentElement.querySelector(".error").textContent = message;
}

function clearError(input) {
  input.parentElement.querySelector(".error").textContent = "";
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  const name = document.getElementById("fullName");
  const email = document.getElementById("email");
  const workshop = document.getElementById("workshop");
  const experience = document.querySelector("input[name='experience']:checked");
  const agreement = document.getElementById("agreement");

  if (name.value.trim().length < 3) {
    showError(name, "Name must be at least 3 characters");
    valid = false;
  } else clearError(name);

  if (!email.value.includes("@")) {
    showError(email, "Invalid email address");
    valid = false;
  } else clearError(email);

  if (!experience) {
    showError(form.querySelector("input[name='experience']").parentElement, "Select experience");
    valid = false;
  }

  if (!agreement.checked) {
    showError(agreement, "You must agree");
    valid = false;
  } else clearError(agreement);

  if (!valid) return;

  addParticipant(name.value, workshop.value, experience.value);
  form.reset();
});

/* ---------------- Participant Creation ---------------- */
function addParticipant(name, workshop, experience) {
  const card = document.createElement("div");
  card.classList.add("participant");
  card.dataset.workshop = workshop;

  const info = document.createElement("p");
  info.textContent = `${name} | ${workshop} | ${experience} | Active`;

  const priorityBtn = document.createElement("button");
  priorityBtn.textContent = "Toggle Priority";
  priorityBtn.classList.add("priority-btn");

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.classList.add("remove-btn");

  card.appendChild(info);
  card.appendChild(priorityBtn);
  card.appendChild(removeBtn);

  participantList.appendChild(card);
  emptyState.classList.add("hidden");
}

/* ---------------- Event Delegation ---------------- */
participantList.addEventListener("click", function (e) {
  const card = e.target.closest(".participant");

  if (e.target.classList.contains("remove-btn")) {
    participantList.removeChild(card);
    if (!participantList.children.length) {
      emptyState.classList.remove("hidden");
    }
  }

  if (e.target.classList.contains("priority-btn")) {
    card.classList.toggle("priority");
    participantList.prepend(card);
  }
});

/* ---------------- Filter ---------------- */
filter.addEventListener("change", function () {
  const cards = participantList.children;

  Array.from(cards).forEach(card => {
    if (filter.value === "All" || card.dataset.workshop === filter.value) {
      card.classList.remove("hidden");
    } else {
      card.classList.add("hidden");
    }
  });
});

/* ---------------- Theme Toggle (Bonus) ---------------- */
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});
