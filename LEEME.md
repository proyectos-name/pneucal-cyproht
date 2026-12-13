# PNEUCAL — sitio comercial CYPROHT

Web estática responsiva, en español. No requiere Node.js, dependencias, claves, servidor de aplicaciones ni base de datos. HTML5 semántico, CSS3 (Grid, Flexbox, media queries) y JavaScript nativo. Funciona en GitHub Pages y hosting estático.

## Abrir
Descomprime el ZIP y abre `index.html` en Chrome, Edge o Firefox. Para una prueba por HTTP, desde la carpeta `PNEUCAL-Web` puedes ejecutar `python -m http.server 8000` y abrir `http://localhost:8000`.

## Añadir el único video
1. Exporta el video vertical en **3:4** (recomendado **1080 × 1440 px**; alternativa 720 × 960 px), MP4, H.264, audio AAC, 24–30 FPS.
2. Guárdalo exactamente como `pneucal-demostracion.mp4` (minúsculas, sin tildes ni espacios).
3. Colócalo en `assets/videos/`, al mismo nivel que el archivo `COLOCAR-VIDEO-AQUI.txt`.
4. Abre o recarga `index.html`. El reproductor aparece automáticamente al cargar los metadatos. Antes de añadir el video se presenta una portada de «Próximamente». No hay que cambiar HTML ni JavaScript.
5. Para GitHub, mantén el archivo preferiblemente por debajo de 50 MB; GitHub bloquea archivos mayores de 100 MiB en repositorios normales. Si es más grande, comprímelo o usa un alojamiento de video y adapta el origen del reproductor. No publiques material sin autorización.

## Publicar en GitHub Pages
1. Crea un repositorio y sube el **contenido** de `PNEUCAL-Web` (index.html, assets y archivos de ayuda) a la raíz.
2. Settings > Pages > Build and deployment > Deploy from a branch > main > /(root) > Save.
3. Abre la URL que GitHub muestre cuando termine el despliegue. No es necesario ejecutar un build.

## Archivos
- index.html: secciones y textos comerciales.
- assets/css/styles.css: diseño, tipografía, animaciones, adaptación móvil.
- assets/js/app.js: selector BASIC/ORIGIN, menú móvil, galería ampliable y detección del único video.
- assets/img/: fotografías aportadas, recortadas conservando su geometría; favicon vectorial.
- assets/videos/: ubicación del MP4.

## Antes de publicar
- Validar con CYPROHT las especificaciones propias de BASIC, las tres medidas de calibradores y la compatibilidad por configuración. La documentación de referencia corresponde a ORIGIN; no se presentan diferencias técnicas cuantificadas ni certificaciones no acreditadas. Se evita la promesa de riesgo cero.
- La marca de cabecera es un tratamiento tipográfico provisional, no el logo oficial; reemplazarlo cuando se disponga del archivo del logo autorizado.
- No se inventaron teléfonos, correos ni redes sociales. Si se desean, añadir datos corporativos confirmados al pie de página.
- No se incluye el PDF original, precios, condiciones privadas ni instrucciones de fabricación. El sitio solo usa información comercial y fotos suministradas.
- Revisar autorización de publicación de las fotos de campo.
