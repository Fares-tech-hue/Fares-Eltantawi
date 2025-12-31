const text = "Fares Eltantawi";
let index = 0;

function type() {
    if (index < text.length) {
        document.getElementById("typingName").innerHTML += text.charAt(index);
        index++;
        setTimeout(type, 120);
    }
}

window.onload = type;

document.querySelector(".contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Message sent successfully!");
});
