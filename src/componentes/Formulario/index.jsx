import { useState, useEffect } from "react";

const Formulario = () => {
    let [materiaA, setMateriaA] = useState(0);
    let [materiaB, setMateriaB] = useState(0);
    let [materiaC, setMateriaC] = useState(0);
    let [nome, setNome] = useState('');

    useEffect(() => {
        console.log("O componente iniciou")

        return () => {
            console.log("O componente finalizou")
        }
    })

    useEffect(() => {
        console.log("O estado nome Mudou")
    }, [nome])

    useEffect(() => {
        console.log("A materia A mudou para:" + materiaA)
    }, [materiaA])

    const alteraNome  = (evento) => {
        setNome(evento.target.value);
    } 

    const renderizaResultado = () => {
        const soma = materiaA + materiaB + materiaC;
        const media = soma / 3;

        if (media >= 7){
            return (
                <p>Ola {nome}, voce foi aprovado</p>
            )} else {
                return (
                    <p>Ola {nome}, voce nao foi aprovado</p>
                )
            }
    } 

    return (
        <form>
            <input type="number" placeholder="Nota materia A" onChange={evento => setMateriaA (parseInt(evento.target.value))} />
            <input type="number" placeholder="Nota materia B" onChange={evento => setMateriaB (parseInt(evento.target.value))} />
            <input type="number" placeholder="Nota materia C" onChange={evento => setMateriaC (parseInt(evento.target.value))}/>
            <input type="nome" placeholder="Digite seu nome"  onChange={alteraNome}/>
            {renderizaResultado()}
        </form>
    )
}

export default Formulario;