import React from 'react'
import Botao from './Botao'

const Aluno = (props) => {
  return (
    <>
        <p>O nome do aluno é: {props.nome}</p>
        <p>A idade do aluno é: {props.idade}</p>
    </>
  )
}

export default Aluno