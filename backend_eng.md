**Goal:** Backend engineering ke fundamentals samajhna aur independently APIs build, test aur debug karna.

**Stack:** JavaScript, Node.js, Express, PostgreSQL, pg (node-postgres), Postman.

**Daily time:** 90 minutes (suggested; difficult topics ke liye extra time le sakte ho).

ShipSafer ke production code se alag `backend-practice` folder use karo. Is week authentication, actual GitHub integration, Docker aur Redis scope mein nahi hain.

## Daily routine

| Time   | Activity                                      |
| ------ | --------------------------------------------- |
| 25 min | Concepts read karo aur apne words mein samjho |
| 5 min  | Break                                         |
| 40 min | Khud implementation karo                      |
| 15 min | Code break, test aur debug karo               |
| 5 min  | Notes likho                                   |

AI ko teacher ki tarah use karo: pehle khud attempt, phir hint, phir code review. Complete solution immediately mat maango.

## Day 1 — Backend and HTTP fundamentals

### Concepts

- **Client:** Browser, mobile app ya Postman jo server se data request karta hai.
- **Server:** Program jo incoming requests receive karta hai, logic execute karta hai aur response bhejta hai. Node.js JavaScript ko browser ke bahar run karne ka runtime hai.
- **Port:** Machine par network service ka numbered endpoint. `localhost:4000` mein localhost tumhari machine hai aur 4000 server ka port hai.
- **HTTP:** Client aur server ke beech request/response exchange ke rules.
- **Request:** Client ka message, jisme method, URL, headers aur optional body hoti hai.
- **Response:** Server ka reply, jisme status code, headers aur optional body hoti hai.
- **Headers:** Message ke baare mein metadata. `Content-Type: application/json` batata hai ki body JSON hai.
- **Body:** Actual data, jaise user ka name aur email.
- **JSON:** Text format jisme structured data exchange hota hai. JavaScript object aur JSON text same cheez nahi hain.

| Method | Purpose                                           |
| ------ | ------------------------------------------------- |
| GET    | Data read karna                                   |
| POST   | Resource create karna ya action perform karna     |
| PUT    | Resource ki complete representation replace karna |
| PATCH  | Partial update                                    |
| DELETE | Resource remove karna                             |

### Small example

```js
const http = require("node:http");
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Hello" }));
});
server.listen(4000);
```

- `require`: Built-in HTTP module import karta hai.
- `createServer`: Server banata hai; callback har incoming request par execute hota hai.
- `req`: Node se milne wala incoming request object.
- `res`: Response send karne ka object.
- `writeHead`: Status aur headers set karta hai.
- `JSON.stringify`: Object ko JSON text banata hai.
- `end`: Response complete karta hai.
- `listen`: Port par incoming connections accept karna start karta hai.

### Practical task

`node -v` se Node installation verify karo. `server.js` create karo aur `node server.js` run karo. Express use nahi karna.

| Endpoint     | Expected result     |
| ------------ | ------------------- |
| GET /        | Welcome message     |
| GET /health  | Server running, 200 |
| GET /users   | Users array, 200    |
| GET /unknown | Not found, 404      |

`req.method` aur `req.url` log karo. Browser aur Postman se requests bhejo. Server stop karke request dobara bhejo aur difference observe karo.

### Completion checklist

- [ ] Server independently start kiya.
- [ ] Chaar endpoints test kiye.
- [ ] Explain kar sakta hoon req/res kahan se aate hain aur res.end kyun chahiye.
- [ ] Port, headers, body aur status code ka difference samjha.

Resource: https://nodejs.org/en/learn/modules/anatomy-of-an-http-transaction

## Day 2 — REST API and CRUD

### Concepts

