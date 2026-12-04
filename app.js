
import express from "express";
import cors from "cors";

import InventarioRouter from "./src/inventario.js";


const app = express();

app.use(cors());


app.use(express.json());


app.get("/", (req, res) => {
    res.send("hola mundo desde mi servidor de express");
});

app.use("/inventario", InventarioRouter);


export default app;