/*slider*/

document.addEventListener("DOMContentLoaded", function() {
    const slides = document.querySelectorAll(".slide");
    let currentIndex = 0;
    let interval;
  
    function startSlider() {
      interval = setInterval(() => {
        slides[currentIndex].style.transform = "translateX(-100%)";
        currentIndex = (currentIndex + 1) % slides.length;
        slides[currentIndex].style.transform = "translateX(0)";
      }, 5000);
    }
  
    function stopSlider() {
      clearInterval(interval);
    }
  
    // Pause on hover
    const slider = document.getElementById("slider");
  
    slider.addEventListener("mouseenter", stopSlider);
    slider.addEventListener("mouseleave", startSlider);
  
    // Initial start
    startSlider();
});

/*NavBarPole*/

function Parilla() {

    const parrillaTab = document.getElementById('parrilla-tab');
    const poleTab = document.getElementById('pole-tab');
    const parrillaContent = document.getElementById('parrilla-content');
    const poleContent = document.getElementById('pole-content');

    parrillaTab.classList.add('active');
    poleTab.classList.remove('active');
    parrillaContent.classList.remove('hidden');
    poleContent.classList.add('hidden');
};

function Pole() {
    const parrillaTab = document.getElementById('parrilla-tab');
    const poleTab = document.getElementById('pole-tab');
    const parrillaContent = document.getElementById('parrilla-content');
    const poleContent = document.getElementById('pole-content');

    poleTab.classList.add('active');
    parrillaTab.classList.remove('active');
    poleContent.classList.remove('hidden');
    parrillaContent.classList.add('hidden');;
};
  
/*Insercion de Páginas*/

function insertHome() {
    const htmlContent = `
    <div class="homecont">
        <div class="welcome">
            <p class="bienv1">🏁 ¡Bienvenidos a la Casa de la Fórmula 1 en Costa Rica! 🏎️</p>
            <img src="img/f1 7.jpg" id="welcomeimg" alt="f1cover">
            <div class="welcometxt">
                <p class="bienv2">¡La emoción de la Fórmula 1 llega a toda velocidad hasta tu pantalla!</p>
                <p class="bienv3">Aquí vivirás cada carrera como si estuvieras en la parrilla de salida: noticias, análisis, resultados en vivo, historia y toda la pasión del deporte motor, con un toque 100% tico.</p>
                <p class="bienv4">Desde los rugidos del motor hasta la bandera a cuadros…</p>
                <p class="bienv5">¡Esto es F1CR, donde la adrenalina nunca se detiene! 🏁</p>
                <img src="img/f1logo.png" id="logointernal">
            </div>
        </div>
        <div class="social">
            <p class="socialtxt">Síguenos en nuestras Redes Sociales:</p>
            <div class="socialimg">
                <a href="https://www.facebook.com/F1CostaRica" target="_blank">
                    <img src="img/facebook.png">
                </a>
                <a href="https://www.instagram.com/F1CostaRica/" target="_blank">
                    <img src="img/instagram.png">
                </a>
                <a href="https://www.whatsapp.com/channel/0029Va8Lymu7YSd1y0pGBr3b" target="_blank">
                    <img src="img/WA.png">
                </a>
            </div>
        </div>
        <div class="podcastoption">
            <div class="podcasttxt">
                <p>Escuchanos en nuestro Podcast</p>
            </div>
            <div class="podcastimg">
                <img src="img/f1CR1.jpg">
            </div>
        </div>
    </div>
    `;
    document.getElementById('tab').innerHTML = "";
    document.getElementById('tab').innerHTML = htmlContent;
}


function insertNoticias() {
    document.getElementById('tab').innerHTML = "";
    const htmlContent = `
    <div class="newscont">
        <iframe src="https://es.motorsport.com/f1/"></iframe>
    </div>
    `;

    document.getElementById('tab').innerHTML = htmlContent;
}


