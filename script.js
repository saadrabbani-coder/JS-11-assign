
var buttons = document.querySelectorAll(".button");
var input = document.getElementById("input");
var equal = document.getElementById("equal");

window.onload = function () {
    input.value = "";
};

for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function (event) {

        var value = event.target.dataset.number;

        if (value == "AC") {
            input.value = "";
            return;
        }

        if (value == "DEL") {
            input.value = input.value.slice(0, -1);
            return;
        }

        input.value = input.value + value;
    });
}

equal.addEventListener("click", function () {

    var expression = input.value;

    try {
       expression = expression.replace(/sin\(([^)]+)\)/g, "Math.sin($1 * Math.PI / 180)");
expression = expression.replace(/cos\(([^)]+)\)/g, "Math.cos($1 * Math.PI / 180)");
expression = expression.replace(/tan\(([^)]+)\)/g, "Math.tan($1 * Math.PI / 180)");

        expression = expression.replaceAll("^2", "**2");
        expression = expression.replaceAll("^3", "**3");
        expression = expression.replaceAll("√", "Math.sqrt");
        expression = expression.replaceAll("∛", "Math.cbrt");
        expression = expression.replace(/(\d+)!/g, function (match, num) {
            return factorial(Number(num));
        });

        var result = eval(expression);

        if (isNaN(result) || !isFinite(result)) {
            alert("Invalid Expression");
            return;
        }

        if (Number.isInteger(result)) {
            input.value = result;
        } else {
            input.value = result.toFixed(2);
        }

    } catch (error) {
        alert("Error");
    }
});

function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i; 
    }
    return result;
}

