// Завдання 1

const form = document.getElementById("dataForm");

const fields = [
    {
        id: "fullName",
        name: "ПІБ",
        pattern: /^[А-ЯІЇЄҐ][а-яіїєґ'’\-]+\s[А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/u
    },
    {
        id: "group",
        name: "Група",
        pattern: /^[А-ЯІЇЄҐ]{2}-\d{2}$/u
    },
    {
        id: "idCard",
        name: "ID-card",
        pattern: /^[А-ЯІЇЄҐ]{2}\s№\d{6}$/u
    },
    {
        id: "birthday",
        name: "Дата народження",
        pattern: /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/
    },
    {
        id: "email",
        name: "E-mail",
        pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+\.com$/
    }
];

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;
    let result = "";

    fields.forEach(function (field) {
        const input = document.getElementById(field.id);
        const value = input.value.trim();

        if (!field.pattern.test(value)) {
            input.classList.add("error");
            isValid = false;
        } else {
            input.classList.remove("error");
            result += field.name + ": " + value + "\n";
        }
    });

    if (isValid) {
        const newWindow = window.open(
            "",
            "_blank",
            "width=500,height=400"
        );

        if (newWindow) {
            newWindow.document.title = "Введені дані";

            const heading = newWindow.document.createElement("h2");
            heading.textContent = "Введені дані";

            const content = newWindow.document.createElement("pre");
            content.textContent = result;

            newWindow.document.body.appendChild(heading);
            newWindow.document.body.appendChild(content);
        } else {
            alert(result);
        }
    }
});


// Завдання 2

const table = document.getElementById("colorTable");
const colorPicker = document.getElementById("colorPicker");

let number = 1;

for (let i = 0; i < 6; i++) {
    const row = table.insertRow();

    for (let j = 0; j < 6; j++) {
        const cell = row.insertCell();

        cell.textContent = number;
        cell.id = "cell" + number;

        number++;
    }
}


// Випадковий колір

function randomColor() {
    return "#" + Math.floor(Math.random() * 256 ** 3)
        .toString(16)
        .padStart(6, "0");
}


// Клітинка, що відповідає варіанту

const activeCell = document.getElementById("cell8");


// Наведення курсора

activeCell.addEventListener("mouseenter", function () {
    activeCell.style.backgroundColor = randomColor();
});


// Одинарний клік

activeCell.addEventListener("click", function () {
    activeCell.style.backgroundColor = colorPicker.value;
});


// Подвійний клік

activeCell.addEventListener("dblclick", function () {
    const startColumn = activeCell.cellIndex;
    const selectedColor = colorPicker.value;

    for (let i = 0; i < table.rows.length; i++) {
        for (let j = startColumn; j < 6; j += 2) {
            table.rows[i].cells[j].style.backgroundColor =
                selectedColor;
        }
    }
});