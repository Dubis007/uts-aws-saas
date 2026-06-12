const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

// Variables de entorno que inyectará el PaaS de AWS
const AUTH0_DOMAIN = process.env.AUTH0_DOMAIN || 'Falta Configurar';
const AUTH0_CLIENT_ID = process.env.AUTH0_CLIENT_ID || 'Falta Configurar';

app.get('/', (req, res) => {
    res.send(`
        <div style="font-family: Arial, sans-serif; padding: 40px; text-align: center;">
            <h1 style="color: #FF9900;">SaaS de Analítica - Nodo AWS (Modo Freemium)</h1>
            <p>Servicio PaaS en Elastic Beanstalk corriendo exitosamente.</p>
            <hr style="border: 1px solid #eee; margin: 20px 0;">
            <p><strong>Configuración de Identidad Externa (SaaS):</strong></p>
            <div style="background-color: #f4f4f4; padding: 15px; display: inline-block; border-radius: 5px; text-align: left;">
                <strong>Auth0 Domain:</strong> <code style="color: #00768b;">${AUTH0_DOMAIN}</code><br>
                <strong>Client ID enlazado:</strong> <code style="color: #00768b;">${AUTH0_CLIENT_ID}</code>
            </div>
            <br><br>
            <a href="https://${AUTH0_DOMAIN}/authorize?response_type=code&client_id=${AUTH0_CLIENT_ID}&redirect_uri=http://localhost:8080/callback" 
               style="background-color: #EB5424; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold;">
                Iniciar Sesión Corporativa con Auth0
            </a>
        </div>
    `);
});

app.get('/callback', (req, res) => {
    res.send('<h3>Autenticación Recibida en el Nodo de AWS. Procesando Token de Suscripción Freemium...</h3>');
});

app.listen(PORT, () => {
    console.log(`Servidor SaaS AWS escuchando en puerto ${PORT}`);
});