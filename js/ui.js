import api from './api.js'

const ui = {
  async preencherFormulario(pensamentoId) {
    const pensamento = await api.buscarPensamentoPorId(pensamentoId)
    document.getElementById('pensamento-id').value = pensamento.id
    document.getElementById('pensamento-conteudo').value = pensamento.conteudo
    document.getElementById('pensamento-autoria').value = pensamento.autoria
  },

  limparFormulario() {
    document.getElementById('pensamento-form').reset()
  },

  async renderizerPensamentos() {
    const listaPensamentos = document.querySelector('#lista-pensamentos')
    const mensagemVazia = document.getElementById('mensagem-vazia')
    listaPensamentos.innerHTML = ''

    try {
      const pensamentos = await api.buscarPensamentos()
      if (pensamentos.length === 0) {
        mensagemVazia.style.display = 'block'
      } else {
        mensagemVazia.style.display = 'none'
        pensamentos.forEach(ui.adicionarPensamentoNaLista)
      }
    } catch (erro) {
      if (erro.message) {
        alert(erro.message)
      } else {
        alert('Erro ao renderizar pensamentos')
      }
    }
  },

  async adicionarPensamentoNaLista({ id, conteudo, autoria }) {
    const listaPensamentos = document.querySelector('#lista-pensamentos')

    const li = document.createElement('li')
    li.dataset.id = id
    li.classList.add('li-pensamento')

    const iconeAspas = document.createElement('img')
    iconeAspas.src = 'assets/imagens/aspas-azuis.png'
    iconeAspas.alt = 'Aspas azuis'
    iconeAspas.classList.add('icone-aspas')

    const pensamentoConteudo = document.createElement('div')
    pensamentoConteudo.classList.add('pensamento-conteudo')
    pensamentoConteudo.textContent = conteudo

    const pensamentoAutoria = document.createElement('div')
    pensamentoAutoria.classList.add('pensamento-autoria')
    pensamentoAutoria.textContent = autoria

    const botaoEditar = document.createElement('button')
    botaoEditar.classList.add('botao-editar')
    botaoEditar.onclick = () => ui.preencherFormulario(id)

    const iconeEditar = document.createElement('img')
    iconeEditar.src = 'assets/imagens/icone-editar.png'
    iconeEditar.alt = 'Editar'
    botaoEditar.append(iconeEditar)

    const botaoExcluir = document.createElement('button')
    botaoExcluir.classList.add('botao-excluir')
    botaoExcluir.onclick = async () => {
      try {
        await api.excluirPensamento(id)
        ui.renderizerPensamentos()
      } catch (erro) {
        alert('Erro ao excluir pensamento')
      }
    }

    const iconeExcluir = document.createElement('img')
    iconeExcluir.src = 'assets/imagens/icone-excluir.png'
    iconeExcluir.alt = 'Excluir'
    botaoExcluir.append(iconeExcluir)

    const icones = document.createElement('div')
    icones.classList.add('icones')
    icones.append(botaoEditar, botaoExcluir)

    li.append(iconeAspas, pensamentoConteudo, pensamentoAutoria, icones)
    listaPensamentos.append(li)
  }
}

export default ui
