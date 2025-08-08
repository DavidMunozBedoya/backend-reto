import express from 'express';

import{
    getAllProveedores,
    getProveedorXApellido,
    createProveedor,
    updateProveedor,
    deleteProveedor
} from "./proveedor.controller.js"

const router = express.Router();

router.get("/listar", getAllProveedores);
router.get("/listar/:apellido", getProveedorXApellido);
router.post("/crear", createProveedor);
router.put("/editar/:codigo", updateProveedor);
router.delete("/eliminar/:codigo", deleteProveedor);

export default router;
