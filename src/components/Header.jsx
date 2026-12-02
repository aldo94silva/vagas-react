import { Link } from "react-router";
import '../style/Header.css'

function Header() {
    return(
    <header>
        
        <Link to="/home" className="logo-link">
                <h1>OpenBoard</h1>
            </Link>
        
        <div className="header">
            <a href="">Entrar</a>
            
        <Link to="/publicar-vaga" id="bt" className="btn cta">

          Publicar Vaga - $299
        </Link>
        </div>
    </header>
    )
}

export default Header;