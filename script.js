document.addEventListener("DOMContentLoaded", () => {
    const botoes = document.querySelectorAll("button[data-id]");
    const resultado = document.getElementById("resultado");
  
    botoes.forEach(botao => {
      botao.addEventListener("click", async () => {
        const id = parseInt(botao.dataset.id);
  
        try {
          const response = await fetch("filmes.json");
          const filmes = await response.json();
          const filme = filmes.find(f => f.id === id);
  
          if (filme) {
            resultado.innerHTML = `
              <h2>${filme.titulo}</h2>
              <p><b>Ano:</b> ${filme.ano}</p>
              <p><b>Gênero:</b> ${filme.genero}</p>
              <p><b>Diretor:</b> ${filme.diretor}</p>
            `;
          } else {
            resultado.innerHTML = "<p>Filme não encontrado.</p>";
          }
        } catch (error) {
          resultado.innerHTML = "<p style='color:red'>Erro ao carregar os dados.</p>";
          console.error("Erro:", error);
        }
      });
    });
  });
  