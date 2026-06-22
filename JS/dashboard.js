    const tips = [
        "Track spendings to help identify areas where you can save money.",
        "Make a “Pros and Cons” list for major or unnecessary purchases.",
        "Student discounts help you save money on things.",
        "Learn to distinguish needs from wants.",
        "Don't make impulse purchases.",
        "A monthly budget shows what you plan to earn and what you actually spend.",
    ];

    const tipElement = document.getElementById("tipid-tips");
    let currentIndex = 0;

    function showNextTip() {
        tipElement.textContent = "💡 " + tips[currentIndex];
        currentIndex = (currentIndex + 1) % tips.length; // loops back to 0 when it reaches the end
    }

    // Show the first tip immediately
    showNextTip();

    // Change the tip every 5 seconds
    setInterval(showNextTip, 2000);


const scrollContainer = document.querySelector('.scrollx');
const scrollAmount = 330; // width of one card + gap (adjust if needed)

window.addEventListener('keydown', (event) => {
    if (event.code === 'ArrowRight') {
        scrollContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    } else if (event.code === 'ArrowLeft') {
        scrollContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
});

function renderLatestUpdatedGoalDonut() {
    const raw = localStorage.getItem('goals');
    if (!raw) return;

    const goals = JSON.parse(raw);
    if (!goals.length) return;

    // Find the goal with the most recent lastUpdated timestamp
    const latest = goals.reduce((latestGoal, currentGoal) => {
        return (currentGoal.lastUpdated || 0) > (latestGoal.lastUpdated || 0) ? currentGoal : latestGoal;
    });

    const saved = latest.saved;
    const target = latest.target;
    const percent = Math.min(Math.round((saved / target) * 100), 100);

    // Update donut chart
    const donut = document.querySelector('.donut-chart');
    if (!donut) return;

    donut.style.background = `conic-gradient(
rgb(247, 159, 172) 0% ${percent}%,
#F0C9CFff ${percent}% 100%
    )`;

    // Update text inside chart
    document.getElementById('donut-percent').textContent = `${percent}%`;
    document.getElementById('goal-label').textContent = `${latest.name}: ₱${saved} / ₱${target}`;
}

window.addEventListener('DOMContentLoaded', renderLatestUpdatedGoalDonut);
