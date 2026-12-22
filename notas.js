/*
 * NOTAS DE GESTIÓN: lo que no está (todavía) en Monday y se quiere mostrar en el dashboard.
 * Se edita a mano. Cuando el dato exista en Monday, conviene borrarlo de aquí.
 *   revision["<trabajo>"]: nota de un trabajo en revisión (p. ej. el astillero).
 *   presupuesto.estado: se muestra en "En revisión".
 *     Si en el tablero CC algún centro tiene Estado Aprobación = "Revisar", el dashboard lo muestra igual, sin esta nota.
 *   entrega["S5"]: estado de la entrega de información semanal de una semana ("Completa" / "Parcial" / "Pendiente"), cuando
 *     todavía no está cargado en el tablero Participación del Equipo. Un texto vale para todos; un objeto, por equipo.
 *     La última semana con nota es la que muestra el indicador.
 */
// 16 oct: se quita la nota "Dirección solicitó cambios" (14 oct). Dirección ya aprobó por trabajo en Monday
// (columna Estado Aprobación = "Aprobado Dirección"), así que el estado sale de Monday.
window.DIQUE_NOTAS = {
  // Notas sobre trabajos en revisión, por nombre del trabajo en Monday. Se muestran en "En revisión",
  // en el centro de costo y junto al trabajo. Se borran cuando el monto deja de estar en revisión.
  "revision": {
    // 27 oct: el Astillero pasó a Aprobado en Monday (US$ 766,482); se borra su nota de revisión
  },
  // Totales del resumen que Monday todavía no trae (indicación del usuario, 30 oct). Borrar cuando estén en Monday.
  // 11 dic, 16:xx: "pagado" pasa a 788.981,84, el "Paid In Full" del reporte Ptree del 11-dic
  //   (12.11.2026_Ptree_Real_Budget (002).xlsx). Este archivo no trae cuadro resumen, pero la columna
  //   "Payment Status" del Job Ledger está completa: sumando las 242 líneas con fecha sale Paid In Full
  //   788.981,84 (151 mov), Past Due 2.968,97 (dos facturas de Tornillos Barrientos), Applied -488,26
  //   (nota de crédito de Ferretería) y 54.788,15 sin estatus, que son desembolsos directos del diario CDJ
  //   (anticipos de caja, viáticos, hospedajes, reembolsos) más Intermar 13.145,26 y el boleto BAC 494,35.
  //   Suman 846.250,70, el incurrido total. Ese CDJ ya salió del banco pero no pasa por cuentas por pagar,
  //   así que lo realmente desembolsado es 843.281,73 y lo único pendiente de pago son los 2.968,97.
  //   Se publica el Paid In Full estricto por indicación del usuario. El salto frente a los 500.450,39
  //   anteriores es sobre todo el tercer abono al astillero (270.000) del 11 dic.
  // 20 nov, 14:3x: "pagado" pasa a 500.450,39, el "Paid In Full" del cuadro resumen del reporte Ptree del 20-nov
  //   (11.20.2026_Ptree_Real_Budget.xlsx). Ese mismo cuadro da Past Due 34.876,46, Unpaid 3.877,07,
  //   Applied -488,26 y total 538.715,66; cuadra con las 196 referencias del libro mayor. El salto frente a
  //   los 197.448,46 anteriores es casi todo el segundo abono al astillero (200.000) ya pagado.
  // 13 nov, 14:02: "pagado" pasaba a 197.448,46, el total "Paid In Full" del cuadro corregido que mandó Othón
  //   (correo "Kelly_Dique_Job Ledger"). Ya no hace falta derivarlo: en ese archivo la columna de estado de
  //   pago está completa y trae su propio cuadro resumen — Paid In Full 197.448,46, Past Due 127.741,04,
  //   Unpaid 8.326,81, total 333.516,31. Recalculado desde las 201 líneas de detalle: cuadra.
  //   Reemplaza los 167.980,53 de la mañana, que eran una derivación nuestra porque en el archivo de las
  //   10:16 había 144.852,16 en asientos de diario sin etiqueta de estado de pago.
  // "po" sigue siendo el del archivo del 30 oct: los reportes posteriores ya no traen la hoja de órdenes de compra.
  "montos": {
    "po": 96899,
    "pagado": 865969.84  // 788.981,84 (Contabilidad, 11 dic) + 76.988 del saldo final del astillero, ya pagado y aún sin registro contable (indicación del usuario, 22 dic). Al llegar la actualización contable, poner su total: no volver a sumar el saldo
  },
  // Fecha real de un imprevisto cuando se registró otro día en Monday (id del elemento en Cambios/Imprevistos → AAAA-MM-DD).
  // Borrar cuando Monday tenga una columna con la fecha del evento.
  "fechaImprevisto": {
    "13398896309": "2026-10-24",  // Pérdida de día por lluvia: ocurrió el 24 oct, se registró el 27 oct
    "13455614931": "2026-11-02",  // Pérdida de día por festivo (Todos los Santos): ocurrió el 2 nov, se registró el 3 nov
    "13455695886": "2026-11-16",  // Paro por Independencia de Cartagena: ocurre el 16 nov, se registró el 3 nov; desde el 17 nov ya cuenta
    "13508287294": "2026-11-06",  // Medio día perdido por lluvia: ocurrió el viernes 6 nov, se registró el 9 nov
    "13508325126": "2026-11-07",  // Día perdido por lluvia: ocurrió el sábado 7 nov, se registró el 9 nov
    "13508891609": "2026-11-12",  // Medio día por jornada corta (hasta 11:30): ocurre el jueves 12, se registró el 9 nov
    "13508936157": "2026-11-13",  // Día por cierre del astillero: ocurre el viernes 13, se registró el 9 nov
    "13546694095": "2026-11-11",  // Día perdido por la subida al dique: ocurrió el miércoles 11, se registró el 13 nov
    "13575529238": "2026-11-14"   // Día perdido por lluvia: ocurrió el sábado 14, se registró el 17 nov
  },
  // 23 oct: todos los departamentos entregaron la información de la Semana 5 (indicación del usuario).
  // En Monday la columna "Act. S5" aún no tiene la opción "Completa"; borrar esta nota cuando se cargue allí.
  // 4 nov: Ingeniería, Cubierta y Seguridad en Pendiente (indicación del usuario); Técnico y Contabilidad siguen en Completa.
  // 6 nov: Ingeniería pasa a Completa, subió su informe del 6 nov a Monday (indicación del usuario).
  // 7 nov: Ingeniería sigue en Completa (subió también su informe del 7 nov) y Contabilidad pasa a Pendiente (indicación del usuario).
  // 9 nov: Semana 8, Ingeniería en Completa (subió su informe del 9 nov; indicación del usuario). Los demás, sin cargar = Pendiente.
  // 9 nov (después): Semana 8 con todos en Completa menos Cubierta y Contabilidad, en Pendiente (indicación del usuario).
  // 9 nov (más tarde): Cubierta también pasa a Completa en la Semana 8; solo Contabilidad queda en Pendiente (indicación del usuario).
  // 13 nov: Contabilidad pasa a Completa en la Semana 8; todos los departamentos en Completa (indicación del usuario).
  // 27 nov: Contabilidad pasa a Parcial en la Semana 8 (indicación del usuario).
  // 1 dic: Contabilidad pasa a Pendiente, no ha actualizado (indicación del usuario).
  // 1 dic (después): Ingeniería pasa a Parcial: sube los informes diarios pero no actualiza los % en Monday (indicación del usuario).
  // 4 dic: Contabilidad pasa a Parcial: envió el cierre contable al 30 nov (indicación del usuario).
  // 4 dic (después): Ingeniería pasa a Completa (indicación del usuario).
  // 7 dic: Contabilidad pasa a Pendiente, no ha actualizado (indicación del usuario).
  // 11 dic: Contabilidad pasa a Completa: envió toda la información (indicación del usuario).
  // 15 dic: Contabilidad pasa a Pendiente, en rojo (indicación del usuario).
  // 18 dic: Cubierta pasa a Pendiente, no actualizó (indicación del usuario).
  "entrega": {
    "S5": "Completa",
    "S7": { "Ingeniería": "Completa", "Cubierta": "Pendiente", "Seguridad": "Pendiente", "Técnico": "Completa", "Contabilidad": "Pendiente" },
    "S8": { "Ingeniería": "Completa", "Cubierta": "Pendiente", "Seguridad": "Completa", "Técnico": "Completa", "Contabilidad": "Pendiente" }
  }
};
