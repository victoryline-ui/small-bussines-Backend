import http from "node:http";

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "Text/Plain" });
  res.end("hellow world");
});

server.listen(PORT, () => {
  console.log("server is running at http://localhost:3000");
});
