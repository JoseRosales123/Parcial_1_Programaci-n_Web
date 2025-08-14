// Pruebas unitarias simples
import { isButtonDisabled, canLogin, Login } from '../funcion_boton.js';

test('boton deshabilitado', () => {
  expect(isButtonDisabled('', 'Paula', 'password123')).toBe(true);
});
test('boton habilitado', () => {
  expect(canLogin('1143323', 'José', 'password456')).toBe(true);
});

test('Login function', () => {
    expect(Login('1143323', 'José', 'password456')).toBe(true);
});