import { useState } from "react";

import Perfil from "./componentes/Perfil/index";
import Formulario from "./componentes/Formulario";
import ReposList from "./componentes/ReposList";

function App() {
  const [formularioEstaVisivel, setFormularioEstaVisibel] = useState(true);
  const [nomeUsuario, setNomeUsuario] = useState('')

  return (
    <>
      <input onBlur={(e)=>{setNomeUsuario(e.target.value)}} type="text" />
      {nomeUsuario.length > 4 && (
        <>
          <Perfil nomeUsuario={nomeUsuario} />
          <ReposList nomeUsuario={nomeUsuario} />  
        </>
      )}
      {/* {formularioEstaVisivel && (
        <Formulario />
      )}
      <button onClick={()=> setFormularioEstaVisibel(!formularioEstaVisivel)} type="button">Toggle Form</button> */}
    </>
  )

}

export default App
