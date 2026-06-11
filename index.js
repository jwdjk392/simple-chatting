const express = require("express");
const { Server } = require("socket.io");
const { createServer } = require("http");


const app = express();
const server = createServer(app);
const io = new Server(server);

const port = process.env.PORT || 8080;

app.use(express.static("public"))


io.on("connection", (socket) => {
    console.log("A new user had connected! @ ", socket.handshake.address);
    socket.on("message", (msg) => {
        console.log("MSG: ", msg, " / USER: ", socket.handshake.address);
        io.emit("message", msg);
    })
})

server.listen(port, () => {
    console.log("Server listening! @ ", port);
});