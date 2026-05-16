# Explicación del Código Vue.js (Composition API)

Este archivo proporciona una explicación detallada del código JavaScript que utiliza el framework **Vue.js** (versión 3) con la sintaxis de la **Composition API** (el enfoque moderno de Vue).

---

## Código Analizado

```javascript
//console.log(Vue)

const { createApp, ref } = Vue;

const app = createApp({
    template:`
        <h1>{{ message }}</h1>
        <h1>{{ author }}</h1>
        <p>Desde appjs</p>  
    `,
    //se ejecutara tan pronto cargue el documento
    setup(){
        let message = ref("soy shaman")
        let author =  ref("Bruce Wayne")
        setTimeout(()=>{
            message.value = 'siy goku';
            author.value = 'Akira toriyama';
            console.log("ejecutando")
        },5000)

        return {
            message,
            author,
        }

    }
})

app.mount('#app')
```

**createApp:** Es la función global de Vue encargada de inicializar y crear una nueva instancia de la aplicación.

**ref:** Es una función fundamental de la Composition API de Vue. Se utiliza para declarar variables reactivas. Cuando el valor de una variable envuelta en un ref cambia, Vue detecta automáticamente el cambio y actualiza la interfaz de usuario (DOM) en tiempo real

## Creación de la Aplicación y Plantilla (template)

```javascript
const app = createApp({
template:`
        <h1>{{ message }}</h1>
        <h1>{{ author }}</h1>
        <p>Desde appjs</p>  
    `,
```

- Se invoca a `createApp` pasando un objeto de configuración.
- La propiedad `template` define la estructura HTML que se va a renderizar.
- Se utiliza la sintaxis de doble llave `{{ }}` (interpolación o Mustache) para vincular dinámicamente los valores de las variables message y author dentro del HTML.

## La Función setup()

```JavaScript
   setup(){
        let message = ref("soy shaman")
        let author =  ref("Bruce Wayne")
```
- **setup()** es el punto de entrada principal para el uso de la Composition API en Vue 3. Se ejecuta de forma síncrona antes de que el componente sea montado.

- Aquí se inicializan dos referencias reactivas con sus valores por defecto:
     * `message` inicia con el texto "soy shaman".
     * `author` inicia con el texto "Bruce Wayne".