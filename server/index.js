import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import axios from "axios";

async function startServer() {
    const app = express()
    const server = new ApolloServer({
        typeDefs: `
        type User{
            id: ID!,
            name: String!,
            username: String!,
            email: String!,
            phone: String!,
            website: String!
        }
        type Todo{
            id: ID!,
            title: String!,
            completed: Boolean,
            userId: ID!,
            user: User
        }
        

        type Query{
            getTodos:[Todo]
            getAllUsers:[User]
            getUserById(id: ID!): User
        }

                `,
        resolvers: {
            Todo: {
                user: async (todo) => {
                    try {
                    const response = await axios.get(
                        `https://jsonplaceholder.typicode.com/users/${todo.userId}`
                    );
                    return response.data;
                    } catch (err) {
                    console.error("FULL ERROR:", err);
                    throw err;
                    }
                },
            },

            Query: {
                getTodos: async () =>
                (await axios.get(
                    "https://jsonplaceholder.typicode.com/todos?_limit=10"
                )).data,
                getAllUsers: async () => (await axios.get("https://jsonplaceholder.typicode.com/users")).data,
                getUserById: async (parent, { id })=> (await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)).data
            }
        },
    });
    app.use(bodyParser.json())
    app.use(cors())
    
    await server.start() 
    app.use("/graphql", expressMiddleware(server))
    app.listen(8000, () => {
        console.log("Server running on the port 8000")
    })
}

startServer()