# Tarea 9 · Laboratorio de eventos

**Autor:** Achraf Akhmoul · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta está mi laboratorio de eventos: una página con seis ejercicios. Para verla, abro la carpeta en VS Code, pulso **Go Live** y abro la consola con F12 para ver los mensajes.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Es la página nada más abrirla. Se ve mi nombre arriba en la barra azul y los primeros ejercicios todavía sin usar.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

Con `.onclick` sale una sola línea porque la segunda vez que pongo `onclick` se borra la primera función. Con `addEventListener` salen dos porque se suman los dos manejadores. `e.key` es la letra que se escribe («A») y `e.code` es la tecla física («KeyA»). En la casilla de cifras, `preventDefault()` no deja escribir las letras.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

Al pulsar en «interior», primero el evento baja (captura: exterior, medio, interior) y después sube (burbujeo: interior, medio). En «medio» se para con `stopPropagation()`, por eso «exterior» no sale en el burbujeo. `target` siempre es «interior» (donde hago clic) y `currentTarget` es la caja que está escuchando en ese momento. Las ideas nuevas funcionan sin manejador porque el clic sube hasta la lista, que es la que escucha.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

La matrícula 1234ABC sale mal porque la A es una vocal. El código postal 53000 sale mal porque solo hay provincias hasta la 52. `^` y `$` obligan a que todo el texto cumpla la expresión, no solo un trozo. Si quito la `g`, solo se oculta el primer teléfono.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

Guardé mi nombre con el tema oscuro y recargué la página: las preferencias siguen ahí. En `document.cookie` están `nombre` y `tema`. `max-age` dice cuántos segundos dura (30 días), `path=/` es para toda la web y `SameSite=Lax` es por seguridad. Para borrar, pongo `max-age=0`.

## Reflexión

El burbujeo hace que un clic en un hijo llegue también al padre. Por eso con la delegación pongo un solo manejador en la lista y sirve para todas las ideas, también las nuevas. Así hay menos código y no tengo que añadir un manejador a cada elemento.

Comprobar con una expresión regular en el navegador ayuda al usuario, pero no basta, porque cualquiera puede cambiar el JavaScript o enviar datos sin la página. El servidor tiene que comprobarlo otra vez.

En una cookie guardaría cosas pequeñas y sin peligro, como el tema o el idioma. Nunca guardaría contraseñas, datos de tarjetas ni información personal, porque las cookies se pueden leer y modificar.

## Fuentes

- [MDN · addEventListener](https://developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener)
- [MDN · KeyboardEvent](https://developer.mozilla.org/es/docs/Web/API/KeyboardEvent)
- [MDN · Expresiones regulares](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Regular_expressions)
- [MDN · Document.cookie](https://developer.mozilla.org/es/docs/Web/API/Document/cookie)
- [regex101](https://regex101.com/)

