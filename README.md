# FRONT - PRÁCTICA 1:
- En esta práctica he desarrollado una aplicación utilizando Next.js que consume la API pública de REST Countries. 
- La aplicación muestra un listado de países y permite navegar a una página de detalle de cada uno mediante rutas dinámicas.

- En la página principal se muestran los países indicando:
1. Bandera
2. Nombre del país
3. Población

Además, incluye un buscador que permite filtrar los países por nombre y navegar a la página de detalle de cada país. 

- En la página de detalle de cada país se muestran datos más específicos como:
1. Nombre oficial
2. Capital
3. Subregión
4. Lenguajes
5. Monedas

También incluye un botón para volver a la página principal.

Además, incluye paginación para poder cargar más personajes y control de estados de carga y error.


# INSTALACIÓN Y EJECUCIÓN
- Comando para instalar las dependencias necesarias: 
        npm install

- Comando para arrancar el proyecto: 
        npm run dev

- Una vez ejecutado el proyecto se abre 
        http://localhost:3000


# CÓMO SE HA REALIZADO EL PROYECTO:
- El proyecto se ha creado utilizando Next.js, lo que permite trabajar con rutas automáticas basadas en carpetas.

- La aplicación funciona de la siguiente manera:

1. Al cargar la página principal se realiza una petición a la API de REST Countries para obtener el listado de países.

2. Los países se muestran en forma de tarjetas, donde aparece la bandera, el nombre y la población.

3. Se incluye un buscador que permite filtrar los países por nombre en tiempo real.

4. Cuando el usuario pulsa sobre un país, se navega a una ruta dinámica donde se muestran más detalles sobre ese país.

5. En la página de detalle se realiza otra petición a la API para obtener la información completa del país seleccionado.

- Para la organización del código se ha utilizado la estructura de carpetas típica de Next.js:

1. app/ → contiene las páginas de la aplicación.

2. app/country/[name]/ → ruta dinámica para mostrar los detalles de cada país.

3. components/ → componentes reutilizables como las tarjetas de países.

4. api/ → funciones encargadas de hacer las peticiones a la API.

5. globals.css → estilos generales de la aplicación.


# PROBLEMAS ENCONTRADOS Y SOLUCIONES:
- Uno de los principales problemas fue trabajar con la estructura de datos de la API, ya que algunos campos como lenguajes o monedas vienen como objetos anidados.

- La solución fue recorrer estos objetos utilizando Object.values() para poder mostrar correctamente los datos en pantalla.

- Otro problema fue la navegación entre páginas, ya que se debía utilizar correctamente el sistema de rutas dinámicas de Next.js para poder acceder a los detalles de cada país.

- También fue necesario gestionar correctamente los estados para evitar que la página apareciera vacía mientras se cargaban los datos.


# CONCLUSIÓN FINAL:
- Con esta práctica he aprendido a trabajar con Next.js y su sistema de rutas, tanto rutas normales como rutas dinámicas.

- También me ha servido para entender mejor cómo consumir una API externa y mostrar la información en diferentes páginas.

- Además, he practicado cómo organizar mejor un proyecto separando componentes, lógica de API y páginas.

- En general, esta práctica me ha ayudado a entender mejor el funcionamiento de Next.js y la navegación entre páginas en aplicaciones web modernas.