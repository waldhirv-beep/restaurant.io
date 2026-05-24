// Navegación entre secciones
const menuItems = document.querySelectorAll('.menu-item');
const secciones = document.querySelectorAll('.seccion');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

menuItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Quitar clase activa de todos
        menuItems.forEach(i => i.classList.remove('active'));
        secciones.forEach(s => s.classList.remove('activa'));
        
        // Agregar clase activa al seleccionado
        this.classList.add('active');
        const seccionId = this.getAttribute('href').substring(1);
        document.getElementById(seccionId).classList.add('activa');
        
        // Cerrar menú en móvil
        if(window.innerWidth < 768) sidebar.classList.remove('mostrar');
    });
});

// Mostrar/Ocultar menú lateral
menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('mostrar');
});

// --------------------------
// LÓGICA DE PEDIDOS
// --------------------------
function agregarPedido() {
    const tipo = document.getElementById('tipoPedido').value;
    const dato = document.getElementById('datoPedido').value;
    const prod = document.getElementById('productoPedido').value;
    const cant = document.getElementById('cantidadPedido').value;

    if(!prod || !cant) return alert('Completa los datos obligatorios');

    const tabla = document.getElementById('listaPedidos');
    const filaVacia = tabla.querySelector('.vacio');
    if(filaVacia) filaVacia.remove();

    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>#${Math.floor(Math.random()*10000)}</td>
        <td>${tipo}</td>
        <td>${dato} - ${prod} (x${cant})</td>
        <td><span class="estado pendiente">Pendiente</span></td>
        <td><button class="btn-principal" style="padding:0.3rem 0.6rem; font-size:0.8rem">✓ Listo</button></td>
    `;
    tabla.appendChild(fila);

    // Limpiar campos
    document.getElementById('datoPedido').value = '';
    document.getElementById('productoPedido').value = '';
    document.getElementById('cantidadPedido').value = '';
}

// --------------------------
// LÓGICA DE RESERVAS
// --------------------------
function agregarReserva() {
    const nombre = document.getElementById('nombreRes').value;
    const tel = document.getElementById('telRes').value;
    const fecha = document.getElementById('fechaRes').value;
    const hora = document.getElementById('horaRes').value;
    const pers = document.getElementById('persRes').value;

    if(!nombre || !fecha || !hora) return alert('Completa los datos obligatorios');

    const tabla = document.getElementById('listaReservas');
    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${fecha.split('-').reverse().join('/')}</td>
        <td>${hora}</td>
        <td>${nombre}</td>
        <td>${pers} Personas</td>
        <td><span class="estado listo">Confirmada</span></td>
        <td><button class="btn-principal" style="padding:0.3rem 0.6rem; font-size:0.8rem">✓</button></td>
    `;
    tabla.appendChild(fila);

    // Limpiar
    document.getElementById('nombreRes').value = '';
    document.getElementById('telRes').value = '';
    document.getElementById('fechaRes').value = '';
    document.getElementById('horaRes').value = '';
    document.getElementById('persRes').value = '';
}

// --------------------------
// LÓGICA DE INVENTARIO
// --------------------------
function registrarMovimiento() {
    const nombre = document.getElementById('nombreProd').value;
    const cant = parseInt(document.getElementById('cantProd').value);
    const tipo = document.getElementById('tipoMov').value;

    if(!nombre || !cant) return alert('Ingresa nombre y cantidad');

    alert(`✅ Movimiento registrado: ${tipo} de ${cant} unidades de ${nombre}`);
    
    // Limpiar
    document.getElementById('nombreProd').value = '';
    document.getElementById('cantProd').value = '';
}

// --------------------------
// LÓGICA DE CAJA
// --------------------------
let ingresos = 1850.00;
let egresos = 150.00;

function registrarCaja() {
    const tipo = document.getElementById('tipoMovCaja').value;
    const concepto = document.getElementById('conceptoCaja').value;
    const monto = parseFloat(document.getElementById('montoCaja').value);

    if(!concepto || !monto) return alert('Completa todos los campos');

    if(tipo === 'ingreso') ingresos += monto;
    if(tipo === 'egreso') egresos += monto;

    // Actualizar vista
    document.getElementById('ingresosDia').textContent = `S/ ${ingresos.toFixed(2)}`;
    document.getElementById('egresosDia').textContent = `S/ ${egresos.toFixed(2)}`;

    alert(`✅ Movimiento guardado: •${tipo}• - S/ ${monto.toFixed(2)}`);

    // Limpiar
    document.getElementById('conceptoCaja').value = '';
    document.getElementById('montoCaja').value = '';
}