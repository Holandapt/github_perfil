import { useState } from "react";

import Perfil from "./componentes/Perfil/index";
import ReposList from "./componentes/ReposList";

function App() {
  const [nomeUsuario, setNomeUsuario] = useState('')

  return (
    <>
      <div className="container">
        <div className="input">
          <h1 className="inputTittle">GitHub Profile</h1>
          <input className="inputUser" placeholder="Digite o usuario" onBlur={(e)=>{setNomeUsuario(e.target.value)}} type="text" />
        </div>
        {nomeUsuario.length > 4 && (
          <>
            <Perfil nomeUsuario={nomeUsuario} />
            <ReposList nomeUsuario={nomeUsuario} />  
          </>
        )}
      </div>
    </>
  )

}

export default App
