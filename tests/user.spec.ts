import { describe, it, beforeEach, beforeAll, afterAll, expect } from "vitest";
import { execSync } from "node:child_process";
import request from "supertest";
import { app } from "../src/app";
import { prisma } from "../src/lib/prisma";

describe("User routes", () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(async () => {
    // Limpa todos os usuários do banco
    await prisma.user.deleteMany({});
    await prisma.mealLog.deleteMany({});
  });
  it("should create a user", async () => {
    const response = await request(app.server).post("/user/createuser").send({
      name: "teste",
      email: "teste@email.com",
      password: "123456",
    });

    if (response.status !== 201) {
      console.error("Response body:", response.body);
    }

    expect(response.status).toBe(201);
  });

  it("should login a user", async () => {
    await request(app.server).post("/user/createuser").send({
      name: "teste",
      email: "teste@email.com",
      password: "123456",
    });
    await request(app.server)
      .post("/user/login")
      .send({
        email: "teste@email.com",
        password: "123456",
      })
      .expect(200);
  });

  it("should get a user", async () => {
    await request(app.server).post("/user/createuser").send({
      name: "teste",
      email: "teste@email.com",
      password: "123456",
    });
    const loginResponse = await request(app.server).post("/user/login").send({
      email: "teste@email.com",
      password: "123456",
    });

    const { token } = loginResponse.body;

    const userResponse = await request(app.server)
      .get("/user/getuser/")
      .set("Authorization", `Bearer ${token}`);

    expect(userResponse.status).toBe(200);

    await request(app.server)
      .get("/user/getuser/")
      .set("Authorization", `Bearer ${token}`)
      .expect(200)
      .expect("Content-Type", /json/);
  });

  it("should delete a user", async () => {
    await request(app.server).post("/user/createuser").send({
      name: "teste",
      email: "teste@email.com",
      password: "123456",
    });

    const loginResponse = await request(app.server).post("/user/login").send({
      email: "teste@email.com",
      password: "123456",
    });

    const { token } = loginResponse.body;

    const userResponse = await request(app.server)
      .delete("/user/deleteuser/")
      .set("Authorization", `Bearer ${token}`)
      .expect(200)
      .expect("Content-Type", /json/);

    expect(userResponse.status).toBe(200);
  });

  it("should create a meal", async () => {
    await request(app.server).post("/user/createuser").send({
      name: "teste",
      email: "teste@email.com",
      password: "123456",
    });

    const loginResponse = await request(app.server).post("/user/login").send({
      email: "teste@email.com",
      password: "123456",
    });

    const { token } = loginResponse.body;

    const response = await request(app.server)
      .post("/mealLog/createmeal/")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "teste",
        quantity: 1,
        unit: "g",
        calories: 100,
        protein: 0.5,
        carbs: 0.5,
        fat: 0.5,
      });

    if (response.status !== 201) {
      console.error("Response body:", response.body);
    }

    expect(response.status).toBe(201);
  });

  it("should get a meal", async () => {
    await request(app.server).post("/user/createuser").send({
      name: "teste",
      email: "teste@email.com",
      password: "123456",
    });

    const loginResponse = await request(app.server).post("/user/login").send({
      email: "teste@email.com",
      password: "123456",
    });

    const { token } = loginResponse.body;

    const response = await request(app.server)
      .post("/mealLog/createmeal/")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "teste",
        quantity: 1,
        unit: "g",
        calories: 100,
        protein: 0.5,
        carbs: 0.5,
        fat: 0.5,
      });

    if (response.status !== 201) {
      console.error("Response body:", response.body);
    }

    expect(response.status).toBe(201);

    const mealResponse = await request(app.server)
      .get("/mealLog/getmeal/")
      .set("Authorization", `Bearer ${token}`);

    expect(mealResponse.status).toBe(200);

    await request(app.server)
      .get("/mealLog/getmeal/")
      .set("Authorization", `Bearer ${token}`)
      .expect(200)
      .expect("Content-Type", /json/);
  });

  it("should update a meal", async () => {
    await request(app.server).post("/user/createuser").send({
      name: "teste",
      email: "teste@email.com",
      password: "123456",
    });

    const loginResponse = await request(app.server).post("/user/login").send({
      email: "teste@email.com",
      password: "123456",
    });

    const { token } = loginResponse.body;

    const response = await request(app.server)
      .post("/mealLog/createmeal/")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "teste",
        quantity: 1,
        unit: "g",
        calories: 100,
        protein: 0.5,
        carbs: 0.5,
        fat: 0.5,
      });

    if (response.status !== 201) {
      console.error("Response body:", response.body);
    }

    expect(response.status).toBe(201);

    const mealResponse = await request(app.server)
      .patch(`/mealLog/updatemeal/${response.body.data.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "teste",
        quantity: 1,
        unit: "g",
        calories: 100,
        protein: 0.5,
        carbs: 0.5,
        fat: 0.5,
      });

    expect(mealResponse.status).toBe(200);
  });

  it("should delete a meal", async () => {
    await request(app.server).post("/user/createuser").send({
      name: "teste",
      email: "teste@email.com",
      password: "123456",
    });

    const loginResponse = await request(app.server).post("/user/login").send({
      email: "teste@email.com",
      password: "123456",
    });

    const { token } = loginResponse.body;

    const response = await request(app.server)
      .post("/mealLog/createmeal/")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "teste",
        quantity: 1,
        unit: "g",
        calories: 100,
        protein: 0.5,
        carbs: 0.5,
        fat: 0.5,
      });

    if (response.status !== 201) {
      console.error("Response body:", response.body);
    }

    expect(response.status).toBe(201);

    const mealResponse = await request(app.server)
      .delete(`/mealLog/deletemeal/${response.body.data.id}`)
      .set("Authorization", `Bearer ${token}`)
      .expect(200)
      .expect("Content-Type", /json/);

    expect(mealResponse.status).toBe(200);
  });
});
