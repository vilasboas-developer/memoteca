const api = {
  async buscarPensamentos() {
    try {
      const response = await fetch('http://localhost:3000/pensamentos')
      return await response.json()
    } catch (erro) {
      alert('Erro ao buscar pensamentos')
      throw erro
    }
  },

  async salvarPensamento(pensamento) {
    try {
      const response = await fetch('http://localhost:3000/pensamentos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(pensamento)
      })
    } catch (erro) {
      alert('Erro ao salvar pensamento')
      throw erro
    }
  },

  async buscarPensamentoPorId(id) {
    try {
      const response = await fetch(`http://localhost:3000/pensamentos/${id}`)
      return await response.json()
    } catch (erro) {
      alert('Erro ao buscar pensamento por Id')
      throw erro
    }
  },

  async editarPensamento(pensamento) {
    try {
      await fetch(`http://localhost:3000/pensamentos/${pensamento.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(pensamento)
      })
    } catch (erro) {
      alert('Erro ao editar pensamento')
      throw erro
    }
  },

  async excluirPensamento(id) {
    try {
      await fetch(`http://localhost:3000/pensamentos/${id}`, {
        method: 'DELETE'
      })
    } catch (erro) {
      alert('Erro ao excluir um pensamento')
      throw erro
    }
  }
}

export default api
