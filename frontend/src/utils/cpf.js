// Remove tudo que não for número: "123.456-7a" vira "1234567".
// /\D/g é uma expressão regular: \D casa com qualquer caractere que NÃO é
// dígito, e o g (global) faz trocar todas as ocorrências, não só a primeira.
export function somenteDigitos(valor) {
  return String(valor ?? '').replace(/\D/g, '');
}

// Mostra o CPF com pontos e traço, mesmo que esteja incompleto:
// "1234" vira "123.4" e "12345678901" vira "123.456.789-01".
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
