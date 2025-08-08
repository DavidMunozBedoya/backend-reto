import dbConexion from "../../config/dbconexion.js";

export async function getProveedorDb() {
    try {
        const [rows] = await dbConexion.query("SELECT * FROM proveedor ORDER BY primer_apellido DESC");
        return rows;
    } catch (error) {
        console.error("Error al obtener proveedores:", error);
        throw error;
    }

};

export async function getProveedorDbXApellido(primer_apellido) {
    try {
        console.log("Parámetro recibido en modelo:", primer_apellido); // Debug log
        if (!primer_apellido) {
            throw new Error("El apellido del proveedor es requerido");
        }
        const [rows] = await dbConexion.query("SELECT * FROM proveedor WHERE primer_apellido = ?", [primer_apellido]);
        console.log("Resultado de la consulta:", rows); // Debug log
        return rows[0];
    } catch (error) {
        console.error("Error al obtener proveedor por apellido:", error);
        throw error;
    }
};

export async function createProveedorDb(proveedorData) {
    try {
        const [result] = await dbConexion.query("INSERT INTO proveedor SET ?", [proveedorData]);
        return result;

    } catch (error) {
        console.error("Error al crear proveedor:", error);
        throw error;
    }
};

export async function updateProveedorDb(nit, proveedorData) {
    try{
        const [result] = await dbConexion.query("UPDATE proveedor SET ? WHERE codigo = ?", 
            [
                proveedorData,
                nit,
            ]
        );
        return result;

    }catch(error)
    {
        console.log("Error al editar el proveedor: ", error);
        throw error;
    }
    
};

export async function delteProveedorDb(codigo) {
    try{
        const [result] = await dbConexion.query("DELETE FROM proveedor WHERE codigo = ?", [codigo]);
        return result;

    }catch(error){
        console.log("Error al eliminar el proveedor: ", error);
        throw error;
    }    
};