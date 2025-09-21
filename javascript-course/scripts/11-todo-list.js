function cadastrar() {
  const firstName = document.querySelector(".NameOne").value;

  const secondName = document.querySelector(".NameTwo").value;

  const password = document.querySelector(".Password").value;

  const confirmPassword = document.querySelector(".ConfirmPassword").value;

  const email = document.querySelector(".email").value;

  const dateYear = document.querySelector(".dateYear").value;

  const Button = document.querySelector(".button-cad");

  console.log(dateYear);

  let User = [
    (nome = {
      primeiroNome: firstName,
      segundoNome: secondName,
    }),
    (senha = {
      senha: password,
      confirmSenha: confirmPassword,
    }),
    (email = {
      email: email,
    }),
    (dataNasc = {}),
  ];
}
