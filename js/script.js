/**
 * SCRIPT DO INFOGRÁFICO INTERATIVO & EXPORTADOR PDF
 */

document.addEventListener('DOMContentLoaded', () => {
    const ramoCards = document.querySelectorAll('.ramo-card');
    const btnExplodirMapa = document.getElementById('btnExplodirMapa');
    const contadorProgresso = document.getElementById('contadorProgresso');
    const barraProgresso = document.getElementById('barraProgresso');

    // Função para atualizar a barra de progresso (Gamificação)
    function atualizarProgresso() {
        const total = ramoCards.length;
        const abertos = document.querySelectorAll('.ramo-card.expandido').length;
        const porcentagem = (abertos / total) * 100;
        
        if (contadorProgresso) contadorProgresso.textContent = abertos;
        if (barraProgresso) barraProgresso.style.width = porcentagem + '%';
    }

    // Evento de clique em cada ramo individual
    ramoCards.forEach(card => {
        const trigger = card.querySelector('.ramo-trigger');
        if (trigger) {
            trigger.addEventListener('click', () => {
                card.classList.toggle('expandido');
                atualizarProgresso();
            });
        }
    });

    // Botão Raiz: Explodir ou Recolher todos
    if (btnExplodirMapa) {
        btnExplodirMapa.addEventListener('click', () => {
            const estaExpandido = btnExplodirMapa.querySelector('span').textContent.includes("Recolher");
            
            ramoCards.forEach(card => {
                if (!estaExpandido) {
                    card.classList.add('expandido');
                } else {
                    card.classList.remove('expandido');
                }
            });

            // Feedback visual no botão
            btnExplodirMapa.querySelector('span').textContent = estaExpandido 
                ? "Vida Acadêmica na Univesp" 
                : "Recolher Todo o Mapa";
            
            atualizarProgresso();
        });
    }

    // Botão de Extrair PDF
    const btnExtrairPDF = document.getElementById('btnExtrairPDF');
    if (btnExtrairPDF) {
        btnExtrairPDF.addEventListener('click', () => {
            // Força abertura de todos para o PDF
            ramoCards.forEach(card => card.classList.add('expandido'));
            atualizarProgresso();

            // Pequeno delay para renderizar antes de chamar o print
            setTimeout(() => {
                window.print();
            }, 300);
        });
    }
});