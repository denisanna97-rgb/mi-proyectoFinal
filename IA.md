# Uso de IA en el proyecto

## Herramienta utilizada
Utilicé un asistente de IA integrado en OpenCode como apoyo para el diagnóstico, la organización del código. 
La IA no generó la aplicación completa de forma automática: utilicé como guía y apoyo, y cada cambio fue aplicado, probado y corregido manualmente.

## Prompts principales
- Le pedi que sea una guia paso por paso para el proyecto final de Ionic + Angular 21 (su estructura, qué archivos crear, qué comandos ejecutar y que se base en mi idea para este proyecto y el proyecto.md )
- "Le pedi para que me ayude con la verificación de versiones (`node -v`, `npm -v`, `git --version`, `ionic -v`, `ng version`) y .ordern del proyecto Ionic con plantilla `tabs` y su conexión al reporsitorio de GitHub.
- Le pedi para que pueda idearse con mi idea general para el recetario: catálogo de recetas propias en Recetas, y que cada receta tenga un botón "Ver receta"; organización en conocidas/nuevas y botón para guardar en favoritos en la pestaña Categorías, una lista de favoritos con opción de ver detalle y de quitar en Favoritos.
- Le pedi de las solicitudes de correción de errores de compilación: rutas `tab1/tab2/tab3`, error `TS2307`, fallo del script de reemplazo en el PowerShell, error `TS2551` por `receta`/`recetas` en `*ngFor`, `console.log` marcado en rojo y vista en "Cargando recetas".
- Pedí ayuda como poner los íconos propios: receipt-outline, grid-outline y heart-outline.
- Le pedí para que me ayude a como crear el JSON local de recetas en src/assets/data y como configuro la URL en environments.
- Le pedí cómo generar el servicio RecetasService con provideIn: 'root', HttpClient e inyección por constructor.
- Pedí cómo desplegar el catálogo en RecetasPage con mensaje de error y que contenga los componentes Ionic.
- Le pedí que necesitaba un modal de detalle y un servicio de favoritos con localStorage.

Hice nuevamente una segunda actualización por errores de compilación:
- Le pedí para que diagnostique revisandolo sin tocar nada mi proyecto comprimido, para saber porqué la pestaña Recetas no mostraba las tarjetas aunque el JSON daba 200.
- Le pedí que me explicara el problema guiandome para corregirlo con signals.
- Le pedí ayuda para conectar el modal de detalle, agregar el spinner y el mensaje de error.
- Le pedí que me guiara para crear el servicio de favoritos con localStorage y conectarlo en Categorías y Favoritos.
- Le pedí que me guaira para armar Categorías con `ion-segment` y Favoritos con lista, opción "Ver" y botón para quitar.
- Le pedí que me explicara por qué después del arreglo sí funcionaba el refresco de la vista.

## Partes del código generadas con IA
- Estructura inicial del proyecto Ionic con plantilla `tabs` (`ionic start Dulzuras-Caseras tabs --type=angular`) y orden de la carpeta raíz del repositorio.
- Renombro las tres pestañas: carpetas `recetas`, `categorias`, `favoritos`; archivos `recetas.page*`, `categorias.page*`, `favoritos.page*` rutas en `tabs.routes.ts*`, etiquetas e íconos propios `receipt-outline`, `grid-outline` y `heart-outline` en `tabs.page.html` y `tabs.page.ts`.
- Archivo `src/assets/data/recetas.json` con las recetas propias (Budin de Vainilla, Torta Marmolada y Budin de Naranja), con campos `id`, `nombre`, `categoria`, `imagen`, `tiempo`, `ingredientes` y `preparacion`.
- Configuración de `recetasUrl` en `src/environments/environment.ts` y `src/environments/environment.prod.ts`.
- Servicio `src/app/services/recetas.service.ts` con `provideIn: 'root'`, `HttpClient` inyectado por constructor, interfaz `Receta` y método `getRecetas()`.
- Registro de `provideHttpClient()` en `src/main.ts`.
- Servicio `src/app/services/favoritos.service.ts` con `localStorage` para guardar los IDs de recetas favoritas.
- Componente modal `src/app/components/detalle-receta/` para mostrar ingredientes, preparación y tiempo.
- Código y plantilla de `src/app/recetas/recetas.page.ts` y `recetas.page.html`: consumo del servicio en `ngOnInit`, `ion-card`, `ion-chip` y mensaje de error.
- Código y plantilla de `src/app/categorias/categorias.page.ts` y `categorias.page.html`: `ion-segment` para Conocidas/Nuevas, botón para guardar en Favoritos, `ion-toast` y filtro `recetasFiltradas`.

