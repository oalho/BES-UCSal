document.addEventListener("DOMContentLoaded", () => {
  // --- FILTRO DE PROJETOS ---
  const botoesFiltro = document.querySelectorAll(".filtro-btn");
  const cardsProjetos = document.querySelectorAll("#lista-projetos .card");
  const contadorProjetos = document.getElementById("contador-projetos");
  const mensagemVazia = document.getElementById("mensagem-vazia");

  function atualizarContador(visiveis, total) {
    contadorProjetos.textContent = `Mostrando ${visiveis} de ${total} projetos`;
    if (visiveis === 0) {
      mensagemVazia.classList.remove("oculto");
    } else {
      mensagemVazia.classList.add("oculto");
    }
  }

  botoesFiltro.forEach(botao => {
    botao.addEventListener("click", () => {
      // Atualiza estado ativo dos botões
      botoesFiltro.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      botao.classList.add("active");
      botao.setAttribute("aria-pressed", "true");

      const filtro = b.getAttribute ? botao.getAttribute("data-filter") : botao.dataset.filter;
      let visiveis = 0;

      cardsProjetos.forEach(card => {
        const categorias = card.dataset.categoria.split(" ");
        if (filtro === "todos" || categorias.includes(filtro)) {
          card.classList.remove("oculto");
          visiveis++;
        } else {
          card.classList.add("oculto");
        }
      });

      atualizarContador(visiveis, cardsProjetos.length);
    });
  });

  // --- VALIDAÇÃO DO FORMULÁRIO ---
  const form = document.getElementById("form-contato");
  const inputNome = document.getElementById("nome");
  const inputEmail = document.getElementById("email");
  const selectMotivo = document.getElementById("motivo");
  const grupoAssuntoAdicional = document.getElementById("grupo-assunto-adicional");
  const inputAssunto = document.getElementById("assunto-adicional");
  const textareaMensagem = document.getElementById("mensagem");
  const contadorCaracteres = document.getElementById("contador-caracteres");
  const statusEnvio = document.getElementById("status-envio");
  const botaoEnviar = document.getElementById("botao-enviar");

  let emProcessamento = false;

  // Lógica condicional do motivo "Outro"
  selectMotivo.addEventListener("change", () => {
    if (selectMotivo.value === "outro") {
      grupoAssuntoAdicional.classList.remove("oculto");
      inputAssunto.setAttribute("required", "true");
    } else {
      grupoAssuntoAdicional.classList.add("oculto");
      inputAssunto.removeAttribute("required");
      inputAssunto.value = "";
      limparErro(inputAssunto, document.getElementById("erro-assunto"));
    }
  });

  // Contador de caracteres da mensagem
  textareaMensagem.addEventListener("input", () => {
    const tamanho = textareaMensagem.value.trim().length;
    contadorCaracteres.textContent = `${tamanho} / 1000`;
  });

  function mostrarErro(input, spanErro, mensagem) {
    input.setAttribute("aria-invalid", "true");
    spanErro.textContent = mensagem;
  }

  function limparErro(input, spanErro) {
    input.removeAttribute("aria-invalid");
    spanErro.textContent = "";
  }

  // Validação individual por campo
  function validarCampo(input) {
    const valor = input.value.trim();
    const id = input.id;
    const spanErro = document.getElementById(`erro-${id}`);

    if (!spanErro) return true;

    if (input.hasAttribute("required") && !valor) {
      mostrarErro(input, spanErro, "Este campo é obrigatório.");
      return false;
    }

    if (id === "nome") {
      // De 3 a 80 caracteres, aceita acentos, espaços, hífens e apóstrofos
      const regexNome = /^[a-zA-ZÀ-ÿ\s'-]{3,80}$/;
      if (valor.length < 3 || valor.length > 80) {
        mostrarErro(input, spanErro, "O nome deve ter entre 3 e 80 caracteres.");
        return false;
      }
      if (!regexNome.test(valor)) {
        mostrarErro(input, spanErro, "Formato de nome inválido.");
        return false;
      }
    }

    if (id === "email") {
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regexEmail.test(valor)) {
        mostrarErro(input, spanErro, "Informe um e-mail válido.");
        return false;
      }
    }

    if (id === "assunto-adicional" && !grupoAssuntoAdicional.classList.contains("oculto")) {
      if (valor.length < 5 || valor.length > 100) {
        mostrarErro(input, spanErro, "O assunto adicional deve ter entre 5 e 100 caracteres.");
        return false;
      }
    }

    if (id === "mensagem") {
      if (valor.length < 30 || valor.length > 1000) {
        mostrarErro(input, spanErro, "A mensagem deve ter entre 30 e 1000 caracteres.");
        return false;
      }
    }

    limparErro(input, spanErro);
    return true;
  }

  // Validar campos ao perder o foco (blur)
  [inputNome, inputEmail, inputAssunto, textareaMensagem].forEach(input => {
    input.addEventListener("blur", () => validarCampo(input));
  });

  selectMotivo.addEventListener("change", () => {
    const spanErro = document.getElementById("erro-motivo");
    if (!selectMotivo.value) {
      mostrarErro(selectMotivo, spanErro, "Selecione uma opção válida.");
    } else {
      limparErro(selectMotivo, spanErro);
    }
  });

  // Envio do formulário
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (emProcessamento) return;

    let formValido = true;
    let primeiroErro = null;

    const camposParaValidar = [inputNome, inputEmail, textareaMensagem];
    if (!selectMotivo.value) {
      mostrarErro(selectMotivo, document.getElementById("erro-motivo"), "Selecione uma opção válida.");
      formValido = false;
      if (!primeiroErro) primeiroErro = selectMotivo;
    } else {
      limparErro(selectMotivo, document.getElementById("erro-motivo"));
    }

    if (!grupoAssuntoAdicional.classList.contains("oculto")) {
      camposParaValidar.push(inputAssunto);
    }

    camposParaValidar.forEach(input => {
      if (!validarCampo(input)) {
        formValido = false;
        if (!primeiroErro) primeiroErro = input;
      }
    });

    if (!formValido) {
      statusEnvio.className = "status-envio erro";
      statusEnvio.textContent = "Existem erros no formulário. Corrija-os antes de enviar.";
      if (primeiroErro) primeiroErro.focus();
      return;
    }

    // Estado de processamento (simulação assíncrona controlada)
    emProcessamento = true;
    botaoEnviar.disabled = true;
    statusEnvio.className = "status-envio";
    statusEnvio.textContent = "Processando envio...";

    setTimeout(() => {
      // Simulação de sucesso controlada
      emProcessamento = false;
      botaoEnviar.disabled = false;
      statusEnvio.className = "status-envio sucesso";
      statusEnvio.textContent = "Mensagem enviada com sucesso! (Demonstração: nenhum e-mail real foi disparado).";
      
      // Limpa os campos após sucesso conforme critério
      form.reset();
      grupoAssuntoAdicional.classList.add("oculto");
      contadorCaracteres.textContent = "0 / 1000";
    }, 1500);
  });
});