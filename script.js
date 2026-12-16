const WHATSAPP = '5511953341006';
const linkWhats = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

// Botões com data-msg abrem o WhatsApp já com a mensagem escrita
document.querySelectorAll('a[data-msg]').forEach((a) => {
  a.href = linkWhats(a.dataset.msg);
});

// Simulador de agendamento
const form = document.getElementById('simulador');
const hoje = new Date();
form.dia.min = [
  hoje.getFullYear(),
  String(hoje.getMonth() + 1).padStart(2, '0'),
  String(hoje.getDate()).padStart(2, '0'),
].join('-');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const { nome, modelo, material, dia, turno } = Object.fromEntries(new FormData(form));
  const data = dia.split('-').reverse().join('/');
  const msg = [
    'Oi Cínthia! Quero agendar um horário.',
    `Nome: ${nome.trim()}`,
    `Estilo: ${modelo}`,
    `Material/jumbo: ${material}`,
    `Preferência: ${data}, ${turno.toLowerCase()}`,
  ].join('\n');
  // Na mesma aba, para não ser bloqueado como pop-up no celular
  window.location.href = linkWhats(msg);
});

// Galeria: amplia a foto ao tocar
const lightbox = document.getElementById('lightbox');
const fotoGrande = lightbox.querySelector('img');
const legenda = lightbox.querySelector('p');

document.querySelectorAll('.galeria button').forEach((botao) => {
  botao.addEventListener('click', () => {
    const img = botao.querySelector('img');
    if (!img) return; // foto ainda não foi adicionada
    fotoGrande.src = img.src;
    fotoGrande.alt = img.alt;
    legenda.textContent = img.alt;
    lightbox.showModal();
  });
});

// Fecha no X ou tocando fora da foto (Esc já funciona sozinho)
lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.close();
});
