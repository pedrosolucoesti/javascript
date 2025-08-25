function cadastrar() {
    var login_cad = document.getElementById('cad-input-login');
    var senha_cad = document.getElementById('cad-input-password');
    var confirm_senha = document.getElementById('cad-input-confirm-password');

    var res = document.getElementById('res');

    res.innerHTML = ""
    senha_cad.style.border = ''
    confirm_senha.style.border = ''

    res.style.color = ''
    res.style.border = ''

    if (login_cad.value === "" || senha_cad.value === "" || confirm_senha.value === "") {
        res.innerHTML = "Complete todos os campos acima e tente novamente. "
        res.style.color = 'red'
        res.style.border = '1px solid red'
        return false;
    } else {

    }

    if (senha_cad !== confirm_senha) {
        res.innerHTML = "As senhas não coincidem, tente novamente,";
        senha_cad.style.border = '1px solid red';
        confirm_senha.style.border = '1px solid red';
        return false;
    } 

    if (senha_cad.length < 8) {
        res.innerHTML = "A senha deve ter pelo menos 8 caracteres. ";
        senha_cad.style.border = '1px solid red';
        confirm_senha.style.border = '1px solid red';
        return false;
    }

    res.innerHTML = "Login concluido com sucesso: "
    res.style.color = 'green'
    return true;
}
