# Dulzuras Caseras mi-proyectoFinal
Este proyecto está basado en un recetario enfocadas en las recetas de tortas que contará con 3 pestañas (Recetas, Categorías, Favorito) para poder explorarlos.
Aplicación móvil desarrollada con Ionic y Angular que permite consultar recetas, ver ingredientes y pasos para la preparación, organizarlas por categorías y guardar favoritos de forma persistente. 

# Integrante
- Anna Magdalena Denis Tosi

# Tecnologías utilizadas
- Ionic
- Angular
- TypeScript
- Capacitor
- JSON local
- localStorage
- HTML, CSS y SCSS

# Funcionalidades
- Recetas: Muestra el catálogo con imagen, nombre, categoría y tiempo de preparación. Cada receta tiene un botón **"Ver receta"** que abre un modal con los ingredientes y los pasos de preparación. Incluye indicador de carga y mensaje de error.

- Categorías: Organiza las recetas mediante un segmento con las opciones **Todas**, **Conocidas** y **Nuevas**. Cada receta tiene un botón para agregarla a favoritos.

- Favoritos: Muestra las recetas guardadas por el usuario. Permite abrir el detalle y quitar una receta únicamente desde esta pestaña. Los favoritos se conservan en 'localStorage', por lo que siguen disponibles al cerrar y volver a abrir la aplicación.

# Fuentes de datos
- **Archivo:** `src/assets/data/recetas.json`
- **Tipo de fuente:** JSON local
- **Cantidad de recetas:** 3
- **Categorías:** `conocida` y `nueva`
- **Campos de cada receta:** `id`, `nombre`, `categoria`, `imagen`, `tiempo`, `ingredientes`, `preparacion`
- **Imágenes:** `src/assets/img/tortas/`
- **URL configurada en:** `src/environments/environments.ts` y `src/environments/environment.prod.ts`
- **Servicio:** `RecetasService`, con `provideIn: 'root'`, que usa `HttpClient` y el método `getRecetas()`
- **Consumo:** los datos se cargan en `ngOnInit` y se muestran mediante signals. 

# Cómo ejecutar el proyecto
### Requisitos previos
- Node.jss 22 o superior
- npm
- Ionic Cli (para generar el APK)
- Android Studio (solo para el APK)
 
1. Instalar las dependencias: npm install
2. Ejecutar en modo desarrollo: npm start
3. Compilar para producción: npm run build

# Escenario de uso
El documento bien desarrollado con las capturas de cada pestaña está en: Recetario-ProyectoFinal_AnnaDenis.pdf

# Uso de la IA
Utilice la herramienta (OpenCode) como apoyo para diagnosticar los errores, entender el código y resolver problemas de configuración.
Con mas detalle se encuentra en el archivo IA.md

