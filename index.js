const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const app = express();

// 1. Define schema
const schema = buildSchema(`
  type Query {
    hello: String
    getUser(id: ID!): User
  }

  type User {
    id: ID!
    name: String
    email: String
  }
`);

// 2. Sample data
const users = [
  { id: "1", name: "Merk", email: "merk@example.com" },
  { id: "2", name: "Alice", email: "alice@example.com" },
];

// 3. Define resolvers
const root = {
  hello: () => "Hello GraphQL 👋",
  getUser: ({ id }) => users.find((u) => u.id === id),
};

// 4. GraphQL endpoint
app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true, // enable GraphiQL UI at /graphql
  })
);

app.listen(4000, () => {
  console.log("🚀 Server running at http://localhost:4000/graphql");
});
