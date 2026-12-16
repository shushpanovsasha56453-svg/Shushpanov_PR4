document.getElementById("taskForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const hypotenuse = Number(
        document.getElementById("hypotenuse").value
    );

    const result = document.getElementById("result");

    if (!Number.isFinite(hypotenuse) || hypotenuse <= 0) {
        result.textContent =
            "Введите положительную длину гипотенузы.";
        return;
    }

    const cathetus = hypotenuse / Math.sqrt(2);

    result.textContent =
        "Длина катета: " + cathetus.toFixed(6);
});