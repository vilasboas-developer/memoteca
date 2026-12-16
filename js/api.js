const URL_BASE = 'http://localhost:3000'

const api = {
  async buscarPensamentos() {
    try {
      const response = await axios.get(`${URL_BASE}/pensamentos`)
      return await response.data
    } catch (erro) {
      alert('Erro ao buscar pensamentos')
      throw erro
    }
  },

  async salvarPensamento(pensamento) {
    try {
      const response = await axios.post(`${URL_BASE}/pensamentos`, pensamento)
    } catch (erro) {
      alert('Erro ao salvar pensamento')
      throw erro
    }
  },

  async buscarPensamentoPorId(id) {
    try {
      const response = await axios.get(`${URL_BASE}/pensamentos/${id}`)
      return await response.data
    } catch (erro) {
      alert('Erro ao buscar pensamento por Id')
      throw erro
    }
  },

  async editarPensamento(pensamento) {
    try {
      await axios.put(`${URL_BASE}/pensamentos/${pensamento.id}`, pensamento)
    } catch (erro) {
      alert('Erro ao editar pensamento')
      throw erro
    }
  },

  async excluirPensamento(id) {
    try {
      await axios.delete(`${URL_BASE}/pensamentos/${id}`)
    } catch (erro) {
      alert('Erro ao excluir um pensamento')
      throw erro
    }
  }
}

export default api
