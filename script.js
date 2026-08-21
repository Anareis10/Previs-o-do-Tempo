const botaoBuscar = document.getElementById("buscar");

botaoBuscar.addEventListener("click", buscarClima);

function buscarClima(){

    const cidade = document.getElementById("cidade").ariaValueMax.trim();

    if (cidade === "") {
        alert("Digite o nome de uma cidade.");
        return;
    }

    const chaveApi = "06256ac617031579ed7957130f6b7d2f";

    const url = 
        `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${chaveApi}&units=metric&lang=pt_br`;

    fetch(url)

        .then(function(resposta){

            if (!resposta.ok){
                throw new Error("Cidade não encontrada.")
            }

            return resposta.json();
        })

        .then(function(dados){

            console.log(dados);

            document.getElementById("nome__cidade").textContent = dados.name;

            document.getElementById("temperatura__min").textContent = dados.temp.min;

            document.getElementById("temperatura__max").textContent = dados.temp.max;

            document.getElementById("sensacao__min").textContent = dados.feels_like.min;

            document.getElementById("sensacao__max").textContent = dados.feels_like.max;

            document.getElementById("chuva").textContent = dados.rain;

            document.getElementById("umidade__min").textContent = dados.humidity.min;

            document.getElementById("umidade__max").textContent = dados.humidity.max;

            document.getElementById("vento__direcao").textContent = dados.wind_deg;

            document.getElementById("vento").textContent = dados.wind_speed;

            document.getElementById("direcao__rajada").textContent = dados.wind_deg;

            document.getElementById("rajada").textContent = dados.wind_gust;

            document.getElementById("nascer").textContent = dados.sunrise;

            document.getElementById("por").textContent = dados.sunset;

            document.getElementById("chance").textContent = dados.sunset;
        })
}