const socket = io();

let id = null;

document.getElementById("output").value = "";

while (id == null || id == "") {
    id = prompt("ID 입력하기", "Anonymous" + Math.round(Math.random() * 1000))
    if (id != null && id != "") {
        document.getElementById("id").value = id
        console.log("NEWID", id)
        socket.emit("message", "NEW USER: " + id)
    }
}

document.getElementById("id-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (document.getElementById("id").value != "") {
        let previd = id
        id = document.getElementById("id").value
        console.log("NEWID", id)
        socket.emit("message", "ID CHANGE: user " + previd + " to user " + id)
    }
})

document.getElementById("text-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (document.getElementById("message").value) {
        socket.emit("message", id + ": " + document.getElementById("message").value)
        document.getElementById("message").value = '';
    }
})

socket.on("message", (msg) => {
    console.log("NEW MESSAGE", msg)
    document.getElementById("output").value += msg + "\n";
})