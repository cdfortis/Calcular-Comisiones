const Ventas_BASE = 5;



function calcularComision(numeroVentas, PrecioProducto) {
    let comision = 0;

    if (numeroVentas > Ventas_BASE) {
        let ventasExtras = numeroVentas - Ventas_BASE;
        comision = ventasExtras * (PrecioProducto * 0.10);
    }

    return comision;
}

function calcular(){

    //let componenteSueldoBase = document.getElementById("txtSueldoBase");
    //let componenteVenta = document.getElementById("txtVentas");
    //let componentePrecio = document.getElementById("txtPrecio");

   // let txtSueldoBaseStr = componenteSueldoBase.value;

   let txtSueldoBaseStr =recuperarTexto("txtSueldoBase");
   let numeroVentasStr =recuperarTexto("txtVentas");
   let PrecioProductoStr =recuperarTexto("txtPrecio");



    //let txtVentasStr = componenteVenta.value;
    //let txtPrecioStr = componentePrecio.value;

    //let sueldoBase = parseFloat(txtSueldoBaseStr);
    //let numeroVentas = parseFloat(txtVentasStr);
    //let PrecioProducto =parseFloat(txtPrecioStr);


    let sueldoBase= recuperarFloat("txtSueldoBase");
    let numeroVentas = recuperarFloat("txtVentas");
    let PrecioProducto= recuperarFloat("txtPrecio");





    let comision = calcularComision(numeroVentas, PrecioProducto);

    let total = sueldoBase + comision;

    let spSueldoBase = document.getElementById("spSueldoBase");
    let spComision = document.getElementById("spComision");
    let spTotal = document.getElementById("spTotal");

    spSueldoBase.textContent =sueldoBase;
    spComision.textContent =comision;
    spTotal.textContent =total;

}