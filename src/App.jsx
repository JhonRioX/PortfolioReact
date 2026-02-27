import imagemDev from "./images/developer-coding.png"
import iconeGithub from "./images/logo-github.png"
import iconeLinkedin from "./images/logo-linkedin.png"

function App() {

  return (
    <main>
      <section>
        <p>Olá! Seja bem-vindo(a) ao meu portfólio.</p>

        <p>Meu nome é <span>Fulano</span> e eu sou um desenvolvedor web</p>

        <div id="redes-sociais">
          <a href="#">
            <img id="logoRede" src={iconeGithub} alt="" />
          </a>
          <a href="#">
            <img id="logoRede" src={iconeLinkedin} alt="" />
          </a>
        </div>

        <a href="#sobreMim">
          <button>Conheça mais sobre mim</button>
        </a>
      </section>

      <section>
        <img id="imagemDev" src={imagemDev} />
      </section>
    </main>
  )

}

export default App