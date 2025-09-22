// to get current year
function getYear() {
    var currentDate = new Date();
    var currentYear = currentDate.getFullYear();
    document.querySelector("#displayYear").innerHTML = currentYear;
}

getYear();


// client section owl carousel
$(".client_owl-carousel").owlCarousel({
    loop: true,
    margin: 20,
    dots: false,
    nav: true,
    navText: [],
    autoplay: true,
    autoplayHoverPause: true,
    navText: [
        '<i class="fa fa-angle-left" aria-hidden="true"></i>',
        '<i class="fa fa-angle-right" aria-hidden="true"></i>'
    ],
    responsive: {
        0: {
            items: 1
        },
        600: {
            items: 2
        },
        1000: {
            items: 2
        }
    }
});



/** google_map js **/
function myMap() {
    var mapProp = {
        center: new google.maps.LatLng(40.712775, -74.005973),
        zoom: 18,
    };
    var map = new google.maps.Map(document.getElementById("googleMap"), mapProp);
}

document.addEventListener("DOMContentLoaded", function () {
    // Obtener la URL actual sin el dominio
    let currentPage = window.location.pathname.split("/").pop();

    // Buscar todos los enlaces del navbar
    let navLinks = document.querySelectorAll(".navbar-nav .nav-item .nav-link");

    navLinks.forEach((link) => {
      let linkHref = link.getAttribute("href");

      // Si la URL actual coincide con el href, agregar la clase "active"
      if (linkHref === currentPage) {
        link.parentElement.classList.add("active");
      } else {
        link.parentElement.classList.remove("active");
      }
    });
  });


  document.addEventListener('DOMContentLoaded', () => {
    const statBlocks = document.querySelectorAll('.stat-block');
    const speed = 700; // Velocidad de la animación del contador en milisegundos
  
    function animateCounter(element) {
      const target = parseInt(element.dataset.target);
      const start = 0;
      const increment = Math.ceil(target / speed); // Ajusta el incremento para una animación fluida
      let current = start;
  
      const updateCounter = () => {
        if (current <= target) {
          element.textContent = (element.textContent.includes('+') ? '+' : '') + current + (element.textContent.includes('%') ? '%' : '');
          current += increment;
          setTimeout(updateCounter, 15); // Intervalo más pequeño para una animación más suave
        } else {
          element.textContent = (element.textContent.includes('+') ? '+' : '') + target + (element.textContent.includes('%') ? '%' : ''); // Asegura que el valor final sea exacto
        }
      };
  
      updateCounter();
    }
  
    // Función para observar si un elemento está en el viewport
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          const h2Element = entry.target.querySelector('h2');
          if (h2Element) {
            animateCounter(h2Element);
          }
          observer.unobserve(entry.target); // Deja de observar una vez que la animación se ha activado
        }
      });
    }, {
      threshold: 0.5 // Cambia este valor según necesites (0.5 significa que el 50% del elemento debe estar visible)
    });
  
    // Observa cada bloque de estadísticas
    statBlocks.forEach(block => {
      observer.observe(block);
    });
  });  

  // Animacion de fondo 

  const canvas = document.getElementById("particleCanvas");
        const ctx = canvas.getContext("2d");

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let particlesArray = [];

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 5 + 2; // Tamaño entre 2 y 7
                this.speedX = (Math.random() - 0.5) * 0.5; // Movimiento horizontal
                this.speedY = (Math.random() - 0.5) * 0.5; // Movimiento vertical
                this.opacity = Math.random(); // Transparencia inicial
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Desvanecimiento y reaparición
                this.opacity -= 0.005;
                if (this.opacity <= 0) {
                    this.x = Math.random() * canvas.width;
                    this.y = Math.random() * canvas.height;
                    this.opacity = 1;
                }
            }

            draw() {
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1; // Restablecer la opacidad global
            }
        }

        function initParticles() {
            particlesArray = [];
            for (let i = 0; i < 40; i++) { // Número de partículas
                particlesArray.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let particle of particlesArray) {
                particle.update();
                particle.draw();
            }
            requestAnimationFrame(animateParticles);
        }

        window.addEventListener("resize", () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        });

        initParticles();
        animateParticles();

// Aparicion de Formulario recibido

