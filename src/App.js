import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [codigo, setCodigo] = useState('');
  const [usr, setUsr] = useState('');
  const [pswd, setPswd] = useState('');

  const isDisabled = !codigo || !usr || !pswd;

  return (
    <div className="login-container">
      <h1 className="login-title">Bienvenido a Fintrust</h1>
      <h2 className="login-subtitle">Acceso a tu cuenta</h2>
      <form className="login-form">
        <div className="form-group">
          <label htmlFor="codigo">Código de cliente</label>
          <input
            id="codigo"
            type="text"
            value={codigo}
            onChange={e => setCodigo(e.target.value)}
            autoComplete="off"
            className="login-input"
            placeholder="Ingresa tu código"
          />
        </div>
        <div className="form-group">
          <label htmlFor="usr">Usuario</label>
          <input
            id="usr"
            type="text"
            value={usr}
            onChange={e => setUsr(e.target.value)}
            autoComplete="off"
            className="login-input"
            placeholder="Ingresa tu usuario"
          />
        </div>
        <div className="form-group">
          <label htmlFor="pswd">Contraseña</label>
          <input
            id="pswd"
            type="password"
            value={pswd}
            onChange={e => setPswd(e.target.value)}
            autoComplete="off"
            className="login-input"
            placeholder="Ingresa tu contraseña"
          />
        </div>
        <button
          type="submit"
          disabled={isDisabled}
          className="login-button"
        >
          Iniciar sesión
        </button>
      </form>
    </div>
  );
}