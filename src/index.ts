import express from "express"
import { createHandler } from "graphql-http/lib/use/express"
import { schema } from "./graphql/schema/schema"
import { root } from "./graphql/resolvers/resolvers"
import cors from "cors"

const server = express()
const port = 9000

server.use(cors())

server.use("/graphql", createHandler({
    schema: schema,
    rootValue: root,
}))

server.listen(port, () => {
    console.log("server rodando na porta: ", port)
})