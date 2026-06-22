// Toggle visibility for first password input
function showConfirmPassword() {
  const togglePass = document.querySelector(".confirmPass");
  togglePass.type = togglePass.type === "password" ? "text" : "password";
}

// Toggle visibility for second password input
function showConfirmPassword2() {
  const togglePass = document.querySelector(".confirmPass2");
  togglePass.type = togglePass.type === "password" ? "text" : "password";
}

// Handle Login Button Click (for login page)
const loginBtn = document.getElementById('login-btn');
if (loginBtn) {
  loginBtn.addEventListener('click', function () {
    const email = document.getElementById('email')?.value.trim();
    const password = document.getElementById('password')?.value.trim();

    if (email === '' || password === '') {
      
    } else {
      localStorage.setItem('userEmail', email);
      window.location.href = '/HTML/dashboard.html'; // Adjust as needed
    }
  });
}

// Handle Registration Submit (for registration page)
const registrationForm = document.querySelector('.form');
if (registrationForm) {
  registrationForm.addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent actual form submit

    const firstName = document.querySelector('input[placeholder="First Name"]')?.value.trim();
    const lastName = document.querySelector('input[placeholder="Last Name"]')?.value.trim();
    const email = document.querySelector('input[placeholder="E-mail"]')?.value.trim();
    const pass1 = document.querySelector('.confirmPass')?.value;
    const pass2 = document.querySelector('.confirmPass2')?.value;

    if (!firstName || !lastName || !email || !pass1 || !pass2) {
      alert('Please fill in all fields.');
      return;
    }

    if (pass1 !== pass2) {
      alert('Passwords do not match.');
      return;
    }

    // Store data (you could also store more info if needed)
    localStorage.setItem('firstName', firstName);
    localStorage.setItem('userEmail', email);

    // Redirect to dashboard
    window.location.href = '/HTML/dashboard.html';
  });
}

const displayName = document.getElementById("display-name");
if (displayName) displayName.textContent = localStorage.getItem('firstName')



  function openModal() {
  document.getElementById("termsModal").style.display = "block";
}

function closeModal() {
  document.getElementById("termsModal").style.display = "none";
}

// Optional: close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById("termsModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};
