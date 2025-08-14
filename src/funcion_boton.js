export function isButtonDisabled(codigo, usr, pswd) {
  if( !codigo || !usr || !pswd){
    return true;
  }
  return false;
}

export function canLogin(codigo, usr, pswd) {
  if( !!codigo && !!usr && !!pswd){
    return true;
  }
    return false;
}

// Simulación de función Login
export function Login(codigo, usr, pswd) {
    if( codigo === '1143323' && usr === 'José' && pswd === 'password456'){
        return true;
    }
        return false;

}




