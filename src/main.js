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