- **API:** Defined interface jiske through software ek doosre se communicate karte hain.
- **REST:** Resource-oriented architectural style; HTTP APIs mein resources ko URLs aur methods se represent karna common hai. Har HTTP API REST nahi hoti.
- **Route:** Method aur path ko handler se map karta hai.
- **Endpoint:** API ka accessible method/path combination, e.g. `GET /users`.
- **Route parameter:** `/users/5` mein 5 user identifier hai.
- **Query parameter:** `/users?limit=5` mein limit filtering/pagination ke liye input hai.
- **Request body:** POST/PATCH mein client se bheja gaya data.
- **CRUD:** Create, Read, Update, Delete.
- **JSON.parse:** JSON text ko JS value mein convert karta hai; invalid JSON par error throw karta hai.
- **JSON.stringify:** JS value ko JSON text banata hai.
- **In-memory storage:** Array process memory mein rehti hai; restart par changes lost ho jate hain.

### Request body internally kaise aati hai?

```js
let body = "";
for await (const chunk of req) {
  body += chunk;
}
const data = JSON.parse(body);
```

HTTP request body stream ke chunks mein aa sakti hai. Loop chunks collect karta hai, phir JSON.parse data read karta hai. Is learning example mein UTF-8 text ke liye pehle `req.setEncoding('utf8')` use karo. Real server mein body size limit aur invalid JSON handling bhi zaroori hai.

### Practical task: User Management API

JavaScript array use karo. User fields: `id`, `name`, `email`. Unique IDs ke liye `crypto.randomUUID()` use kar sakte ho.

| Method | Path       | Task                   |
| ------ | ---------- | ---------------------- |
| GET    | /users     | All users              |
| GET    | /users/:id | Single user            |
| POST   | /users     | Create user            |
| PATCH  | /users/:id | Update provided fields |
| DELETE | /users/:id | Remove user            |

Hints: `new URL(req.url, 'http://localhost')` se pathname/searchParams read karo. `find`, `push`, `filter` use karo. Postman mein JSON body bhejo. PATCH mein omitted fields preserve karo.

### Completion checklist

- [ ] All five endpoints working.
- [ ] Create, update, delete ke baad GET se verify kiya.
- [ ] Missing ID par 404 return kiya.
- [ ] Server restart karke data loss observe kiya.
- [ ] Route parameter, query parameter aur body ka difference explain kiya.

Resource: https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods

## Day 3 — Validation and error handling

### Concepts

- **Validation:** Input expected rules follow karta hai ya nahi check karna. Frontend validation bypass ho sakti hai, isliye backend validation mandatory hai.
- **Type checking:** `typeof name === 'string'` check karta hai ki name string hai.
- **trim():** Leading/trailing whitespace remove karta hai. Blank names reject karne mein useful hai.
- **try/catch:** Try block mein throw hui error ya awaited rejected Promise catch kar sakta hai. Har unrelated asynchronous error automatically catch nahi hoti.
- **throw:** Error signal karta hai aur current execution path interrupt karta hai.
- **Early return:** Invalid input par response bhejkar handler immediately stop karna, taaki invalid data save na ho.
- **Business rule:** Product-specific condition, jaise email unique hona.

```js
if (typeof data.name !== "string" || !data.name.trim()) {
  // Send 400 response and return from handler.
}
```

Pehla condition type check karta hai; `||` short-circuit ki wajah se invalid type par trim execute nahi hota.

| Status | Meaning                         |
| ------ | ------------------------------- |
| 200    | Successful request              |
| 201    | Resource created                |
| 204    | Success, no response body       |
| 400    | Invalid request                 |
| 401    | Authentication required/invalid |
| 403    | Request not permitted           |
| 404    | Resource not found              |
| 409    | Conflict, e.g. duplicate email  |
| 500    | Unexpected server error         |

### Practical task

Day 2 API improve karo. JSON body object honi chahiye, null ya array nahi. Name non-empty string, email basic valid format, duplicate email reject. PATCH mein supplied fields validate karo. Malformed JSON ko catch karke 400 return karo. Unexpected errors ko log karo, client ko generic 500 message do; internal stack trace expose mat karo.

