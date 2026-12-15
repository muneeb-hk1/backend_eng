const http = require("http");
const server = http.createServer((req, res) => {
  console.log(req.method, req.url);
  res.setHeader("Content-Type", "application/json");
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200);
    return res.end(JSON.stringify({ message: "APK Running" }));
  }
  if (req.method === "POST" && req.url === "/users") {
    const users = { user1: "Muneeb", user2: "Ali" };
    res.writeHead(200);
    return res.end(JSON.stringify(users));
  }
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200);
    return res.end(JSON.stringify({ message: "APK health Running" }));
  }

  res.writeHead(404);
  res.end(JSON.stringify({ message: "Not Found" }));
});

server.listen(7000, () => {
  console.log("Server is running on port 7000");
});
