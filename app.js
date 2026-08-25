// Matriz de dados contendo o banco oficial e categorizado de 32 perguntas do Protocolo PCA
const bancoPerguntas = [
  { id: 1, categoria: "comunicacao", texto: "Fala sempre do que gosta, mesmo se mudam de assunto." },
  { id: 2, categoria: "comunicacao", texto: "Quase não gosta de falar de si, muda de assunto ou briga se perguntam." },
  { id: 3, categoria: "comunicacao", texto: "Fala pouco olhando no olho, prefere olhar pro lado ou pra baixo." },
  { id: 4, categoria: "comunicacao", texto: "Parece falar meio sem jeito, às vezes fala de forma diferente dos outros." },
  { id: 5, categoria: "comunicacao", texto: "Fica nervoso se mudam o jeito certo das coisas ou dos combinados." },
  { id: 6, categoria: "comunicacao", texto: "Não gosta de mentira nem de enrolação." },
  { id: 7, categoria: "comunicacao", texto: "Não é de puxar saco de ninguém." },
  { id: 8, categoria: "comunicacao", texto: "Gosta de fazer tudo certo, com ordem e respeito." },
  { id: 9, categoria: "comunicacao", texto: "Quando conversa, segue as regras, não gosta de brincadeira fora da regra." },
  { id: 10, categoria: "comunicacao", texto: "Às vezes finge que tá de acordo (faz cara de paisagem), mas faz do seu jeito." },
  { id: 11, categoria: "interacao", texto: "Prefere mais ficar no seu canto do que com os outros." },
  { id: 12, categoria: "interacao", texto: "Não gosta muito de ir pra festa, viagem ou lugares cheios." },
  { id: 13, categoria: "interacao", texto: "Fica desconfiado quando alguém tenta puxar assunto sem motivo." },
  { id: 14, categoria: "interacao", texto: "Gosta de ter só um poucos amigos, não faz amizade fácil." },
  { id: 15, categoria: "interacao", texto: "Na infância, se brigavam com ele, preferia chorar do que revidar." },
  { id: 16, categoria: "interacao", texto: "Acha que os outros não entendem muito bem o que sente ou fala." },
  { id: 17, categoria: "interacao", texto: "Se sente meio esquisito perto de gente nova ou de muita conversa." },
  { id: 18, categoria: "interacao", texto: "Se fica sozinho, não se sente triste — até prefere." },
  { id: 19, categoria: "interacao", texto: "Se sente meio esquisito perto de gente nova ou de muita conversa." },
  { id: 20, categoria: "interacao", texto: "Fica desconfiado ou até bravo se alguém muda de ideia no meio do caminho." },
  { id: 21, categoria: "imutabilidade", texto: "Acorda cedo demais só pra ter tempo de fazer tudo do seu jeito." },
  { id: 22, categoria: "imutabilidade", texto: "Fica muito nervoso quando atrasa ou sai da sua rotina." },
  { id: 23, categoria: "imutabilidade", texto: "Leva sempre a mesma bolsa, mochila ou pochete pra todo lugar." },
  { id: 24, categoria: "imutabilidade", texto: "Senta sempre no mesmo lugar na mesa ou no sofá." },
  { id: 25, categoria: "imutabilidade", texto: "Prefere ficar em casa a sair, viajar ou encontrar família." },
  { id: 26, categoria: "imutabilidade", texto: "Prefere trabalhar sozinho, fazendo do seu jeito." },
  { id: 27, categoria: "imutabilidade", texto: "Tem coisas que gosta tanto, que passa horas mexendo só naquilo." },
  { id: 28, categoria: "imutabilidade", texto: "Fica bravo se alguém mexe nas suas coisas ou muda de lugar." },
  { id: 29, categoria: "imutabilidade", texto: "Quando sai com alguém, fica bravo se a pessoa vai embora sozinha." },
  { id: 30, categoria: "imutabilidade", texto: "Não gosta que mudem seus planos de última hora." },
  { id: 31, categoria: "imutabilidade", texto: "Gosta que as coisas tenham sempre o mesmo jeito, ordem e horário." },
  { id: 32, categoria: "imutabilidade", texto: "Não gosta quando algo quebra, muda ou sai do lugar." }
];

const rotulosEscala = { 1: "Nunca", 2: "Raramente", 3: "Às vezes", 4: "Frequentemente", 5: "Sempre" };

const containerPerguntas = document.getElementById("lista-perguntas");
const formulario = document.getElementById("form-pca");
const telaRelatorio = document.getElementById("tela-relatorio");
const campoPontosTotal = document.getElementById("pontos-total");
const campoClassificacaoDescricao = document.getElementById("classificacao-descricao");
const containerGrafico = document.getElementById("grafico-categorias-pca");

