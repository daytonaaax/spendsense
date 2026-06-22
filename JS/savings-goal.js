const goalDisplay = document.getElementById('goal-display');
const goalNameInput = document.getElementById('goal-name');
const goalAmountInput = document.getElementById('goal-amount');

let goals = JSON.parse(localStorage.getItem('goals')) || [];

function saveGoals() {
    localStorage.setItem('goals', JSON.stringify(goals));
}

function renderGoals() {
    goalDisplay.innerHTML = '';
    goals.forEach((goal, index) => {
        const goalDiv = document.createElement('div');
        goalDiv.classList.add('goal');
        goalDiv.innerHTML = `
            <strong>${goal.name}</strong><br>
            Goal: ₱${goal.target.toLocaleString()}<br>
            Saved: ₱${goal.saved.toLocaleString()}<br>
            <progress value="${goal.saved}" max="${goal.target}"></progress><br>
            <input type="number" id="fund-amount-${index}" placeholder="₱" style="width: 150px; height: 40px; font-size: 20px; text-align: left;" 
                onkeydown="handleEnter(event, ${index})">
            <button onclick="modifyFunds(${index}, 'add')">Deposit</button>
            <button onclick="modifyFunds(${index}, 'subtract')">Withdraw</button>
            <button onclick="editGoal(${index})">Edit</button>
            <button onclick="deleteGoal(${index})">Delete</button>
        `;
        goalDisplay.appendChild(goalDiv);
    });
}

document.getElementById('add-goal-btn').addEventListener('click', () => {
    const name = goalNameInput.value.trim();
    const target = Number(goalAmountInput.value);

    if (!name || isNaN(target) || target <= 0) {
        alert('Enter a valid goal and amount.');
        return;
    }

    goals.push({ name, target, saved: 0, lastUpdated: Date.now() });
    saveGoals();
    renderGoals();

    goalNameInput.value = '';
    goalAmountInput.value = '';
});

window.addFunds = function(index) {
    goals[index].saved += 100;
    if (goals[index].saved > goals[index].target) {
        goals[index].saved = goals[index].target;
    }
    goals[index].lastUpdated = Date.now();
    saveGoals();
    renderGoals();
};

window.editGoal = function(index) {
    const newName = prompt('Edit goal name:', goals[index].name);
    const newTarget = prompt('Edit goal amount:', goals[index].target);
    if (newName && !isNaN(newTarget) && Number(newTarget) > 0) {
        goals[index].name = newName;
        goals[index].target = Number(newTarget);
        if (goals[index].saved > goals[index].target) {
            goals[index].saved = goals[index].target;
        }
        goals[index].lastUpdated = Date.now();
        saveGoals();
        renderGoals();
    }
};

window.deleteGoal = function(index) {
    if (confirm('Are you sure you want to delete this goal?')) {
        goals.splice(index, 1);
        saveGoals();
        renderGoals();
    }
};

// Initial render
renderGoals();

window.addCustomFunds = function(index) {
    const input = document.getElementById(`add-amount-${index}`);
    const amount = Number(input.value);

    if (!amount || amount <= 0) {
        alert('Enter a valid amount.');
        return;
    }

    goals[index].saved += amount;
    if (goals[index].saved > goals[index].target) {
        goals[index].saved = goals[index].target;
    }

    goals[index].lastUpdated = Date.now();
    input.value = '';
    saveGoals();
    renderGoals();
};

window.handleEnter = function(event, index) {
    if (event.key === 'Enter') {
        event.preventDefault();
        modifyFunds(index, 'add'); // default to Deposit on Enter
    }
};

window.modifyFunds = function(index, action) {
    const input = document.getElementById(`fund-amount-${index}`);
    let amount = Number(input.value);

    if (!amount || amount <= 0) {
        alert('Enter a valid amount');
        return;
    }

    if (action === 'subtract') {
        amount = -amount;
    }

    goals[index].saved += amount;

    if (goals[index].saved > goals[index].target) {
        goals[index].saved = goals[index].target;
    } else if (goals[index].saved < 0) {
        goals[index].saved = 0;
    }

    goals[index].lastUpdated = Date.now();
    input.value = '';
    saveGoals();
    renderGoals();
};
