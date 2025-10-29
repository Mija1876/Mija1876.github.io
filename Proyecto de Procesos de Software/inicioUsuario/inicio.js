document.addEventListener("DOMContentLoaded", () => {
  const rol = localStorage.getItem("rol");
  const menuGrid = document.querySelector(".menu-grid");
  if (!rol) return; // Si no hay rol, no hace nada

  // Definir botones visibles según rol
  const botones = [
    { icon: "🛒", texto: "Compras", roles: ["admin"] },
    { icon: "📦", texto: "Inventario", roles: ["admin", "usuario"] },
    { icon: "🧁", texto: "Producción", roles: ["admin", "usuario"] },
    { icon: "💵", texto: "Ventas", roles: ["admin", "usuario"] },
    { icon: "📊", texto: "Reportes", roles: ["admin", "usuario"] },
    { icon: "⚙️", texto: "Configuración", roles: ["admin"] },
    { icon: "🧹", texto: "Registro de Limpieza", roles: ["usuario"] },
    { icon: "🧰", texto: "Mantenimiento", roles: ["usuario"] },
    { icon: "🧼", texto: "Control Sanitario", roles: ["usuario"] }
  ];

  menuGrid.innerHTML = ""; // limpiar menú

  botones.forEach(btn => {
    if (btn.roles.includes(rol)) {
      const div = document.createElement("div");
      div.classList.add("col-6", "col-md-4");
      div.innerHTML = `<a href="#"><span>${btn.icon}</span> ${btn.texto}</a>`;
      menuGrid.appendChild(div);
    }
  });
});

