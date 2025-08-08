import {
    getProveedorDb,
    getProveedorDbXApellido,
    createProveedorDb,
    updateProveedorDb,
    delteProveedorDb,

} from "./proveedor.model.js"


export async function getAllProveedores(req, res) {
    try {
        const proveedores = await getProveedorDb();
        res.status(200).send({
            status: "ok",
            message: proveedores,
        })

    } catch (error) {
        res.status(500).send({
            status: "error",
            message: error.code + "=>" + error.message,
        })

    }

}

export async function getProveedorXApellido(req, res) {
    try {
        const apellido = req.params.apellido;
        console.log("Apellido recibido:", apellido); // Debug log
        const proveedor = await getProveedorDbXApellido(apellido);

        if (!proveedor) {
            throw {
                status: "error",
                message: "proveedor no encontrado",
                statusCode: 404,
            };
        }
        res.status(200).send({
            status: "ok",
            message: proveedor,
        })

    } catch (error) {
        res.status(500).send({
            status: "error",
            message: error.code + "=>" + error.message,
        })
    }

}

export async function createProveedor(req, res) {

    try {
        let result = await createProveedorDb(req.body);
        res.status(200).send({
            status: "ok",
            message: result,
        })

    } catch (error) {
        res.status(500).send({
            status: "error",
            message: error.code + "=>" + error.message,
        })
    }

}

export async function updateProveedor(req, res) {
    try {
        const codigo = req.params.codigo;
        const dataProveedor = req.body;

        const result = await updateProveedorDb(codigo, dataProveedor);
        if (result.affectedRows === 0) {
            throw {
                status: "error",
                message: "Error al editar el proveedor, verifique datos!!!",
                statusCode: 404,
            };
        }

        res.status(200).send({
            status: "ok",
            message: result,
        })

    } catch (error) {
        res.status(500).send({
            status: "error",
            message: error.code + "=>" + error.message,
        })
    }

}

export async function deleteProveedor(req, res) {
    try{
        const codigo = req.params.codigo;
        const result = await delteProveedorDb(codigo);
        if(result.affectedRows === 0){
            throw {
                status: "error",
                message: "Error al eliminar el proveedor, verifique datos!!!",
                statusCode: 404,
            };
        }
        res.status(200).send({
            status: "ok",
            message: result,
        })
        
    }catch (error) {
        res.status(500).send({
            status: "error",
            message: error.code + "=>" + error.message,
        })
    }
    
}