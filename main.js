
const changeColor = prompt ("Введите цвет на английском языке") .toLowerCase().trim();
let color = document.body.style.color
document.body.style.color = changeColor
if (document.body.style.color !== "" ) {
    document.body.style.backgroundColor = changeColor
    document.getElementById("color").innerText = "Фон изменен на " + changeColor
}else {
    document.body.style.color = color
    document.getElementById("color").innerText = "Ошибка! Введите корректный цвет"
}
if(changeColor === "black") {
    document.getElementById("color").style.color = "white"
}

