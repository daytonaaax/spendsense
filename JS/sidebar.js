function toggleSidebar(){
    const sidebar = document.querySelector(".sidebar");
    const darken = document.querySelector(".darken");
    const income = document.querySelector(".income-expense")
    const dash = document.querySelector(".dashboard")
    sidebar.classList.toggle("open");
    darken.classList.toggle("open");
    income.classList.toggle("open");
    dash.classList.toggle("open");
}



const toggle = document.getElementById('darkToggle');
const sidebar = document.querySelector(".sidebar");

// Load saved theme on page load
if (localStorage.getItem("theme") === "dark") {
    toggle.checked = true;
    document.body.classList.add("dark-mode");
    sidebar.classList.add("dark-mode");
}

// When switch is toggled
toggle.addEventListener('change', function () {
    if (this.checked) {
        document.body.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    }
});

// When switch is toggled
toggle.addEventListener('change', function () {
    if (this.checked) {
        sidebar.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
    } else {
        sidebar.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    }
});



  document.querySelectorAll("button[data-target]").forEach(button => {
    button.addEventListener("click", () => {
      const targetPage = button.getAttribute("data-target");
      window.location.href = targetPage;
    });
  });



//darkmode ng lahat
// dashboard
toggle.addEventListener('change', function () {
    if (this.checked) {
        document.body.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    }
});


//calendar
