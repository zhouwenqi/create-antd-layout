import { createServer } from "node:http";


const routes = {
  "/api/auth/login": () => ({
    accessToken: "xx35xx3323423",
  }),
  "/api/auth/me": () => ({
    id: "10001",
    avatar:"https://api.dicebear.com/9.x/miniavs/svg?seed="+Math.ceil(Math.random()*10),
    username: "AdminUI",
    nickname: "Administrator",
    role:["admin"],    
    email:"manager@gmail.com",
    permissions: [
      "setting:admin",
      "config:theme",
      "config:layoutType",
      "logs:reverse",
      "product:delete",
      "product:create",
      "order:create",
      "order:list",
    ],
  }),
};

/**
 * This is just a simulated mock data request service, do not use it in real production environments
 */
const server = createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  const handler = routes[url.pathname];

  if (!handler) {
    res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify({ message: "Not Found" }));
  }

  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(handler()));
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Mock server running at http://localhost:${PORT}`);
  console.log(`  GET http://localhost:${PORT}/api/auth/login`);
  console.log(`  GET http://localhost:${PORT}/api/auth/me`);
});