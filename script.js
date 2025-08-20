const content = document.getElementById('content');
const navLinks = document.querySelectorAll('nav ul li a');

const pages = {
  beranda: `
    <h2>Beranda</h2>
    <p>Selamat datang di halaman beranda aplikasi kami. Temukan berbagai informasi terbaru dan menarik.</p>
  `,
  galeri: `
    <h2>Galeri</h2>
    <p>Berikut adalah beberapa gambar dari galeri kami.</p>
    <div style="display:flex; flex-wrap: wrap; gap: 10px;">
      <img src="https://placeimg.com/150/100/nature" alt="Nature" />
      <img src="https://placeimg.com/150/100/tech" alt="Tech" />
      <img src="https://placeimg.com/150/100/arch" alt="Architecture" />
      <img src="https://placeimg.com/150/100/animals" alt="Animals" />
      <img src="https://placeimg.com/150/100/people" alt="People" />
    </div>
  `,
  profil: `
    <h2>Profil</h2>
    <p>Ini adalah halaman profil. Anda bisa menambahkan informasi tentang diri Anda atau organisasi di sini.</p>
  `,
  kontak: `
    <h2>Kontak</h2>
    <form id="contactForm">
      <label for="name">Nama:</label><br />
      <input type="text" id="name" name="name" required /><br /><br />
      <label for="email">Email:</label><br />
      <input type="email" id="email" name="email" required /><br /><br />
      <label for="message">Pesan:</label><br />
      <textarea id="message" name="message" rows="4" required></textarea><br /><br />
      <button type="submit">Kirim</button>
    </form>
    <div id="formMessage" style="margin-top:10px;"></div>
  `,
  video: `
    <h2>Video</h2>
    <p>Nikmati video berikut:</p>
    <video width="320" height="240" controls>
      <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
      Browser Anda tidak mendukung tag video.
    </video>
  `
};

function loadPage(page) {
  content.innerHTML = pages[page];
  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });

  if (page === 'kontak') {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formMessage.style.color = 'lightgreen';
      formMessage.textContent = `Terima kasih, ${form.name.value}! Pesan Anda telah diterima.`;
      form.reset();
    });
  }
}

// Event Listener untuk navigasi
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const page = e.target.dataset.page;
    loadPage(page);
  });
});

// Muat halaman default
loadPage('beranda');
