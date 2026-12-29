const form = document.getElementById("emailForm");
const emailInput = document.getElementById("emailInput");
const msg = document.getElementById("msg");
const faqButtons = document.querySelectorAll(".faq-q");

form.onsubmit = function (e) {
  e.preventDefault();
  const email = emailInput.value.trim();

  if (email === "" || !email.includes("@")) {
    msg.textContent = "Please enter a valid email address.";
    msg.className = "msg err";
    return;
  }

  msg.textContent = "Welcome! Membership started for " + email;
  msg.className = "msg";
  emailInput.value = "";
};

for (let i = 0; i < faqButtons.length; i++) {
  faqButtons[i].onclick = function () {
    const item = faqButtons[i].parentElement;
    const isOpen = item.classList.contains("open");

    for (let j = 0; j < faqButtons.length; j++) {
      faqButtons[j].parentElement.classList.remove("open");
    }

    if (!isOpen) {
      item.classList.add("open");
    }
  };
}
