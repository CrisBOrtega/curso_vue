//console.log(Vue)

const { createApp, ref } = Vue;

const app = createApp({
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