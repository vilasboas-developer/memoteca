const api = {
  async buscarPensamentos() {
    try {
      const response = await fetch('http://localhost:3000/pensamentos')
      if (!response.ok) throw new Error()
      return await response.json()
    } catch {
      throw new Error('Erro ao buscar pensamentos')
    }
  },

  async salvarPensamentos(pensamento) {
    try {
      const response = await fetch('http://localhost:3000/pensamentos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(pensamento)
      })

      if (!response.ok) throw new Error()
    } catch {
      throw new Error('Erro ao salvar pensamentos')
    }
  }
}

export default api
