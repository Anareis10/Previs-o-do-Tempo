const botaoBuscar = document.getElementById("buscar");

botaoBuscar.addEventListener("click", buscarClima);

const chaveApi = "06256ac617031579ed7957130f6b7d2f";

function formatarHora(timestamp) {
    return new Date(timestamp * 1000).toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function buscarClima() {

    const cidade = document.getElementById("cidade").value.trim();

    if (cidade === "") {
        alert("Digite o nome de uma cidade.");
        return;
    }

    const url =
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(cidade)},BR&appid=${chaveApi}&units=metric&lang=pt_br`;

    fetch(url)
        .then(function (resposta) {

            if (!resposta.ok) {
                throw new Error("Cidade não encontrada.");
            }

            return resposta.json();
        })

        .then(function (dados) {

            console.log(dados);


            document.getElementById("nome__cidade").textContent =
                dados.city.name;


            const previsoes = dados.list;

            const madrugada = previsoes.filter(item => {
                const hora = new Date(item.dt * 1000).getHours();
                return hora >= 0 && hora < 6;
            });

            const manha = previsoes.filter(item => {
                const hora = new Date(item.dt * 1000).getHours();
                return hora >= 6 && hora < 12;
            });

            const tarde = previsoes.filter(item => {
                const hora = new Date(item.dt * 1000).getHours();
                return hora >= 12 && hora < 18;
            });

            const noite = previsoes.filter(item => {
                const hora = new Date(item.dt * 1000).getHours();
                return hora >= 18 && hora <= 23;
            });


            const icones = document.querySelectorAll(".icone__clima");

            const periodos = [
                madrugada,
                manha,
                tarde,
                noite
            ];

            periodos.forEach(function (periodo, indice) {

                if (periodo.length > 0) {

                    const previsao = periodo[0];

                    icones[indice].src =
                        `https://openweathermap.org/img/wn/${previsao.weather[0].icon}@2x.png`;

                    icones[indice].alt =
                        previsao.weather[0].description;
                }
            });


            const primeiraPrevisao = previsoes[0];


            document.getElementById("temperatura__min").textContent =
                Math.round(primeiraPrevisao.main.temp_min);

            document.getElementById("temperatura__max").textContent =
                Math.round(primeiraPrevisao.main.temp_max);


            document.getElementById("sensacao__min").textContent =
                Math.round(primeiraPrevisao.main.feels_like);

            document.getElementById("sensacao__max").textContent =
                Math.round(primeiraPrevisao.main.feels_like);


            document.getElementById("umidade__min").textContent =
                primeiraPrevisao.main.humidity;

            document.getElementById("umidade__max").textContent =
                primeiraPrevisao.main.humidity;


            const chuva =
                primeiraPrevisao.rain?.["3h"] ?? 0;

            document.getElementById("chuva").textContent =
                chuva.toFixed(1);


            document.getElementById("vento__direcao").textContent =
                primeiraPrevisao.wind.deg;

            document.getElementById("vento").textContent =
                (primeiraPrevisao.wind.speed * 3.6).toFixed(1);



            document.getElementById("direcao__rajada").textContent =
                primeiraPrevisao.wind.deg;

            document.getElementById("rajada").textContent =
                primeiraPrevisao.wind.gust
                    ? (primeiraPrevisao.wind.gust * 3.6).toFixed(1)
                    : "0";


            document.getElementById("nascer").textContent =
                formatarHora(dados.city.sunrise);

            document.getElementById("por").textContent =
                formatarHora(dados.city.sunset);


            const chanceChuva =
                Math.round((primeiraPrevisao.pop || 0) * 100);

            document.getElementById("chance").textContent =
                chanceChuva + "%";

            const clima = dados.weather[0].main.toLowerCase();
            const corpo = document.body;

            corpo.classList.remove('sol', 'chuva', 'nublado');

            if (clima.includes('clear')){
                corpo.classList.add('sol');
            } else if (clima.includes('rain')){
                corpo.classList.add('chuva');
            } else if (clima.includes('clouds')){
                corpo.classList.add('nublado');
            }  else if (clima.includes('snow')){
                corpo.classList.add('neve');
            } else if (clima.includes('snow')){
                corpo.classList.add('neve');
            } else if (clima.includes('cold')){
                corpo.classList.add('frio');
            }

        })

        .catch(function (erro) {

            console.error("Erro:", erro);

            alert("Não foi possível encontrar a cidade.");
        });
}