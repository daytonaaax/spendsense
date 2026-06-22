let output = document.getElementById("display");

if (output) {
    function display(num) {
        if (output.value === "Invalid") {
            output.value = "";
        }
        output.value += num;
    }

    // Trigger calculate() when the Enter key is pressed
    output.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            calculate(); // Call the calculate function
        }
        if (output.value === "Invalid") {
            // Optionally clear or handle
        }
    });

    output.addEventListener("keydown", function (event) {
        if (output.value === "Invalid") {
            // Optionally clear or handle
        }
    });

    window.onload = function () {
        output.focus();
    };

    function clearDisplay() {
        output.value = "";
    }

    function backspace() {
        output.value = output.value.slice(0, -1);
    }

    function calculate() {
        try {
            output.value = eval(output.value);
        } catch (error) {
            output.value = "Invalid";
            setTimeout(() => {
                output.value = "";
            }, 1000);
        }
    }
}
