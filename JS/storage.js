
// categ buttons
const foodBtn = document.querySelector(".food");
const dailyBtn = document.querySelector(".daily");
const educBtn = document.querySelector(".educ");
const transpoBtn = document.querySelector(".transpo");
const dailyEBtn = document.querySelector(".daily-e");
const educEBtn = document.querySelector(".educ-e");

// save value clear disp
function saveToCategory(categoryKey) {
    let value = Number(output.value);
    if (!isNaN(value) && value !== 0) {
        // Add to previous value if exists
        let prev = Number(localStorage.getItem(categoryKey)) || 0;
        let newValue = prev + value;
        localStorage.setItem(categoryKey, newValue);
        output.value = '';
    }
}

// Income categ
if (dailyBtn) dailyBtn.addEventListener('click', () => saveToCategory('amount-de'));
if (educBtn) educBtn.addEventListener('click', () => saveToCategory('amount-ee'));
//Expense cat
if (transpoBtn) transpoBtn.addEventListener('click', () => saveToCategory('amount-ti'));
if (foodBtn) foodBtn.addEventListener('click', () => saveToCategory('amount-fi'));
if (dailyEBtn) dailyEBtn.addEventListener('click', () => saveToCategory('amount-ci'));
if (educEBtn) educEBtn.addEventListener('click', () => saveToCategory('amount-ei'));


window.addEventListener('DOMContentLoaded', () => {
    // Income
    const de = document.getElementById('amount-de');
    if (de) de.textContent = localStorage.getItem('amount-de') || 0;

    const ee = document.getElementById('amount-ee');
    if (ee) ee.textContent = localStorage.getItem('amount-ee') || 0;

    // Expense
    const ti = document.getElementById('amount-ti');
    if (ti) ti.textContent = localStorage.getItem('amount-ti') || 0;

    const fi = document.getElementById('amount-fi');
    if (fi) fi.textContent = localStorage.getItem('amount-fi') || 0;

    const ci = document.getElementById('amount-ci');
    if (ci) ci.textContent = localStorage.getItem('amount-ci') || 0;

    const ei = document.getElementById('amount-ei');
    if (ei) ei.textContent = localStorage.getItem('amount-ei') || 0;


    //dashboard update
    const dashboarddisp = document.querySelector(".current-money");
    if (dashboarddisp) {
        const total =
            Number(localStorage.getItem('amount-de') || 0) +
            Number(localStorage.getItem('amount-ee') || 0) -
            Number(localStorage.getItem('amount-ti') || 0) -
            Number(localStorage.getItem('amount-fi') || 0) -
            Number(localStorage.getItem('amount-ci') || 0) -
            Number(localStorage.getItem('amount-ei') || 0);

        dashboarddisp.textContent = total;
    }

    const deD = document.getElementById('daily-i-dash');
    if (deD) deD.textContent = localStorage.getItem('amount-de') || 0;

    const eeD = document.getElementById('educ-i-dash');
    if (eeD) eeD.textContent = localStorage.getItem('amount-ee') || 0;

    const tiD = document.getElementById('trans-e-dash');
    if (tiD) tiD.textContent = localStorage.getItem('amount-ti') || 0;

    const fiD = document.getElementById('food-e-dash');
    if (fiD) fiD.textContent = localStorage.getItem('amount-fi') || 0;

    const diD = document.getElementById('daily-e-dash');
    if (diD) diD.textContent = localStorage.getItem('amount-ci') || 0;

    const eiD = document.getElementById('educ-e-dash');
    if (eiD) eiD.textContent = localStorage.getItem('amount-ei') || 0;

});




//remove all data

const allKeys = [
  'amount-de',
  'amount-ee',
  'amount-ti',
  'amount-fi',
  'amount-ci',
  'amount-ei'
];

window.addEventListener('keydown', (event) => {
    if (event.code === 'KeyP') {
        allKeys.forEach(key => localStorage.removeItem(key));
        location.reload(); // Refresh to reflect cleared values in the UI
        alert("All saved budget data cleared.");
    }
});

//remove expense
const expenseKeys = ['amount-ti', 'amount-fi', 'amount-ci', 'amount-ei'];

window.addEventListener('keydown', (event) => {
    if (event.code === 'KeyO') {
        expenseKeys.forEach(key => localStorage.removeItem(key));
        location.reload(); // Refresh to update the display if needed
        alert("Expense data cleared.");
    }
});

//remove incomes
const incomeKeys = ['amount-de', 'amount-ee'];

window.addEventListener('keydown', (event) => {
    if (event.code === 'KeyI') {
        incomeKeys.forEach(key => localStorage.removeItem(key));
        location.reload();
        alert("Income data cleared.");
    }
});
