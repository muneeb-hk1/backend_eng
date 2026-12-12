module.exports = (req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ user1: "Muneeb", user2: "Ali" }));
};
