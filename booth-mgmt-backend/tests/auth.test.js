const request = require("supertest");
const app = require("../src/index");
const mongoose = require("mongoose");

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI, { dbName: "boothdb_test" });
});

afterAll(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.disconnect();
});

test("register and login", async () => {
  const email = `test${Date.now()}@example.com`;
  const res = await request(app).post("/v1/auth/register").send({ name: "Test", email, password: "pass123" });
  expect(res.statusCode).toBe(201);
  const login = await request(app).post("/v1/auth/login").send({ email, password: "pass123" });
  expect(login.statusCode).toBe(200);
  expect(login.body.accessToken).toBeDefined();
});