function insertPole() {
    document.getElementById('tab').innerHTML = "";
    const htmlContent = `
    <div class=sub>
        <div class="navbar">
            <div class="nav-item active" id="parrilla-tab" onclick="Parilla()">Parrilla</div>
            <div class="nav-item" id="pole-tab" onclick="Pole()">Pole</div>
        </div>

        <div class="content">
        <div id="parrilla-content">
            <h2>Parrilla de salida - GP Arabia Saudí 2025</h2>
            <ul>
            <li><strong>1.</strong> Max Verstappen (Red Bull)</li>
            <li><strong>2.</strong> Oscar Piastri (McLaren)</li>
            <li><strong>3.</strong> George Russell (Mercedes)</li>
            <li><strong>4.</strong> Charles Leclerc (Ferrari)</li>
            <li><strong>5.</strong> Kimi Antonelli (Mercedes)</li>
            <li><strong>6.</strong> Carlos Sainz (Williams)</li>
            <li><strong>7.</strong> Lewis Hamilton (Ferrari)</li>
            <li><strong>8.</strong> Yuki Tsunoda (Red Bull)</li>
            <li><strong>9.</strong> Pierre Gasly (Alpine)</li>
            <li><strong>10.</strong> Lando Norris (McLaren)</li>
            </ul>
        </div>

            <div id="pole-content" class="hidden">
                <img src="img/f1 5.jpg" alt="f1Max" id="imgpole">
                <h2>Pole Position - GP Arabia Saudí 2025</h2>
                <p><strong>Piloto:</strong> Max Verstappen</p>
                <p><strong>Equipo:</strong> Red Bull Racing</p>
                <p><strong>Tiempo:</strong> 1:27.294</p>
                <p><strong>Fecha:</strong> 19 de abril de 2025</p>
                <p><a href="https://www.formula1.com/en/video/2025-saudi-arabian-gp-qualifying-max-verstappen-crosses-the-line-to-seal-pole-position.1829860009919320894" target="_blank">Ver vuelta de la pole position</a></p>
            </div>
        </div>
    </div>
    `;

    document.getElementById('tab').innerHTML = htmlContent;
}

function insertBlog() {
    document.getElementById('tab').innerHTML = "";
    const htmlContent = `
    <div class="blogcont">
        <iframe src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fphoto.php%3Ffbid%3D1239616608166654%26set%3Da.510218431106479%26type%3D3&show_text=true&width=500" width="500" height="645" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
        <iframe src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FF1CostaRica%2Fposts%2Fpfbid0ENqCCk91Mb9gAGmPRvg872SJpetAWNkk289KiNadx2xZpsj6su6B4ePr2qkidLDDl&show_text=true&width=500" width="500" height="589" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
        <iframe src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FF1CostaRica%2Fposts%2Fpfbid027gG89fXpdL93bmS7qBse2swzXU4oeqkqskbuBummrCJFw2JKHqjBLZ5zuxefAMPEl&show_text=true&width=500" width="500" height="589" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
        <iframe src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FF1CostaRica%2Fposts%2Fpfbid02XFu91g5UbaDrJmBzvKUDgjRKw5NcqXcTo5hbDjahw1bBVRTpBXQ1Ard82TAyfVJPl&show_text=false&width=500" width="500" height="498" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
        <iframe src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FF1CostaRica%2Fposts%2Fpfbid02BWBC1V9s5A8k9xQAhEkPK48DvqbkeaL7oMpztigKwKACPJuesAQN7xXSm9GAH7Fal&show_text=true&width=500" width="500" height="589" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
        <iframe src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FF1CostaRica%2Fposts%2Fpfbid02xuZRaR5Sr8En3v6qFFUcKvsK7ox2thGs3fchmdQudfDMLT13rukaPwce7TdMw9cYl&show_text=true&width=500" width="500" height="589" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
    </div>
    `;

    document.getElementById('tab').innerHTML = htmlContent;
}

function insertGaleria() {

    document.getElementById('tab').innerHTML = "";
    const htmlContent = `
    <div class="galeria">
        <div class="gallery-container">
            <h2 class="gallery-title">Galería de Imágenes F1</h2>
            <div class="gallery-grid">
                <img src="img/gal1.jpg" alt="F1 1">
                <img src="img/gal2.jpg" alt="F1 2">
                <img src="img/gal3.jpg" alt="F1 3">
                <img src="img/gal4.jpg" alt="F1 4">
                <img src="img/gal5.jpg" alt="F1 5">
                <img src="img/f1 1.png" alt="F1 6">
                <img src="img/f1 2.png" alt="F1 7">
                <img src="img/f1 3.png" alt="F1 8">
                <img src="img/f1 4.jpg" alt="F1 9">
                <img src="img/f1 5.jpg" alt="F1 10">
            </div>
        </div>

        <div class="lightbox" id="lightbox">
            <div class="lightbox-content">
            <button class="close-btn" id="closeBtn">×</button>
            <img id="lightboxImg" src="" alt="Expanded">
            </div>
        </div>
    </div>
    `;

    document.getElementById('tab').innerHTML = htmlContent;

    const images = document.querySelectorAll('.gallery-grid img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const closeBtn = document.getElementById('closeBtn');

    images.forEach(img => {
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightbox.style.display = 'flex';
      });
    });

    closeBtn.addEventListener('click', () => {
      lightbox.style.display = 'none';
      lightboxImg.src = '';
    });

    // Cerrar al hacer clic fuera de la imagen
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.style.display = 'none';
        lightboxImg.src = '';
      }
    });
}