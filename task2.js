document.getElementById("taskForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const x1 = Number(document.getElementById("x1").value);
    const y1 = Number(document.getElementById("y1").value);
    const x2 = Number(document.getElementById("x2").value);
    const y2 = Number(document.getElementById("y2").value);
    const x3 = Number(document.getElementById("x3").value);
    const y3 = Number(document.getElementById("y3").value);

    const result = document.getElementById("result");

    const AB = Math.hypot(x2 - x1, y2 - y1);
    const BC = Math.hypot(x3 - x2, y3 - y2);
    const CA = Math.hypot(x1 - x3, y1 - y3);

    const P = AB + BC + CA;

    const area2 = Math.abs(
        (x2 - x1) * (y3 - y1) -
        (x3 - x1) * (y2 - y1)
    );

    if (area2 < 1e-10) {
        result.textContent =
            "Ошибка: точки не образуют треугольник.";
        return;
    }

    const S = area2 / 2;

    result.textContent =
        "Периметр: " + P.toFixed(2) +
        " | Площадь: " + S.toFixed(2);
});