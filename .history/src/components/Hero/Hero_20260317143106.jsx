const Hero = () => {
  return (
    <section className="home-container" id="sobre">
      <img src={bgLpts} alt="Background" className="img-bg" />
      <div className="home-content">
        <Header />
        <Motion.div
          className="home-text-h1"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Motion.h1 variants={itemVariants}>
            A solda é mais <br /> do que técnica.
          </Motion.h1>

          <Motion.div className="home-text-p" variants={itemVariants}>
            <p>É o ponto de encontro entre ciência e criação, onde ideias <br /> ganham corpo e soluções se tornam realidade.</p>
          </Motion.div>

          <Motion.div className="home-text-button" variants={itemVariants}>
            <a href="https://lpts.ufc.br/pt/" target="_blank" rel="noreferrer" className="botao-base botao-header">
              <span className="icone"><HiOutlineArrowNarrowRight /></span>
              <span className="texto">Portal da UFC</span>
            </a>
            <Motion.div className="home-social-media">
              <a href="https://www.facebook.com/p/Laborat%C3%B3rio-de-Pesquisa-e-Tecnologia-em-Soldagem-LPTS-100064771843192/?locale=pt_BR" target="_blank" rel="noreferrer"><FaFacebookF /></a>
              <a href="https://www.instagram.com/lpts_ufc/" target="_blank" rel="noreferrer"><FaInstagram /></a>
              <a href="https://www.linkedin.com/company/laborat%C3%B3rio-de-pesquisa-e-tecnologia-em-soldagem/posts/?feedView=all" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
            </Motion.div>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  );
};

export default Hero;