| Test input                              | Expected |
| --------------------------------------- | -------- |
| Valid name/email                        | 201      |
| Name: 123                               | 400      |
| Name: empty or whitespace               | 400      |
| Email: invalid-email                    | 400      |
| Missing email                           | 400      |
| Duplicate email                         | 409      |
| Invalid JSON                            | 400      |
| Unknown user ID                         | 404      |
| Deliberately simulated unexpected error | 500      |

Basic email format validation actual mailbox existence prove nahi karti.

### Completion checklist

- [ ] All edge cases tested.
- [ ] Invalid requests array modify nahi karti.
- [ ] 400 vs 500 explain kar sakta hoon.
- [ ] Early return aur try/catch ka purpose samjha.

Resource: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status

## Day 4 — Async programming and Express middleware

### Concepts

- **Synchronous:** Current operation complete hone tak next JS statement wait karta hai.
- **Asynchronous:** I/O ya timer ka result later available ho sakta hai; JS other work process kar sakti hai.
- **Promise:** Future result represent karta hai: pending, fulfilled, rejected.
- **async:** Function Promise return karta hai.
- **await:** Current async function ko Promise settle hone tak suspend karta hai; poore server ko normally block nahi karta.
- **Event loop:** Ready callbacks aur asynchronous completions ko process karne mein help karta hai. Long CPU-heavy synchronous code event loop block kar sakta hai.
- **Express:** Node HTTP server ke upar routing, middleware aur response helpers provide karta hai.
- **Middleware:** Request processing pipeline ka function jo request inspect/modify kar sakta hai, response bhej sakta hai ya next middleware ko control de sakta hai.
- **next():** Next matching middleware/handler ko control pass karta hai. Response bhi nahi bheja aur next bhi nahi call kiya toh request hang ho sakti hai.

### Practical task

`npm init -y` aur `npm install express@5` run karo. Day 3 API Express mein convert karo. `express.json()` JSON body parse karta hai. `req.params`, `req.query`, `req.body`, `res.status().json()` explore karo.

```js
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});
```

Create logger, validation middleware (POST/PATCH routes par) aur error middleware `(err, req, res, next)` at the end. Express 5 rejected async route promises ko error handling mein forward karta hai. Malformed JSON ko 400 map karo.

```js
app.get("/slow", async (req, res) => {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  res.json({ done: true });
});
```

`/slow` request pending hone ke dauran separate Postman tab se `/health` request bhejo. Observe karo ki timer wait server ko block nahi karta.

Flow: Client → Logger → JSON parser → Validation (where applicable) → Route handler → Response. Errors error middleware tak ja sakti hain.

### Completion checklist

- [ ] CRUD Express mein migrate kiya.
- [ ] Logger, validation, error middleware working.
- [ ] Slow route experiment complete.
- [ ] Explain kar sakta hoon await aur next() kya karte hain.

Resource: https://expressjs.com/en/guide/using-middleware.html

## Day 5 — PostgreSQL and SQL fundamentals

### Concepts

- **Database:** Persistent data store. PostgreSQL relational database management system hai.
- **Table:** Related records ka structure; row ek record, column ek field.
- **Schema:** Database objects ki structure; PostgreSQL mein schema named namespace bhi hota hai, jaise public.
- **Primary key:** Har row ka unique, non-null identifier.
- **Foreign key:** Related table ki key reference karta hai aur referential integrity enforce karta hai.
- **UNIQUE:** Duplicate constrained values prevent karta hai.
- **NOT NULL:** Missing SQL NULL value prevent karta hai; empty string automatically reject nahi hoti.
- **One-to-many:** Ek user multiple repositories own kar sakta hai.
- **JOIN:** Related tables se data combine karta hai.

### Practical task

pgAdmin mein separate `backend_practice` database create karo. Existing ShipSafer database delete ya modify mat karo. New database ke Query Tool mein run karo:

```sql
CREATE TABLE users (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE repositories (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id),
  UNIQUE (user_id, url)
);
```

