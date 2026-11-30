const http = require("http");

const PORT = process.env.PORT || 3000;

http.createServer((req, res) => {
  const now = new Date();

  const formatted =
    (now.getMonth() + 1) + "/" +
    now.getDate() + "/" +
    now.getFullYear() + " " +
    ((now.getHours() % 12) || 12) + ":" +
    now.getMinutes().toString().padStart(2, '0') + ":" +
    now.getSeconds().toString().padStart(2, '0') + " " +
    (now.getHours() >= 12 ? "pm" : "am");

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(formatted);
}).listen(PORT, () => {
  console.log(`Time server listening on port ${PORT}`);
});
