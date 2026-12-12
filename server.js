console.log("yarn added");
setTimeout(() => {
  console.warn("APK Detected");
});

const http = require("http");
const health = require("./health");
const users = require("./users");
const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    return health(req, res);
  }
  if (req.url === "/users") {
    return users(req, res);
  }
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "APK Server Running" }));
});
server.listen(7000, () => {
  console.log("Server running on port 7000");
});