Identity automatic IDs generate karta hai. Composite UNIQUE same user ke liye same URL duplicate hone se rokta hai. Real GitHub integration mein stable repository ID better identifier ho sakta hai.

| SQL      | Meaning               |
| -------- | --------------------- |
| SELECT   | Read records          |
| INSERT   | Create records        |
| UPDATE   | Modify records        |
| DELETE   | Remove records        |
| WHERE    | Filter matching rows  |
| ORDER BY | Sort result           |
| LIMIT    | Restrict result count |
| JOIN     | Combine related rows  |

```sql
INSERT INTO users (name, email) VALUES ('Muneeb', 'muneeb@example.com');
SELECT * FROM users WHERE id = 1;
UPDATE users SET name = 'New Name' WHERE id = 1;
SELECT u.name, r.name AS repository
FROM users u JOIN repositories r ON u.id = r.user_id
WHERE u.id = 1;
```

Practice: 5 users aur 10 repositories insert karo. Actual generated IDs use karo. Duplicate email aur nonexistent user ID ke saath repository insert karke constraint errors observe karo. DELETE/UPDATE se pehle WHERE verify karo; bina WHERE ke multiple/all rows affect ho sakti hain.

### Completion checklist

- [ ] Two tables and relationship created.
- [ ] All eight SQL operations practiced.
- [ ] JOIN se particular user ki repositories fetch ki.
- [ ] PK, FK, UNIQUE, NOT NULL explain kiya.

Resource: https://www.postgresql.org/docs/current/tutorial.html

## Day 6 — Database integration and backend architecture

### Concepts

- **Connection string:** Database host, port, database name aur credentials identify karti hai.
- **Environment variables:** Configuration/secrets code se separate rakhte hain. `.env` Git mein commit mat karo.
- **Database client:** Node se database ko SQL send karta hai aur results receive karta hai. `pg` package use karenge.
- **Connection pool:** Existing database connections reuse karta hai; har request ke liye naya connection create karne ka overhead reduce karta hai.
- **Parameterized query:** SQL text aur input values separate bhejti hai. User input concatenate karne ke bajaye `$1`, `$2` placeholders use karo. Dynamic SQL identifiers ko separately allowlist karna padta hai.
- **SQL injection:** Untrusted input SQL command ka part ban jaye aur query ka meaning change kar de.
- **ORM:** Object-oriented API se database operations perform karne ka abstraction. Prisma Client generated database client hai; schema models aur migrations database structure manage karne mein help karte hain.
- **Migration:** Versioned database structure change, jaise column add karna. Is week raw SQL use karenge taaki underlying behavior clear ho.
- **Separation of concerns:** Har module ko specific responsibility dena.

### Folder structure

```text
backend-practice/
  src/
    server.js
    config/db.js
    routes/user.routes.js
    controllers/user.controller.js
    services/user.service.js
    middleware/error.js
  .env
  .gitignore
  package.json
```

- `server.js`: App setup, middleware, routes, listen.
- `db.js`: Shared connection pool.
- `routes`: HTTP method/path mapping.
- `controllers`: Request read, service call, response send.
- `services`: Business logic aur database operations (small project ke liye).
- `error.js`: Centralized error responses.

### Practical task

