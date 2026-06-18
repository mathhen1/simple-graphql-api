import express from "express"
import { graphqlHTTP } from "express-graphql"
import { schema } from "./graphql/schema/schema"
import { root } from "./graphql/resolvers/resolvers"

const server = express()
const port = 9000

server.use("/graphql", graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}))

server.listen(port, () => {
    console.log("server rodando na porta: ", port)
})