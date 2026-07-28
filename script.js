document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".main-header");

    // 1. Controle do Fundo do Menu Sticky
    window.addEventListener("scroll", () => {
        if (window.scrollY > 30) {
            header.classList.add("scroll-active");
        } else {
            header.classList.remove("scroll-active");
        }
    });

    // 2. Scroll Suave Calibrado (Evita sobreposição do Header fixo)
    const menuLinks = document.querySelectorAll(".nav-menu a, .btn[href^='#']"); // Pega o menu e os botões de CTA

    menuLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");

            if (targetId.startsWith("#") && targetId.length > 1) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const headerHeight = header.offsetHeight;

                    // Posição exata de partida e destino
                    const startPosition = window.scrollY;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    const distance = targetPosition - startPosition;

                    // Configurações da animação (Aumente a duração para ficar mais lento)
                    const duration = 1500; // 1.5 segundos para um deslize macio e elegante
                    let startTime = null;

                    // Função matemática: Ease-Out-Cubic (Começa rápido, desacelera suavemente no final)
                    function easeOutCubic(t, b, c, d) {
                        t /= d;
                        t--;
                        return c * (t * t * t + 1) + b;
                    }

                    // Loop de renderização sincronizado com a taxa de atualização do monitor (60Hz/120Hz)
                    function animation(currentTime) {
                        if (startTime === null) startTime = currentTime;
                        const timeElapsed = currentTime - startTime;

                        // Calcula a próxima posição do scroll com base na curva matemática
                        const run = easeOutCubic(
                            timeElapsed,
                            startPosition,
                            distance,
                            duration,
                        );
                        window.scrollTo(0, run);

                        // Se o tempo não acabou, continua a animação no próximo frame livre da GPU
                        if (timeElapsed < duration) {
                            requestAnimationFrame(animation);
                        } else {
                            window.scrollTo(0, targetPosition); // Garante a posição final exata
                        }
                    }

                    // Dispara a animação otimizada
                    requestAnimationFrame(animation);
                }
            }
        });
    });

    // 3. Ações Simuladas nos Botões
    const trackButtons = document.querySelectorAll(".btn");

    trackButtons.forEach((button) => {
        button.addEventListener("click", (e) => {
            if (button.getAttribute("href") === "#" || button.tagName === "BUTTON") {
                e.preventDefault();
            }
            if (button.textContent.includes("Rastrear")) {
                solicitarCodigoRastreio();
            }
        });
    });

    function solicitarCodigoRastreio() {
        const codigo = prompt(
            "Digite o código de rastreamento da sua bagagem (ex: BG-123456):",
        );
        if (codigo) {
            if (codigo.trim() === "") {
                alert("Por favor, insira um código válido.");
            } else {
                alert(
                    `Buscando informações para a bagagem ${codigo.toUpperCase()}... Conectando ao sistema do aeroporto.`,
                );
            }
        }
    }

    // 4. Animação Fluida de Entrada (Scroll Reveal)
    const animElements = document.querySelectorAll(
        ".card, .comparison-box, .company-text, .app-info, .app-mockup",
    );

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
    };

    const appearanceObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animElements.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition =
            "opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1), transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)";
        appearanceObserver.observe(el);
    });

    // 5. LÓGICA DO BOTÃO VOLTAR AO TOPO
    const backToTopButton = document.getElementById("back-to-top");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTopButton.classList.add("show");
        } else {
            backToTopButton.classList.remove("show");
        }
    });

    backToTopButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    });

    // 6. LÓGICA DO CARROSSEL AUTOMÁTICO DO MOCKUP
    const track = document.querySelector(".carousel-track");
    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".carousel-indicators .dot");

    let currentIndex = 0;
    const totalSlides = slides.length;
    const slideInterval = 4000;

    function updateCarousel(index) {
        // Correção sênior: Como cada slide tem 100% da largura do container,
        // deslocamos de 100 em 100% independentemente do número de slides.
        const percentage = -(index * 100);
        track.style.transform = `translateX(${percentage}%)`;

        // Atualiza as bolinhas
        dots.forEach((dot) => dot.classList.remove("active"));
        if (dots[index]) {
            dots[index].classList.add("active");
        }
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel(currentIndex);
    }

    // Inicializa o autoplay
    let carouselTimer = setInterval(nextSlide, slideInterval);

    // Cliques nas bolinhas
    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            currentIndex = index;
            updateCarousel(currentIndex);

            // Reseta o timer
            clearInterval(carouselTimer);
            carouselTimer = setInterval(nextSlide, slideInterval);
        });
    });
});