`npm install pg dotenv` run karo. `.env` mein apne local credentials set karo:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/backend_practice
```

Password mein special URL characters hon toh percent-encode karo. `.gitignore` mein `.env` aur `node_modules/` add karo.

```js
require("dotenv").config();
const { Pool } = require("pg");
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
// Example parameterized query inside an async function:
const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
```

Last two lines illustrative hain: query ko async function ke andar rakho aur `id` valid integer input se define karo. Pool module se export karke reuse karo. `SELECT 1` se connection verify karo.

Day 4 CRUD array replace karo. INSERT/UPDATE/DELETE mein parameterized queries use karo. `RETURNING *` se changed row receive karo. `result.rows` inspect karo. Duplicate email constraint error (PostgreSQL code 23505) ko 409 map karo. Missing user ko 404 map karo. Database stop karke error handling test karo, phir restart karo.

Request flow: Client → Route → Controller → Service → pg pool → PostgreSQL → result → Controller → HTTP response.

### Completion checklist

- [ ] Database connected and CRUD working.
- [ ] Server restart ke baad data persistent hai.
- [ ] Credentials Git mein nahi hain.
- [ ] Parameterized queries use ki.
- [ ] Route/controller/service responsibilities explain ki.

Resource: https://node-postgres.com/

## Day 7 — Independent engineering challenge

### Project: Repository Management Backend

ShipSafer ka simplified backend feature scratch se build karo. Tutorial copy mat karo; documentation aur apne notes allowed hain. Actual GitHub API aur authentication next week ke liye rakho. Ye local learning API hai, production/public deployment ke liye secure nahi hai.

| Method | Endpoint                | Purpose                   |
| ------ | ----------------------- | ------------------------- |
| POST   | /users                  | Create user record        |
| GET    | /users                  | Fetch users               |
| POST   | /repositories           | Add repository            |
| GET    | /users/:id/repositories | Fetch user's repositories |
| PATCH  | /repositories/:id       | Update repository         |
| DELETE | /repositories/:id       | Remove repository         |
| GET    | /health                 | Check server health       |

### Approach before coding

1. Paper par feature inputs, outputs aur failure cases likho.
2. Users/repositories relationship draw karo.
3. Routes aur status codes decide karo.
4. Database schema create karo; existing practice data reuse ya separate test database use karo.
5. One endpoint at a time implement and test karo.
6. Happy path ke baad invalid input, duplicate repository, missing user, missing repository aur database failure test karo.
7. Health route ke liye decide karo ki sirf process health report karni hai ya database readiness bhi; behavior document karo.

### Final project requirements

- [ ] Express server setup.
- [ ] PostgreSQL connection.
- [ ] Users and repositories tables.
- [ ] One-to-many relationship.
- [ ] All seven endpoints working.
- [ ] Input validation (IDs, names, email, repository URL).
- [ ] Duplicate repository prevention per user at database level.
- [ ] Error handling and status codes.
- [ ] Logging middleware (secrets log nahi karna).
- [ ] Postman testing, including negative cases.
- [ ] Explain complete request-to-response flow without AI.

### Self-assessment

Without looking at code, explain: POST request ka data kahan se aata hai? Route kaise select hota hai? Validation kahan hoti hai? Controller service ko kyun call karta hai? SQL query database tak kaise jati hai? Database result HTTP response kaise banta hai? Duplicate input aur database outage mein kya hota hai? Authentication aur authorization add kiye bina public API unsafe kyun hai?

## Weekly progress tracker

- [ ] Day 1: HTTP and Node server
- [ ] Day 2: REST and CRUD
- [ ] Day 3: Validation and errors
- [ ] Day 4: Async and middleware
- [ ] Day 5: PostgreSQL and SQL
- [ ] Day 6: Database integration and architecture
- [ ] Day 7: Independent project

## Daily notes template

- Aaj ka concept:
- Apne words mein explanation:
- Maine kya build kiya:
- Kya error aaya aur kyun:
- Maine kaise debug kiya:
- Kal ka first task:

## Rules for AI

| Avoid                  | Ask instead                            |
| ---------------------- | -------------------------------------- |
| Build this API for me  | Explain the approach without full code |
| Fix my code            | Give me one debugging hint             |
| Generate complete code | Review my implementation               |
| Give me the answer     | Explain the underlying concept         |

## Final learning outcome

Week ke end par tumhe HTTP request lifecycle, API design, validation, asynchronous execution, relational databases aur basic backend architecture explain aur implement karna aana chahiye. Seven days mastery guarantee nahi karte. Agar kisi day ka concept clear nahi hai, usko repeat karo. Day 6–7 ko extra time lag sakta hai. Next week authentication, Prisma aur GitHub webhooks par move karo only when fundamentals comfortable hain.
