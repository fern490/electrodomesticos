/* =====================================================================
   ESTE ES EL ARCHIVO QUE VAS A CAMBIAR SEGUIDO.
   Guardalo y subilo a GitHub: la página publicada se actualiza sola.
   ===================================================================== */

const NEGOCIO = {
  // Tu WhatsApp, solo números y con código de país. Ej.: "54911XXXXXXXX"
  // Mientras esté vacío, WhatsApp te deja elegir a quién mandarle el mensaje.
  whatsapp: "",
  zona: "Completar zona de entrega",
  direccion: "Completar dirección",
  horario: "Completar horario",
};

/* PARA AGREGAR UN PRODUCTO: copiá un bloque { ... }, pegalo y cambiá los datos.
   - id:        único, no lo repitas
   - precio:    sin puntos ni signo $
   - dibujo:    heladera, lavarropas, cocina, microondas, licuadora, pava, aspiradora o ventilador
   - foto:      opcional. Poné la imagen en la carpeta img y escribí "img/mi-foto.jpg"
   - PARA SACARLO: borrá su bloque completo. */
const PRODUCTOS = [
  {
    id: "heladera-320",
    nombre: "Heladera con freezer 320 L",
    categoria: "Cocina",
    detalle: "Dos puertas, para una familia de 3 o 4.",
    precio: 890000,
    dibujo: "heladera",
    foto: "",
  },
  {
    id: "lavarropas-8",
    nombre: "Lavarropas automático 8 kg",
    categoria: "Lavado",
    detalle: "Carga frontal, con ciclo rápido.",
    precio: 745000,
    dibujo: "lavarropas",
    foto: "",
  },
  {
    id: "cocina-4",
    nombre: "Cocina a gas 4 hornallas",
    categoria: "Cocina",
    detalle: "Horno con visor y luz interior.",
    precio: 620000,
    dibujo: "cocina",
    foto: "",
  },
  {
    id: "ventilador-pie",
    nombre: "Ventilador de pie 20 pulgadas",
    categoria: "Climatización",
    detalle: "Tres velocidades y altura regulable.",
    precio: 98000,
    dibujo: "ventilador",
    foto: "",
  },
  {
    id: "microondas-20",
    nombre: "Microondas 20 L",
    categoria: "Cocina",
    detalle: "Digital, con función descongelar.",
    precio: 215000,
    dibujo: "microondas",
    foto: "",
  },
  {
    id: "licuadora-15",
    nombre: "Licuadora 1,5 L",
    categoria: "Pequeños",
    detalle: "Jarra de vidrio, pica hielo.",
    precio: 89000,
    dibujo: "licuadora",
    foto: "",
  },
  {
    id: "pava-17",
    nombre: "Pava eléctrica 1,7 L",
    categoria: "Pequeños",
    detalle: "Con corte para mate.",
    precio: 54000,
    dibujo: "pava",
    foto: "",
  },
  {
    id: "aspiradora-1600",
    nombre: "Aspiradora 1600 W",
    categoria: "Limpieza",
    detalle: "Sin bolsa, con depósito lavable.",
    precio: 176000,
    dibujo: "aspiradora",
    foto: "",
  },
];
