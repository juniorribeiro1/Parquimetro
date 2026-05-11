class Parquimetro {
    constructor(valor){
        this.valor = valor;
    }


    obterPreco(){
        if(this.valor < 1){
            return 0
        }
        if(this.valor < 1.75){
            return 1
        }else if (this.valor < 3){
            return 1.75
        }else {
            return 3
        }

    }

    calcularTempo(){
        if(this.valor < 1){
            return "Valor insuficiente"
        }

        if(this.valor < 1.75){
            return "30 minutos"
        }else if (this.valor < 3){
            return "60 minutos"
        }else {
            return "120 minutos"
        }
    }


    calcularTroco(){
       const troco = this.valor - this.obterPreco()
       return troco;

    }
}

const botao = document.getElementById("botao")

botao.addEventListener("click", function(){
    const valor = parseFloat(document.getElementById("valor").value)
    const parquimetro = new Parquimetro(valor)

    
    const tempo = parquimetro.calcularTempo()
    const troco = parquimetro.calcularTroco()

   document.getElementById("mensagem").textContent = tempo
   document.getElementById("troco").textContent = troco

})





