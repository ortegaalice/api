// Importa o prompt para ler dados do usuário no terminal
const prompt = require("prompt-sync")();

// Função principal para consultar livros
function consultarLivro() {
  // Pede ao usuário o nome do livro
  let livro = prompt("Digite o nome do livro: ");

  // Remove espaços extras
  livro = livro.trim();

  // Monta a URL da API do Google Books
  const url = `https://www.googleapis.com/books/v1/volumes?q=${livro}`;

  // Faz a requisição para a API
  fetch(url)
    .then((resposta) => resposta.json()) // Converte a resposta para JSON
    .then((dados) => {
      // Verifica se encontrou algum livro
      if (!dados.items) {
        console.log("Livro não encontrado.");
        return;
      }

      // Pega o primeiro livro da lista
      const livroEncontrado = dados.items[0].volumeInfo;

      // Exibe os dados do livro
      console.log("Dados do Livro:");
      console.log("Título: ", livroEncontrado.title);
      console.log("Autor(es): ", livroEncontrado.authors);
      console.log("Editora: ", livroEncontrado.publisher);
      console.log("Data de publicação: ", livroEncontrado.publishedDate);
      console.log("Descrição: ", livroEncontrado.description);
    })
    .catch((error) => {
      // Caso dê erro na requisição
      console.log("Erro ao acessar a API:");
      console.log(error.message);
    });
}

// Chama a função
consultarLivro();
