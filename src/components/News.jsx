import { useState } from "react";

function News() {

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.includes('@')) {
      setError('Por favor, insira um e-mail válido.');
      setSuccess('');
      return;
    }

    setError('');
    setSuccess('Obrigado por assinar nossa newsletter!');
    setEmail('');
  }

  return (
    
    <form onSubmit={handleSubmit} noValidate>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="form__input"
        type="email"
        placeholder="seu@email.com"
      />

      <button className="btn" type="submit">
        Assinar
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

    </form>
  )
}

export default News;