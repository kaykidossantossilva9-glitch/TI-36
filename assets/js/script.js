// #region Autodigit 



const frases = [
  "Tecnologia do futuro",
  "Futuros devs",
  "Inovação em site",
  "HTML,CSS e Javascript"
];

const el = document.getElementById('autodigit');

const VELOCIDADE_DIGITACAO = 70;   // ms por caractere ao escrever
const VELOCIDADE_APAGAR = 35;      // ms por caractere ao apagar
const PAUSA_FRASE = 1800;          // pausa com frase completa
const PAUSA_PROXIMA = 400;         // pausa antes de escrever a próxima

let fraseAtual = 0;
let charAtual = 0;
let apagando = false;

function loop() {
  const textoAlvo = frases[fraseAtual];

  if (!apagando) {
    charAtual++;
    el.textContent = textoAlvo.slice(0, charAtual);

    if (charAtual === textoAlvo.length) {
      apagando = true;
      setTimeout(loop, PAUSA_FRASE);
      return;
    }
    setTimeout(loop, VELOCIDADE_DIGITACAO);
  } else {
    charAtual--;
    el.textContent = textoAlvo.slice(0, charAtual);

    if (charAtual === 0) {
      apagando = false;
      fraseAtual = (fraseAtual + 1) % frases.length;
      setTimeout(loop, PAUSA_PROXIMA);
      return;
    }
    setTimeout(loop, VELOCIDADE_APAGAR);
  }
}

loop();


// Aqui vamos iniciar o loop 



// #endregion 


// #region swiper

 const swiperEl = document.querySelector('swiper-container');
      Object.assign(swiperEl, {
        slidesPerView: 1,
        spaceBetween: 10,
        pagination: {
          clickable: true,
        },
        breakpoints: {
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 50,
          },
        },
      });
      swiperEl.initialize();



// #endregion 



// #region menu hamburguer RESPONSIVO

// Seleciona o icone do hamburguer pelo id que colocamos no HTML
const menuIcon = document.getElementById('menu-icon');

//Seleciona o nav ( o menu com os links ) que fica dentro do header
constnav = document.getElementById(' header nav ');

// Quando houver o click no icone do header a função executa ativando o nav
menuIcon.addEventListener(' click', () =>{

  // Liga ou desliga a class ativo no nav (é ela que faz o menu aparecer/sumir no media.css)
  navigator.classList.toggle('ativo');

  //troca o icone de hamburguer para x  quando o menu AbstractRange, e quando volta fechado

  // Quanto estiver desligado
  menuIcon.classList.toggle('bx-menu')

  // Quando estiver ligado
  menuIcon. classList.toggle('bx-x')




});



