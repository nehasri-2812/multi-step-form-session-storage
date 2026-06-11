
function nextStep(step) {
  if (step === 1) {
    const name = document.getElementById("name").value;
    sessionStorage.setItem("name", name);
    document.getElementById("step1").classList.add("hidden");
    document.getElementById("step2").classList.remove("hidden");
  }

  if (step === 2) {
    const email = document.getElementById("email").value;
    sessionStorage.setItem("email", email);

    document.getElementById("step2").classList.add("hidden");
    document.getElementById("step3").classList.remove("hidden");

    showReview();
  }
}

function prevStep(step) {
  if (step === 2) {
    document.getElementById("step2").classList.add("hidden");
    document.getElementById("step1").classList.remove("hidden");
  }

  if (step === 3) {
    document.getElementById("step3").classList.add("hidden");
    document.getElementById("step2").classList.remove("hidden");
  }
}

function showReview() {
  document.getElementById("showName").innerText =
    sessionStorage.getItem("name");

  document.getElementById("showEmail").innerText =
    sessionStorage.getItem("email");
}

function submitForm() {
  alert("Form submitted successfully 🎉");

  // Clear session data
  sessionStorage.clear();

  location.reload();
}

// Restore data if page reloads (same tab)
window.onload = () => {
  if (sessionStorage.getItem("name")) {
    document.getElementById("name").value =
      sessionStorage.getItem("name");
  }

  if (sessionStorage.getItem("email")) {
    document.getElementById("email").value =
      sessionStorage.getItem("email");
  }
};