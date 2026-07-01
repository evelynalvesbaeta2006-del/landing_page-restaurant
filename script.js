/*==========================================================
    LA BELLA CUCINA

    Arquivo: script.js

    Funcionalidades

    ✔ Menu Mobile
    ✔ Carrossel Automático
    ✔ Carrossel Manual
    ✔ Header Dinâmico
    ✔ Scroll Suave
    ✔ Animações ao Scroll
    ✔ Validação do Formulário
    ✔ Botão Voltar ao Topo
===========================================================*/


document.addEventListener("DOMContentLoaded", () => {

    iniciarMenuMobile();

    iniciarCarrossel();

    iniciarHeader();

    iniciarFormulario();

    iniciarAnimacoes();

    criarBotaoTopo();

});



/*==========================================================
                    MENU MOBILE
===========================================================*/

function iniciarMenuMobile() {

    const botao = document.querySelector(".btn-mobile");

    const menu = document.querySelector(".menu");

    if (!botao || !menu) return;

    botao.addEventListener("click", () => {

        menu.classList.toggle("active");

    });

    document.querySelectorAll(".menu a").forEach(link => {

        link.addEventListener("click", () => {

            menu.classList.remove("active");

        });

    });

}



/*==========================================================
                    HEADER AO ROLAR
===========================================================*/

function iniciarHeader() {

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            header.style.background = "#09375e";

            header.style.padding = "5px 0";

        } else {

            header.style.background = "rgba(15,76,129,.95)";

            header.style.padding = "0";

        }

    });

}



/*==========================================================
                    CARROSSEL
===========================================================*/

function iniciarCarrossel() {

    const track = document.querySelector(".carousel-track");

    if (!track) return;

    const slides = document.querySelectorAll(".carousel-track img");

    const btnPrev = document.querySelector(".prev");

    const btnNext = document.querySelector(".next");

    let indice = 0;

    function atualizarSlide() {

        track.style.transform = `translateX(-${indice * 100}%)`;

    }

    function proximoSlide() {

        indice++;

        if (indice >= slides.length) {

            indice = 0;

        }

        atualizarSlide();

    }

    function slideAnterior() {

        indice--;

        if (indice < 0) {

            indice = slides.length - 1;

        }

        atualizarSlide();

    }

    btnNext.addEventListener("click", proximoSlide);

    btnPrev.addEventListener("click", slideAnterior);

    setInterval(proximoSlide, 5000);

}



/*==========================================================
                VALIDAÇÃO DO FORMULÁRIO
===========================================================*/

function iniciarFormulario() {

    const formulario = document.getElementById("formContato");

    if (!formulario) return;

    formulario.addEventListener("submit", (event) => {

        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();

        const email = document.getElementById("email").value.trim();

        const mensagem = document.getElementById("mensagem").value.trim();

        if (nome.length < 3) {

            alert("Digite um nome válido.");

            return;

        }

        if (!validarEmail(email)) {

            alert("Digite um e-mail válido.");

            return;

        }

        if (mensagem.length < 10) {

            alert("A mensagem deve possuir pelo menos 10 caracteres.");

            return;

        }

        alert("Mensagem enviada com sucesso!");

        formulario.reset();

    });

}



/*==========================================================
                    VALIDAR EMAIL
===========================================================*/

function validarEmail(email) {

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);

}



/*==========================================================
            ANIMAÇÃO AO SCROLL
===========================================================*/

function iniciarAnimacoes() {

    const elementos = document.querySelectorAll(

        ".card, .beneficio, .sobre-texto, .sobre-imagem"

    );

    const observador = new IntersectionObserver((entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                entrada.target.style.opacity = "1";

                entrada.target.style.transform = "translateY(0)";

            }

        });

    });

    elementos.forEach((elemento) => {

        elemento.style.opacity = "0";

        elemento.style.transform = "translateY(40px)";

        elemento.style.transition = ".8s";

        observador.observe(elemento);

    });

}



/*==========================================================
                BOTÃO VOLTAR AO TOPO
===========================================================*/

function criarBotaoTopo() {

    const botao = document.createElement("button");

    botao.innerHTML = "↑";

    botao.classList.add("btn-topo");

    document.body.appendChild(botao);

    Object.assign(botao.style, {

        position: "fixed",

        right: "25px",

        bottom: "25px",

        width: "55px",

        height: "55px",

        borderRadius: "50%",

        border: "none",

        background: "#D4AF37",

        color: "#fff",

        fontSize: "22px",

        cursor: "pointer",

        boxShadow: "0 10px 20px rgba(0,0,0,.2)",

        display: "none",

        zIndex: "999"

    });

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            botao.style.display = "block";

        } else {

            botao.style.display = "none";

        }

    });

    botao.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}



/*==========================================================
                SCROLL SUAVE EXTRA
===========================================================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const destino = document.querySelector(this.getAttribute("href"));

        if (!destino) return;

        e.preventDefault();

        destino.scrollIntoView({

            behavior: "smooth"

        });

    });

});



/*==========================================================
                    FIM DO SCRIPT
===========================================================*/