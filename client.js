const http = require("http");
const readline = require("readline");

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.question("Ingrese el nombre del animal: ", (nombre) => {

http.get(`http://localhost:3000/animal/${nombre}`, (res) => {

let data = "";

res.on("data", chunk => data += chunk);

res.on("end", () => {
console.log("Respuesta del servidor:");
console.log(JSON.parse(data));
rl.close();
});

});

});