import api from './api.js'

const ui = {
  async renderizerPensamentos() {
    try {
      const pensamentos = await api.buscarPensamentos()
      pensamentos.forEach(ui.adicionarPensamentoNaLista)
    } catch (erro) {
      if (erro.message === 'Erro ao buscar pensamentos') {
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

    li.append(iconeAspas, pensamentoConteudo, pensamentoAutoria)
    listaPensamentos.append(li)
  },

  limparFormulario() {
    document.getElementById('pensamento-form').reset()
  }
}

export default ui