Hice nuevamente una segunda actualización por errores de compilación:
- Diagnóstico del problema: Angular 22 sin `zone.js` (modo zoneless), por eso `this.recetas = data` dentro de `subscribe` no actualizaba la vista.
- Conexión del botón "Ver receta" mediante `ModalController.create({ component: DetalleRecetaComponent, componentProps: { receta } })`.
- Incorporación de `ion-spinner` con `cargando = signal(true)` y apagado del spinner en los casos `next` y `error`.
- Servicio `favoritos.service.ts` con `signal<number[]>`, clave `favoritos` en `localStorage`, métodos `leer()`, `guardar()`, `esFavorito(id)` y `toggle(id)`.
- Reconstrucción de `categorias.page.ts/html`: `computed` de recetas favoritas desde los IDs guardados, `ion-list`, `ion-item`, `ion-thumbnail`, botón "Ver" y botón de basura; mensaje cuando no hay favoritos.
- Explicación de que en Ionic 9 `IonTabs` ya incluye su propio `ion-router-outlet`, por lo que no hacía falta agregarlo a mano.
- Utilizar un botón "Ver receta" en vez de hacer clickeable toda la tarjeta, para evitar avisos de accesibilidad en `npm run lint`.

## Modificaciones y correcciones
- El proyecto se creó dentro de una subcarpeta y el Git estaba en la raíz.
Correción aplicada: Se movieron los archivos a la raíz y se mantuvo el repositorio existente.

- Error `Could not resolve '../tab1/tab1.page'` 
Corrección: Se actualizaron rutas, imports y nombres con un reemplazo por la terminal.

- Nombres con acentos en carpetas/clases (`Categorias`, `Favoritos`)
Corrección: Se dejaron sin acentps para el código interno (`categorias`, `favoritos`).

- Error `Property 'receta' does not exist` 
Corrección: Se corrigió `*ngFor="let recetas of recetas"` a `*ngFor="let receta of recetas"` y se un quitó un `}` sobrante.

- El servicio se generó como `recetas.ts` con `@Service()`
Corrección: Se renombró a `recetas.service.ts` y se cambió a `@Injectable({ provideIn: 'root' })` con `HttpClient`.

- Error `"./" is not exported ... from @ionic/angular` 
Corrección: Se decidió mantener los imports `@ionic/angular`, igual que en las prácticas que dabamos en las clases, en vez de cambiar a `ionic/angular/standalone`.

- La vista se quedaba en "Cargando recetas..." 
Corrección: Se simplificó `RecetasPage` quitando el estado `cargando` y dejando solo el listado y el mensaje de error.

- URL de imagen que no correspondía a una receta
Corrección: Se corrigió en `recetas.json` con un commit aparte

- Sin querer el README original lo eliminé
Corrección: Se restauró desde el commit inicial y después se adaptó al proyecto. 

Hice nuevamente una segunda actualización por errores de compilación:
- La pestaña Recetas se veía vacía aunque `recetas.json` daba 200: se diagnosticó el modo zoneless y se corrigió usando signals.

- Se quitó el import `Signal` que estaba sin usar en `recetas.page.ts`.

- Se pasó de asignar `this.recetas = data` a `this.recetas.set(data)`, y en el HTML de `recetas` a `recetas()`.

- Se agregó `cargando = signal(true)` y `<ion-spinner>`; se apaga con `.set(false)` al llegar los datos o al haber error.

- El componente de detalle ya existía pero no se abría: se conectó desde Recetas, Categorías y Favoritos con `ModalController`.

- En Categorías se ajustó el botón de favoritos para que solo agregue; la opción de quitar quedó únicamente en Favoritos.

- Se verificó que los favoritos persistan después de recargar la páina usando `localStorage`.


## Lo que hice yo
1. Cree el proyecto, los commits y el repositorio 
2. Elegí el tema: recetario de tortas **Dulzuras Caseras**
3. Definí el alcance: catálogo en Recetas, que tenga un botón para "Ver detalle"; organización en **Conocidas/Nuevas** y botón para guardar en Favoritos desde Categorías; recetas guardadas y opción de quitarlas desde Favoritos. 
4. Escribí mis propias recetas en `src/assets/data/recetas.json` (Budin de Vainilla, Torta Marmolada y Budín de Naranja) con sus ingredientes, preparación y tiempo.
5. Elegí los íconos de Ionicons: `receipt-outline`, `grid-outline` y `heart-outline`.
6. Corregí una URL de imagen que no correspondía.
7. Aprendí a restaurar el `README.md` desde el historial de Git.
8. Ejecute los comandos, probé la app con `ionic serve` y revisé el resultado en el navegador (la pestaña Network cuando el JSON daba 200).
9. Alcé los commits progresivos con mensajes descriptivos.

Hice nuevamente una segunda actualización por errores de compilación:
10. Apliqué las correcciones que me guió OpenCode: signals, spinner, modal de detalle, servicio de favoritos, Categorías y Favoritos.
11. Verifiqué en el navegador que aparecieran las 3 recetas, que el modal abriera, que el filtro funcionara y que los favoritos se guardaran y eliminaran correctamente.
