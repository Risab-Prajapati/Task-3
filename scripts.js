const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("active");

  const icon = menuToggle.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-times");
});

let button = document.querySelector(".btn");

function validateForm() {
  let name = document.querySelector(".name").value;
  let email = document.querySelector(".email").value;
  let message = document.querySelector(".message").value;

  if (name === "" || email === "") {
    alert("Input field must be filled");
    return;
  } else {
    let submission = JSON.parse(localStorage.getItem("contacts") || "[]");
    submission.push({
      name,
      email,
      message,
    });
    localStorage.setItem("contacts", JSON.stringify(submission));
    alert("Successfully submitted");
  }
}

button.addEventListener("click", () => {
  validateForm();
});
