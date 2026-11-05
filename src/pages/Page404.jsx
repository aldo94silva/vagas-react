import { Link } from "react-router";

function Page404() {
    return (
        <div>
            <h1>404</h1>
            <p>Página não encontrda</p>
            <Link to="/">Voltar para a página inicial</Link>
        </div>
    )
}
export default Page404;