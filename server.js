const http = require("http");
const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("ies.db");

const server = http.createServer((req, res) => {

const nombreAnimal = req.url.split("/")[2];

const query = `
SELECT 
a.nombre_animal, 
a.especie, 
h.nombre AS habitat
FROM Animales a
JOIN Habitat h ON a.id_habitat = h.id_habitat
WHERE LOWER(a.nombre_animal) = LOWER(?)
`;

db.get(query, [nombreAnimal], (err, row) => {
if (err) {
res.end("Error");
} else if (!row) {
res.end("Animal no encontrado");
} else {
res.end(JSON.stringify(row));
}
});
});

server.listen(3000, () => {
console.log("Servidor escuchando en puerto 3000");
});