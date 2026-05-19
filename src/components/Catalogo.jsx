function Catalogo() {
  const categorias = [
    {
      titulo: '🌵 Suculentas',
      descricao: 'Ideais para quem busca praticidade e pouca rega.'
    },
    {
      titulo: '🌿 Folhagens',
      descricao: 'Plantas exuberantes para purificar o seu ar.'
    },
    {
      titulo: '🛠️ Ferramentas',
      descricao: 'Tudo o que você precisa para cuidar do seu jardim.'
    }
  ]

  return (
    <section id="catalogo">
      <h2>Nossas Categorias</h2>
      <div className="catalogo-grid">
        {categorias.map((cat, index) => (
          <div key={index} className="categoria-card">
            <h3>{cat.titulo}</h3>
            <p>{cat.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Catalogo
