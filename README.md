# Casa Enchufe: web de electrodomésticos

Página de ejemplo hecha con HTML, CSS y JavaScript. No necesita instalar nada: abrí `index.html` en el navegador.

## Qué archivo cambiar

| Quiero cambiar | Archivo |
|---|---|
| Productos, precios, WhatsApp, dirección, horario | `js/productos.js` |
| Nombre del negocio y textos | `index.html` |
| Colores | Primeras líneas de `css/estilos.css` |
| Fotos | Carpeta `img/` (creala) y campo `foto` en `js/productos.js` |

## Subir por primera vez

Creá en GitHub un repositorio vacío llamado `electrodomesticos` y ejecutá dentro de esta carpeta:

```bash
git init -b main
git add .
git commit -m "Primera versión"
git remote add origin https://github.com/fern490/electrodomesticos.git
git push -u origin main
```

## Publicar en Netlify

1. Entrá a https://app.netlify.com con tu cuenta de GitHub.
2. Elegí importar un proyecto existente desde GitHub y seleccioná `electrodomesticos`.
3. Dejá vacío el comando de build. Como carpeta a publicar poné `.`
4. Publicá.

## Subir un cambio

```bash
git add .
git commit -m "Agrego producto nuevo"
git push
```

Netlify actualiza la página solo.
