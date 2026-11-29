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
            <button className="btn">Publicar Vaga - $299</button>
        </div>
    </header>
    )
}

export default Header;