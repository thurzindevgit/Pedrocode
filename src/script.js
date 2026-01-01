document.addEventListener("DOMContentLoaded", () => {

  const textos = [
    "Desenvolvedor Web",
    "Segurança da Informação",
    "Analista de Sistemas",
    "Full Stack"
  ];

  const elemento = document.getElementById("type");

  let textoIndex = 0;
  let letraIndex = 0;
  let apagando = false;

  function typeWriter() {
    const textoAtual = textos[textoIndex];

    if (!apagando) {
      // digitando
      elemento.textContent += textoAtual.charAt(letraIndex);
      letraIndex++;

      if (letraIndex === textoAtual.length) {
        setTimeout(() => apagando = true, 1200); // pausa
      }
    } else {
      // apagando
      elemento.textContent = textoAtual.substring(0, letraIndex - 1);
      letraIndex--;

      if (letraIndex === 0) {
        apagando = false;
        textoIndex = (textoIndex + 1) % textos.length;
      }
    }

    const velocidade = apagando ? 50 : 90;
    setTimeout(typeWriter, velocidade);
  }

  typeWriter();
});