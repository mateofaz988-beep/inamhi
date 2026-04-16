from flask import Flask, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app) # Esto permite que Angular se conecte

# Configuración de tu base de datos
db_config = {
    'host': 'localhost',
    'user': 'root',
    'password': 'root', # Pon tu contraseña si tienes una
    'database': 'inamhi_rrhh' # ASEGÚRATE DE QUE SEA EL NOMBRE REAL
}

@app.route('/api/personal', methods=['GET'])
def obtener_personal():
    try:
        conexion = mysql.connector.connect(**db_config)
        cursor = conexion.cursor(dictionary=True)
        
        # Consultamos la tabla donde hicimos los INSERT
        cursor.execute("SELECT * FROM personal")
        resultados = cursor.fetchall()
        
        cursor.close()
        conexion.close()
        return jsonify(resultados)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000, debug=True)