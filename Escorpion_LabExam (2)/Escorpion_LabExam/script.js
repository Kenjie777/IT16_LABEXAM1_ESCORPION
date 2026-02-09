function validate() {
    const name = document.getElementById("name").value.trim();
    const year = document.getElementById("year").value.trim();
    const course = document.getElementById("course").value.trim();
    const key = Number(document.getElementById("key").value);
    const msg = document.getElementById("msg");

    msg.textContent = "";

    if (!name || !year || !course || !key) {
        msg.textContent = "Please fill in all fields.";
        return null;
    }

    if (key < 1 || key > 25) {
        msg.textContent = "Key must be between 1 and 25.";
        return null;
    }

    return {
        plain: `${name.toUpperCase()} | ${year} | ${course.toUpperCase()}`,
        key: key
    };
}

function shiftChar(ch, n) {
    if (ch >= 'A' && ch <= 'Z') {
        return String.fromCharCode((ch.charCodeAt(0) - 65 + n + 26) % 26 + 65);
    }
    return ch;
}

function typeEffect(element, text, speed = 40) {
    element.textContent = "";
    let i = 0;
    let interval = setInterval(() => {
        if (i < text.length) {
            element.textContent += text[i];
            i++;
        } else {
            clearInterval(interval);
        }
    }, speed);
}

function encrypt() {
    const data = validate();
    if (!data) return;

    let result = "";
    for (let c of data.plain) result += shiftChar(c, data.key);

    typeEffect(document.getElementById("text"), data.plain);
    typeEffect(document.getElementById("output"), result);
}

function decrypt() {
    const data = validate();
    if (!data) return;

    let encrypted = "";
    for (let c of data.plain) encrypted += shiftChar(c, data.key);

    let decrypted = "";
    for (let c of encrypted) decrypted += shiftChar(c, -data.key);

    typeEffect(document.getElementById("text"), encrypted);
    typeEffect(document.getElementById("output"), decrypted);
}

function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("year").value = "";
    document.getElementById("course").value = "";
    document.getElementById("key").value = "";
    document.getElementById("msg").textContent = "";
    document.getElementById("text").textContent = "";
    document.getElementById("output").textContent = "";
}
