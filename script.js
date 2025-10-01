// 1 ouvir o evento de quando o usuário sair do campo cep

  document.getElementById("cep").addEventListener("blur", (evento) => {
        const cepInformado = evento.target.value; 

        if (!(cepInformado.length === 8)) 
            return;

        fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
            .then(response => response.json())
            .then(data => {
                if (!data.erro) {
                    document.getElementById("logradouro").value = data.logradouro;
                    document.getElementById("bairro").value = data.bairro;
                    document.getElementById("cidade").value = data.localidade;
                    document.getElementById("estado").value = data.uf;
                } else {
                    alert("CEP não encontrado.");
                }
            })
            .catch(error => console.error("Erro ao buscar o CEP: ", error));
    });

    // Botão salvar
    const botaoTema = document.getElementById('botaoTema');

    botaoTema.addEventListener("click", () => {
        const valorNome = document.getElementById("nome").value;
        const valorSobrenome = document.getElementById("sobrenome").value;
        const valorNumero = document.getElementById("numero").value;
        const valorCep = document.getElementById("cep").value;
        const valorLogradouro = document.getElementById("logradouro").value;
        const valorBairro = document.getElementById("bairro").value;
        const valorCidade = document.getElementById("cidade").value;
        const valorEstado = document.getElementById("estado").value;

        // salvar tudo como objeto JSON no localStorage
        const dados = {
            nome: valorNome,
            sobrenome: valorSobrenome,
            numero: valorNumero,
            cep: valorCep,
            logradouro: valorLogradouro,
            bairro: valorBairro,
            cidade: valorCidade,
            estado: valorEstado
        };

        localStorage.setItem("cadastro", JSON.stringify(dados));

    });

    // recuperar os dados
    document.addEventListener("DOMContentLoaded", () => {
        const dadosSalvos = localStorage.getItem("cadastro");
        if (dadosSalvos) {
            const dados = JSON.parse(dadosSalvos);

            document.getElementById("nome").value = dados.nome;
            document.getElementById("sobrenome").value = dados.sobrenome;
            document.getElementById("numero").value = dados.numero;
            document.getElementById("cep").value = dados.cep;
            document.getElementById("logradouro").value = dados.logradouro;
            document.getElementById("bairro").value = dados.bairro;
            document.getElementById("cidade").value = dados.cidade;
            document.getElementById("estado").value = dados.estado;
        }
    });