import React, { useRef, useState } from 'react';
import './CameraApp.css'; // Importando nosso arquivo CSS aqui!

const CameraApp = () => {
  const videoRef = useRef(null);
  const [erro, setErro] = useState('');

  const iniciarCamera = async () => {
    setErro(''); 
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Erro ao acessar a câmera:", err);
      if (err.name === 'NotAllowedError') {
        setErro('Permissão negada. Você precisa liberar o acesso à câmera.');
      } else {
        setErro('Ocorreu um erro ao tentar acessar a câmera.');
      }
    }
  };

  const pararCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  return (
    <div className="camera-container">
      <h2 className="camera-title">Acesso à Câmera</h2>
      
      <div className="button-group">
        <button className="btn btn-start" onClick={iniciarCamera}>Ligar Câmera</button>
        <button className="btn btn-stop" onClick={pararCamera}>Desligar Câmera</button>
      </div>

      {erro && <div className="error-message">{erro}</div>}

      <video 
        ref={videoRef} 
        autoPlay 
        playsInline 
        className="video-feed"
      />
    </div>
  );
};

export default CameraApp;