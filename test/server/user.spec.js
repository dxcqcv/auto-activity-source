import server from "../../app.js"
import request from "supertest"

afterEach(() => {
  server.close() 
})

test("Failed to login if typing Long & 1234", async () => {
  const response = await request(server)
    .post("/auth/user")
    .send({
      name: "Long",
      password: "1234"
    })
  expect(response.body.success).toBe(false)
})

test("Successed to login if typing long & dx", async () => {
  const response = await request(server)
    .post("/auth/user")
    .send({
      name: "long",
      password: "dx"
    })
  expect(response.body.success).toBe(true)
  
})

test("Failed to login if typing haha & 123", async () => {
  const response = await request(server)
    .post("/auth/user")
    .send({
      name: "haha",
      password: "123"
    })
  expect(response.body.info).toBe('用户不存在！')
})
