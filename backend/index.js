import express from 'express';
import "dotenv/config";


import proveedorModule from "./src/modules/Examen/proveedor.routers.js"
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());
app.use("/proveedor", proveedorModule);


let port = process.env.APP_PORT || 4100;
app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});