function embaralharMatriz(matriz) {
  for (let i = matriz.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [matriz[i], matriz[j]] = [matriz[j], matriz[i]];
  }
  return matriz;
}

function inicializarQuestionario() {
  containerPerguntas.innerHTML = "";
  const perguntasEmbaralhadas = embaralharMatriz([...bancoPerguntas]);
  
  perguntasEmbaralhadas.forEach((pergunta, indiceVisivel) => {
    const blocoItem = document.createElement("div");
    blocoItem.className = "item-pergunta";
    
    const textoPergunta = document.createElement("p");
    textoPergunta.textContent = `${indiceVisivel + 1}. ${pergunta.texto}`;
    blocoItem.appendChild(textoPergunta);
    
    const blocoOpcoes = document.createElement("div");
    blocoOpcoes.className = "opcoes-resposta";
    
    for (let i = 1; i <= 5; i++) {
      const labelOpcao = document.createElement("label");
      labelOpcao.className = "opcao-radio";
      
      const inputRadio = document.createElement("input");
      inputRadio.type = "radio";
      inputRadio.name = `pergunta-${pergunta.id}`;
      inputRadio.value = i;
      inputRadio.required = true;
      
      labelOpcao.appendChild(inputRadio);
      labelOpcao.appendChild(document.createTextNode(` ${i} - ${rotulosEscala[i]}`));
      blocoOpcoes.appendChild(labelOpcao);
    }
    blocoItem.appendChild(blocoOpcoes);
    containerPerguntas.appendChild(blocoItem);
  });
}
function obterDescricaoFuncionamento(totalPontos) {
  if (totalPontos >= 32 && totalPontos <= 64) {
    return "Sugere funcionamento neurotípico ou neurodivergente leve. Comunicação verbal plena. Alta flexibilidade simbólica. Baixa imutabilidade e solidão subjetiva discreta. Seu jeito é bem tranquilo, gosta de conversar e mudar as coisas, se adapta fácil.";
  } else if (totalPontos >= 65 && totalPontos <= 96) {
    return "Sugere funcionamento com traços de neurodivergência. Alguma busca por rotina e previsibilidade. Interação social situacionalmente difícil, mas sem rigidez estrutural. Tem um pouco de vontade que as coisas sejam do seu jeito, mas se adapta na maioria.";
  } else if (totalPontos >= 97 && totalPontos <= 128) {
    return "Sugere funcionamento misto estruturado na imutabilidade. Fortes indícios de configuração subjetiva autística. Imutabilidade central. Máscara social presente. Solidão subjetiva relevante. Comunicação operante, mas com suporte de roteiros ou hiperfocos. Gosta muito de rotina, de ordem, de fazer do seu jeito, e às vezes se sente diferente.";
  } else if (totalPontos >= 129 && totalPontos <= 160) {
    return "Sugere funcionamento autístico de suporte elevado. Forte solidão subjetiva. Alta imutabilidade. Organização psíquica interna altamente predominante sobre a externa. Comunicação dependente de roteiros internos. Seu jeito é bem fechado no que você gosta, precisa muito de rotina, ordem e silêncio.";
  }
  return "Pontuação fora dos limites clínicos computada.";
}

// Item 2.5: Função que calcula as somas por eixos e renderiza o gráfico de barras
function renderizarGraficoCategorias(valoresPreenchidos) {
  const totais = { comunicacao: 0, interacao: 0, imutabilidade: 0 };
  const pesos = { comunicacao: 10, interacao: 10, imutabilidade: 12 }; // Quantidade de perguntas por eixo

  bancoPerguntas.forEach(p => {
    totais[p.categoria || "imutabilidade"] += valoresPreenchidos[p.id];
  });

  const nomesExibicao = {
    comunicacao: "Comunicação e Linguagem",
    interacao: "Interação Social e Solidão Subjetiva",
    imutabilidade: "Imutabilidade, Rotinas e Interesses Específicos"
  };

  containerGrafico.innerHTML = "";

  Object.keys(totais).forEach(chave => {
    const pontosMaximosEixo = pesos[chave] * 5;
    const percentualBarra = (totais[chave] / pontosMaximosEixo) * 100;

    const blocoEixo = document.createElement("div");
    blocoEixo.className = "eixo-grafico";
    blocoEixo.innerHTML = `
      <div class="label-categoria">
        <span>${nomesExibicao[chave]}</span>
        <span>${totais[chave]} pts</span>
      </div>
      <div class="barra-fundo">
        <div class="barra-progresso" style="width: ${percentualBarra}%;"></div>
      </div>
    `;
    containerGrafico.appendChild(blocoEixo);
  });
}

formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();
  
  let somaTotal = 0;
  const mapaRespostas = {};
  let htmlResumoPerguntas = "";
  let textoWhatsApp = "*PROTOCOLO DE INDÍCIOS PARA PESSOAS NA CONDICÃO DO AUTISMO - PCA*\n\n";

  for (let i = 0; i < bancoPerguntas.length; i++) {
    const p = bancoPerguntas[i];
    const seletor = document.querySelector(`input[name="pergunta-${p.id}"]:checked`);
    
    if (seletor) {
      const valor = parseInt(seletor.value);
      somaTotal += valor;
      mapaRespostas[p.id] = valor;

      htmlResumoPerguntas += `
        <div style="margin-bottom: 10px; padding: 8px; border-bottom: 1px dashed #cbd5e0; font-size: 0.9rem;">
          <p><strong>Questão ${p.id}:</strong> ${p.texto}</p>
          <p style="color: var(--verde-destaque); margin-top: 2px; font-weight: 600;">➡️ Resposta: Nota ${valor} - ${rotulosEscala[valor]}</p>
        </div>
      `;
      textoWhatsApp += `Q${p.id}:${valor} | `;
    } else {
      alert("Por favor, responda a todas as perguntas.");
      return;
    }
  }

  campoPontosTotal.textContent = somaTotal;
  campoClassificacaoDescricao.textContent = obterDescricaoFuncionamento(somaTotal);

  renderizarGraficoCategorias(mapaRespostas);

  textoWhatsApp += `\n\n*PONTUAÇÃO TOTAL:* ${somaTotal} de 160 pontos.\nAmparo acadêmico: ://todaavidadagente.com`;
  const assuntoEmail = encodeURIComponent("Relatório: Protocolo de Indícios PCA");
  const corpoEmail = encodeURIComponent(`Olá,\n\nResultado do Protocolo PCA:\nPontuação Total: ${somaTotal} de 160 pontos.\nConsulte as respostas completas em ://todaavidadagente.com.`);

  let painelCompartilhamento = document.getElementById("bloco-prontuario-dinamico");
  if (!painelCompartilhamento) {
    painelCompartilhamento = document.createElement("div");
    painelCompartilhamento.id = "bloco-prontuario-dinamico";
    painelCompartilhamento.innerHTML = `
      <div class="panel-acoes no-print" style="background: #edf2f7; padding: 15px; border-radius: 8px; margin: 20px 0; display: flex; flex-direction: column; gap: 10px;">
        <h4 style="color: var(--verde-medio);">Ações e Compartilhamento:</h4>
        <button type="button" onclick="window.print()" style="background-color: #4a5568;">🖨️ Salvar Relatório em PDF / Imprimir</button>
        <div style="display: flex; gap: 10px;">
          <a id="link-whats" href="#" target="_blank" style="flex: 1; text-align: center; background: #25d366; color: white; padding: 12px; border-radius: 8px; font-weight: bold; text-decoration: none;">💬 WhatsApp</a>
          <a id="link-email" href="#" style="flex: 1; text-align: center; background: #ea4335; color: white; padding: 12px; border-radius: 8px; font-weight: bold; text-decoration: none;">✉️ Enviar E-mail</a>
        </div>
      </div>
      <h3 style="color: var(--verde-escuro); margin: 25px 0 10px 0; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px;">Detalhamento das Respostas</h3>
      <div id="corpo-sumario-questoes"></div>
      <h3 style="color: var(--verde-escuro); margin: 30px 0 10px 0; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px;">Referência Acadêmica de Amparo</h3>
      <div style="background: #fff; border-left: 4px solid var(--verde-escuro); padding: 15px; font-size: 0.9rem; line-height: 1.5; color: #4a5568; box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);">
        <p>CORRÊA NETO, Augusto Cesar. <strong>“Psicanálise Simples. A borda simbolizante e reflexos para uma compreensão do autismo”</strong>. Trabalho de Conclusão de Curso de Pós Graduação "lato sensu" em Psicanálise Clínica. Faculdade Facuminas. Araraquara SP, 2025.</p>
        <p style="margin-top: 10px;">➡️ <a href="https://://todaavidadagente.com/uploads/psicanalise-simples.pdf" target="_blank" style="color: var(--verde-destaque); font-weight: bold; text-decoration: underline;">Acessar o Trabalho Acadêmico Completo (PDF)</a></p>
      </div>
    `;
    telaRelatorio.insertBefore(painelCompartilhamento, document.getElementById("btn-reiniciar"));
  }

  document.getElementById("corpo-sumario-questoes").innerHTML = htmlResumoPerguntas;
  document.getElementById("link-whats").href = `https://whatsapp.com{encodeURIComponent(textoWhatsApp)}`;
  document.getElementById("link-email").href = `mailto:?subject=${assuntoEmail}&body=${corpoEmail}`;

  formulario.classList.add("hidden");
  telaRelatorio.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Inicialização imediata ao carregar o arquivo script
inicializarQuestionario();
