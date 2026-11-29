import { useState } from "react";
import { useNavigate } from "react-router";
import '../style/Login.css';
import { Mail, Lock, Eye } from "lucide-react";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (

        <main className="login_pagina">

            <div className="login_container">

                <form className="login_card"
                    onSubmit={(e) => {
                        e.preventDefault();
                        console.log(email, password);
                        navigate('/home');
                    }}>

                    <div className="login_header">
                        <h3>Bem-Vindo!</h3>
                        <p>Entre na sua conta para continuar</p>
                    </div>

                    <div className="input_grupo">

                        <div className="input_icon">

                            <Mail size={20} className="input_icone_svg" />
                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                type="email"
                                placeholder="Email"
                            />
                        </div>
                    </div>

                    <div className="input_grupo">

                        <div className="input_icon">
                            <Lock size={20} className="input_icone_svg" />
                            <input
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                type="password"
                                placeholder="Senha"
                            />
                        </div>

                    </div>

                    <button type="submit" className="login_botao">Entrar</button>

                    <p className="destaque">Ou</p>

                    <div className="alinhar">
                        <p>Ainda não possui uma conta?
                            <a href=""> Cadastre-se</a>
                        </p>
                    </div>
                </form>
            </div>
        </main>
    )
};
export default Login;