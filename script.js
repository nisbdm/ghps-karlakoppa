
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Kannada:wght@400;500;600;700&display=swap');

:root {
  --green: #145c42;
  --dark: #103c2e;
  --gold: #e9b84d;
  --light: #f3f7f4;
  --text: #25352d;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html { scroll-behavior: smooth; }

body {
  font-family: 'Inter', 'Noto Sans Kannada', sans-serif;
  color: var(--text);
  line-height: 1.7;
}

.container {
  width: min(1120px, 90%);
  margin: auto;
}

.header {
  background: white;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 15px #00000012;
}

.nav {
  min-height: 78px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: var(--dark);
}

.brand img {
  width: 48px;
  height: 48px;
  object-fit: contain;
}

.brand h2 { font-size: 18px; }
.brand small { color: #68786e; font-size: 11px; }

nav {
  display: flex;
  gap: 19px;
}

nav a {
  color: var(--text);
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
}

nav a:hover { color: var(--green); }

.menu-btn {
  display: none;
  background: var(--green);
  color: white;
  border: 0;
  padding: 8px 13px;
  border-radius: 6px;
  font-size: 20px;
}

.hero {
  min-height: 540px;
  display: flex;
  align-items: center;
  color: white;
  background:
    linear-gradient(90deg, #103c2eeF, #103c2e88),
    url("images/school.jpg") center/cover no-repeat;
}

.hero-content { padding-top: 65px; padding-bottom: 65px; }

.tag, .section-title span {
  color: var(--gold);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

.hero h1 {
  font-size: clamp(36px, 6vw, 62px);
  line-height: 1.15;
  margin: 18px 0;
}

.hero h2 {
  font-family: 'Noto Sans Kannada', sans-serif;
  margin-bottom: 10px;
}

.hero p { margin-bottom: 25px; color: #e4eee8; }

.btn {
  display: inline-block;
  background: var(--gold);
  color: #243323;
  padding: 12px 22px;
  border: none;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 700;
  cursor: pointer;
  margin: 5px 5px 5px 0;
}

.btn:hover { filter: brightness(.94); }

.btn-outline {
  border: 1px solid white;
  color: white;
  background: transparent;
}

.section { padding-top: 75px; padding-bottom: 75px; }

.light-bg { background: var(--light); }

.section-title {
  text-align: center;
  margin-bottom: 40px;
}

.section-title span { color: var(--green); }

.section-title h2 {
  color: var(--dark);
  font-size: 30px;
  margin: 8px 0;
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 45px;
}

.about-grid img {
  width: 100%;
  height: 330px;
  object-fit: cover;
  border-radius: 12px;
}

.about-grid h3 { color: var(--green); margin-bottom: 15px; }

.about-grid p { margin-bottom: 15px; }

.text-link { color: var(--green); font-weight: 700; }

.cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.facility-card {
  background: white;
  border-radius: 10px;
  padding: 25px 18px;
  text-align: center;
  box-shadow: 0 5px 20px #00000008;
}

.facility-card .symbol {
  font-size: 32px;
  margin-bottom: 10px;
}

.facility-card h3 { color: var(--green); font-size: 17px; }
.facility-card p { font-size: 13px; margin-top: 8px; color: #64736a; }

.notice-list {
  display: grid;
  gap: 12px;
  max-width: 800px;
  margin: auto;
}

.notice {
  border-left: 4px solid var(--green);
  padding: 16px 20px;
  background: var(--light);
  border-radius: 5px;
}

.notice strong { color: var(--green); }

.notice small {
  display: block;
  color: #78877e;
  margin-bottom: 5px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.gallery img {
  width: 100%;
  height: 230px;
  object-fit: cover;
  border-radius: 10px;
  background: #e2e9e4;
}

.admission-form {
  max-width: 800px;
  margin: auto;
  padding: 30px;
  background: white;
  box-shadow: 0 5px 30px #00000010;
  border-radius: 12px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

label { font-size: 14px; font-weight: 600; }

input, select {
  display: block;
  width: 100%;
  margin-top: 7px;
  padding: 13px;
  border: 1px solid #d5ded8;
  border-radius: 6px;
  font: inherit;
  background: white;
}

input:focus, select:focus {
  outline: 2px solid #9bc8ad;
  border-color: var(--green);
}

#formMessage { margin-top: 12px; color: var(--green); }

.contact-section {
  padding: 60px 0;
  background: var(--dark);
  color: white;
}

.contact-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;
}

.contact-grid h2 { margin: 10px 0; }

.contact-grid a {
  display: block;
  color: #d8e7dd;
  text-decoration: none;
  margin-top: 8px;
}

footer {
  background: #09291f;
  color: #cbd9d0;
  padding: 20px;
  text-align: center;
  font-size: 12px;
}

@media(max-width: 850px) {
  .menu-btn { display: block; }

  nav {
    display: none;
    position: absolute;
    top: 78px;
    left: 0;
    right: 0;
    background: white;
    padding: 20px 5%;
    flex-direction: column;
    box-shadow: 0 8px 12px #00000012;
  }

  nav.open { display: flex; }
  .cards { grid-template-columns: repeat(2, 1fr); }
}

@media(max-width: 600px) {
  .about-grid, .contact-grid, .form-grid {
    grid-template-columns: 1fr;
  }

  .gallery { grid-template-columns: 1fr 1fr; }
  .gallery img { height: 150px; }
  .hero { min-height: 480px; }
  .section { padding-top: 50px; padding-bottom: 50px; }
  .section-title h2 { font-size: 25px; }
  .admission-form { padding: 20px; }
}

@media(max-width: 380px) {
  .cards, .gallery { grid-template-columns: 1fr; }
}
