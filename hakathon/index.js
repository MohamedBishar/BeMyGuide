// ----- SIGN-UP FORM -----
const signupForm = document.querySelector("#signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(signupForm);
    const user = Object.fromEntries(formData.entries());
    localStorage.setItem("bemyguideUser", JSON.stringify(user));
    alert(`Welcome ${user.name}! Your account is saved locally (demo).`);
    signupForm.reset();
    window.location.href = "home.html";
  });
}

// ----- SUPPORT FORM -----
const supportForm = document.querySelector("#supportForm");
if (supportForm) {
  supportForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(supportForm);
    let msgs = JSON.parse(localStorage.getItem("supportMsgs") || "[]");
    msgs.push(Object.fromEntries(formData.entries()));
    localStorage.setItem("supportMsgs", JSON.stringify(msgs));
    alert("Thank you! We'll get back to you soon.");
    supportForm.reset();
  });
}

// ----- SWIPE / HOME CARDS -----
document.querySelectorAll(".tick").forEach((btn) => {
  btn.addEventListener("click", () => alert("You liked this profile!"));
});
document.querySelectorAll(".cross").forEach((btn) => {
  btn.addEventListener("click", () => alert("You skipped this profile."));
});

// ----- NAVBAR ACTIVE LINK (optional) -----
const currentPage = location.pathname.split("/").pop();
document.querySelectorAll(".nav-links a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.style.textDecoration = "underline";
  }
});
