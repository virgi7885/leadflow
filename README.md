# 🚀 Telecom Lead Gen & Automation Suite (n8n + Webhook)

Este proyecto es una solución integral de prospección inteligente diseñada específicamente para **comerciales del sector telecomunicaciones**. Automatiza la búsqueda, depuración y primer contacto con clientes potenciales, eliminando el trabajo administrativo manual.

## 🎯 El Problema
Los comerciales pierden horas filtrando bases de datos, buscando correos electrónicos y enviando mensajes personalizados uno a uno. La falta de un flujo de trabajo claro provoca que se pierdan oportunidades de venta.

## ✨ La Solución
Una interfaz intuitiva que se conecta a un motor de automatización (**n8n**) para:
1.  **Segmentar:** Selección por tipo de comercio y zona geográfica.
2.  **Enriquecer:** Depuración automática de datos (Nombre de empresa, Teléfono, Localidad).
3.  **Decidir (Lógica IF):** El sistema detecta si existe un email disponible.
4.  **Ejecutar:** * Si hay email: Envía un correo de ventas personalizado automáticamente.
    * Si no hay email: Marca el registro como "Pendiente de llamada".
5.  **Reportar:** Sincronización en tiempo real con **Google Sheets** para seguimiento comercial.

## 🛠️ Stack Tecnológico
* **Frontend:** HTML5, CSS3, JavaScript (Interfaz de usuario).
* **Backend / Orquestación:** [n8n.io](https://n8n.io/) (Self-hosted o Cloud).
* **Integraciones:** Webhooks, Google Sheets API, Gmail/SMTP Node.

## ⚙️ Configuración y Uso
La interfaz incluye una pestaña de **Configuración** para asegurar la privacidad y escalabilidad:
1.  **Webhook URL:** Introduce el endpoint de tu flujo en n8n.
2.  **Contraseña:** Sistema de seguridad para validar la conexión entre la interfaz y el servidor de automatización.
3.  **Ejecución:** Selecciona el nicho y zona, y observa cómo los datos fluyen hacia tu CRM en Google Sheets.

## 📊 Flujo de Trabajo (Workflow)
* **Input:** Formulario de búsqueda.
* **Proceso:** n8n recibe los datos -> Scraping/Filtrado -> Condicional IF.
* **Output:** Envío de correo + Actualización de fila en Google Sheets ("Correo enviado" / "Pendiente de llamar").

---
*Proyecto desarrollado como parte de mi portafolio de Programación y Automatización de Procesos.*
