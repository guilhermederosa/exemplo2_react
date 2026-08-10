import React from 'react'

const Botao = () => {

    // arrow function clicar botao
    const handleclick=()=>{
        alert("Você clicou no botao componente")
    }

  return (
    <>
    {/* elemento botao chamando a função com evento */}
    <button onClick={handleclick}>Botão Componente</button>
    </>
  )
}

export default Botao