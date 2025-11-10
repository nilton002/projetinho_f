import './Projetinho.css'

function App() {


  return (
<div className='page'>
  <header className='site-header'>

    <div className='container'>
      <h1 className='site-title'> SITE WEB</h1>
      <nav className='main-nav' aria-label='navegação principal'>
        <ul>
          <li><a href="#ome">inicio</a></li>
          <li><a href="#artigo">artigo</a></li>
          <li><a href="#contato">contato</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main className='site-main container'>
<article className='content-article'>
<header className='article-header'>
<h2>titulo da pagina / artigo</h2>
</header>

<div className='hero'>
<p>
  paragrafo de introdução ao artigo. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum vestibulum. Cras venenatis euismod malesuada.
</p>
</div>

<section className='section'>
<h3> titulo da seçao</h3>

<article className='section-article'>
<h4>titulo do artigo</h4>
<p>resumo do artigo 2..</p>
</article>
</section>
</article>

<aside className='sidebar' aria-label='conteudo lateral'>
<div className='widget'>
<h4>bloco de conteudo</h4>
<p>pequena informacao /links / anuncios </p>
</div>

</aside>
  </main>

  <footer  className='site-footer'>
<div className='footer-links'>
<p>criado por Nilton Rocha 2025 'OR'</p>
</div>
  </footer>
</div>
  )
}

export default App
