import "./Sobre.css";

export const Sobre = ({categoria}) => {
    return (
        <div id={categoria}>
            <div id="resumo">
                <h2>Sobre mim</h2>
                <p>
                    Meu nome é Fulano e eu estudo desenvolvimento web desde janeiro de 2024.
                    Comecei meus estudos em HTML/CSS e hoje tenho conhecimento de diversas tecnologias.<br/><br/>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
            </div>

            <div id="meus-conhecimentos">
                <h2>Meus conhecimentos</h2>
                <ul>
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>JavaScript</li>
                    <li>ReactJS</li>
                </ul>
            </div>
        </div>
    )
}