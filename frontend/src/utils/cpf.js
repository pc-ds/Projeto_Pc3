export function somenteDigitos(valor) {
  return String(valor ?? '').replace(/\D/g, '');
}

export function mascararCpf(valor) {
  const digitos = somenteDigitos(valor);
  const p1 = digitos.slice(0, 3);
  const p2 = digitos.slice(3, 6);
  const p3 = digitos.slice(6, 9);
  const p4 = digitos.slice(9, 11);

  let resultado = p1;
  if (p2) resultado += '.' + p2;
  if (p3) resultado += '.' + p3;
  if (p4) resultado += '-' + p4;
  return resultado;
}
