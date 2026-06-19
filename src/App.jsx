import { useState } from 'react'
import './App.css'
import { Camera, Upload, ImageIcon, X } from 'lucide-react'

function App() {

  const [fotos, setFotos] = useState([]);

  const [fotoExpandida, setFotoExpandida] = useState(null);

  const handleUpload = (event) => {
    const arquivos = Array.from(event.target.files);

    const fotosURLs = arquivos.map(arquivo => URL.createObjectURL(arquivo));

    setFotos(prev => [...prev, ...fotosURLs]);
  }
  return (
    <div className="album-container">
      <header className='header'>
        <div className='header-content'>
          <div className='logo-area'>
            <Camera color="#5555f7" size={30}/>
            <h1>Meu Álbum</h1>
          </div>
          <div>
            <label htmlFor="upload-foto" className='btn-upload'>
              <Upload size={20}/> Adicionar Fotos
            </label>
            <input type="file" id="upload-foto" accept="image/*" multiple onChange={handleUpload} className='input-escondido'/>
          </div>
        </div>
      </header>

      <main className='main-content'>
        {fotos.length === 0 && (
          <div className='estado-vazio'>
            <ImageIcon size={64} color="#b3d7f4" style={{marginBottom: '10px'}}/>
            <h2>Seu álbum está vazio</h2>
            <p>Clique no botão acima para adicionar fotos</p>
          </div>
        )}
        <div className='grid-fotos'>
          {fotos.map((url, index) => (
            <div 
            onClick={() => setFotoExpandida(url)}
            key={index} 
            className='cartao-foto'>
              <img src={url} />
            </div>
          ))}
        </div>
      </main>
      {fotoExpandida && (
        <div className='modal-overlay' onClick={()=> setFotoExpandida(null)}>
          <button className='btn-fechar' onClick={()=> setFotoExpandida(null)}>
            <X size={20}/>
          </button>
          <img src={fotoExpandida} className='foto-expandida'/>
        </div>
      )}
    </div>
  )
}

export default App
