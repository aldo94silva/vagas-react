import { useState } from "react";

function News() {

  const [email, setemail] = useState('');
  const [error] = useState('');
  const [success] = useState('');

  function handleOnClick(e) {
    e.preventDefault();

    if (!email.includes('@')) {
      setError('Por favor, insira im email válido.');
      setSuccess("");
      return;
    } else {
      setError("");
      serSuccess('Obrigado por assinar nossa newsletter!');
      setEmail("");
    }

  }

  return (
    <form>
      <input
        value={email}
        onChange={(e) => setemail(e.target.value)}
        className="form__input"
        type="email"
        placeholder="seu@email.com"
      />

      <button
        className="btn"
        type="submit">Assinar
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

    </form>
  )
}
export default News;