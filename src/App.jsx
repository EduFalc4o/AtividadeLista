import { useState } from 'react'
import './App.css'

function App() {
  // Estados para os inputs
  const [descricao, setDescricao] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [valorUnitario, setValorUnitario] = useState('')
  
  // Estado para a lista de orçamento
  const [listaOrcamento, setListaOrcamento] = useState([])

  // Função para adicionar item
  const adicionarItem = () => {
    // Validar se todos os campos estão preenchidos
    if (!descricao || !quantidade || !valorUnitario) {
      alert('Por favor, preencha todos os campos!')
      return
    }

    // Converter para números
    const qtd = parseFloat(quantidade)
    const valorUnit = parseFloat(valorUnitario)
    
    // Validar se são números válidos
    if (isNaN(qtd) || isNaN(valorUnit) || qtd <= 0 || valorUnit <= 0) {
      alert('Quantidade e valor devem ser números positivos!')
      return
    }

    // Calcular valor total
    const valorTotal = qtd * valorUnit

    // Criar novo item
    const novoItem = {
      id: Date.now(), 
      descricao,
      quantidade: qtd,
      valorUnitario: valorUnit,
      valorTotal
    }

    // Adicionar à lista
    setListaOrcamento([...listaOrcamento, novoItem])

    // Limpar os campos
    setDescricao('')
    setQuantidade('')
    setValorUnitario('')
  }

  // Função para remover item
  const removerItem = (id) => {
    setListaOrcamento(listaOrcamento.filter(item => item.id !== id))
  }

  // Calcular total geral
  const totalGeral = listaOrcamento.reduce((acc, item) => acc + item.valorTotal, 0)

  return (
    <div className="container">
      <h1>Lista de Orçamento</h1>
      
      {/* Formulário para adicionar itens */}
      <div className="form-container">
        <h2>Adicionar Item</h2>
        
        <div className="inputs-row">
          <div className="input-group">
            <label htmlFor="descricao">Descrição:</label>
            <input
              type="text"
              id="descricao"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Digite a descrição do item"
            />
          </div>

          <div className="input-group">
            <label htmlFor="quantidade">Quantidade:</label>
            <input
              type="number"
              id="quantidade"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              placeholder="Digite a quantidade"
              min="0"
              step="0.01"
            />
          </div>

          <div className="input-group">
            <label htmlFor="valorUnitario">Valor Unitário (R$):</label>
            <input
              type="number"
              id="valorUnitario"
              value={valorUnitario}
              onChange={(e) => setValorUnitario(e.target.value)}
              placeholder="Digite o valor unitário"
              min="0"
              step="0.01"
            />
          </div>
        </div>

        <button onClick={adicionarItem} className="btn-adicionar">
          Adicionar Item
        </button>
      </div>

      {/* Lista de itens */}
      <div className="lista-container">
        <h2>Itens do Orçamento</h2>
        
        {listaOrcamento.length === 0 ? (
          <p className="lista-vazia">Nenhum item adicionado ainda.</p>
        ) : (
          <>
            <table className="tabela-orcamento">
              <thead>
                <tr>
                  <th>Descrição</th>
                  <th>Quantidade</th>
                  <th>Valor Unitário</th>
                  <th>Valor Total</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {listaOrcamento.map((item) => (
                  <tr key={item.id}>
                    <td>{item.descricao}</td>
                    <td>{item.quantidade.toFixed(2)}</td>
                    <td>R$ {item.valorUnitario.toFixed(2)}</td>
                    <td>R$ {item.valorTotal.toFixed(2)}</td>
                    <td>
                      <button 
                        onClick={() => removerItem(item.id)}
                        className="btn-remover"
                      >
                        Remover
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Total Geral */}
            <div className="total-geral">
              <h3>Total Geral do Orçamento: R$ {totalGeral.toFixed(2)}</h3>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default App