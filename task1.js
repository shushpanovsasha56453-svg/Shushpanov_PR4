document.getElementById("taskForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const meters = Number(document.getElementById("meters").value);

    if (!Number.isFinite(meters) || meters < 0) {
        document.getElementById("result").textContent =
            "Введите корректную длину.";
        return;
    }

    const yards = meters / 0.9144;

    document.getElementById("result").textContent =
        "Результат: " + yards.toFixed(6) + " ярда";
});