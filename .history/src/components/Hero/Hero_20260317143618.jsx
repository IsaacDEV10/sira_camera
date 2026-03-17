import './Hero.css';
import React, { useRef, useState } from 'react';

const Hero = () => {
  const videoRef = useRef(null);
  
  // Estado para guardar mensagens de erro (ex: usuário negou a permissão)
  const [erro, setErro] = useState('');

  const iniciarCamera = async () => {
    // Limpa erros anteriores
    setErro(''); 

    try {
      // É AQUI QUE A PERMISSÃO É SOLICITADA
      // Pedimos apenas vídeo. Se quisesse áudio, seria { video: true, audio: true }
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      
      // Se deu certo, pegamos o fluxo de vídeo (stream) e jogamos na tag <video>
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      // Se o usuário clicar em "Bloquear" ou não tiver câmera, cai aqui
      console.error("Erro ao acessar a câmera:", err);
      
      if (err.name === 'NotAllowedError') {
        setErro('Permissão negada. Você precisa liberar o acesso à câmera no seu navegador.');
      } else if (err.name === 'NotFoundError') {
        setErro('Nenhuma câmera foi encontrada no seu dispositivo.');
      } else {
        setErro('Ocorreu um erro ao tentar acessar a câmera.');
      }
    }
  };

  const pararCamera = () => {
    // Para desligar a câmera, precisamos parar todas as "tracks" do stream
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
      <h2>Acesso à Câmera</h2>
      
      <div>
        <button onClick={iniciarCamera} style={{ marginRight: '10px' }}>Ligar Câmera</button>
        <button onClick={pararCamera}>Desligar Câmera</button>
      </div>

      {/* Exibe o erro caso exista */}
      {erro && <p style={{ color: 'red', fontWeight: 'bold' }}>{erro}</p>}

      {/* Tag de vídeo onde a imagem vai aparecer */}
      <video 
        ref={videoRef} 
        autoPlay 
        playsInline 
        style={{ width: '100%', maxWidth: '500px', backgroundColor: '#000', borderRadius: '8px' }} 
      />
    </div>
  );
};

export default Hero;