import { GoogleGenAI, Type } from "@google/genai";

// Direct REST call fallback to bypass SDK OAuth/Metadata server credential resolution conflicts in container environments
async function urlDirectGenerate({
  apiKey,
  model,
  prompt,
  systemInstruction,
}: {
  apiKey: string;
  model: string;
  prompt: string;
  systemInstruction: string;
}): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      systemInstruction: {
        parts: [{ text: systemInstruction }],
      },
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            question: {
              type: "STRING",
              description: "A única e poderosa pergunta provocante em português, de tom editorial refinado.",
            },
            selectedFragmentIds: {
              type: "ARRAY",
              items: { type: "STRING" },
              description: "Os IDs dos 2 ou 3 itens selecionados do acervo do usuário.",
            },
            explanation: {
              type: "STRING",
              description: "Uma brevíssima contextualização lírica/conceitual explicando o ponto de contato gerado por essa conexão.",
            },
          },
          required: ["question", "selectedFragmentIds", "explanation"],
        },
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Direct REST API Error (Status ${response.status}): ${errorText}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error("Formato de resposta inesperado do endpoint REST.");
  }
  return text;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { briefing, acervo } = req.body;

  if (!briefing || !acervo || !Array.isArray(acervo) || acervo.length === 0) {
    return res.status(400).json({
      error: "Parâmetros inválidos. É necessário enviar o briefing e os itens do acervo.",
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  try {
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined in the environment secrets.");
    }

    const prompt = `Você é o software criativo ISCA, uma ferramenta editorial conceitual que ajuda criativos (designers, redatores, diretores de arte) a desbloquear ideias cruzando um briefing com seu repertório pessoal (o "acervo").

Briefing do Cliente:
"${briefing}"

Acervo do Usuário:
${acervo.map((item: any) => `- ID: "${item.id}" | Título: "${item.title}" | Nota: "${item.note}"`).join("\n")}

Suas tarefas:
1. Analise o briefing e as notas do acervo.
2. Selecione entre 2 e 3 itens do acervo que tenham a conexão ou tensão criativa mais instigante, interessante, poética ou contrastante em relação ao briefing.
3. Formule exatamente UMA Pergunta Provocadora em destaque (em formato de questionamento poético, direto, refinado e com tom de design editorial).
   REGRAS DE OURO CRÍTICAS:
   - NUNCA dê sugestões de ideias prontas, rascunhos de logos, slogans do tipo "você poderia fazer X" ou resoluções práticas.
   - A pergunta deve APENAS provocar, colocando em xeque o designer, forçando-o a buscar uma ponte não óbvia.
   - Use palavras fortes, analógicas, orgânicas, sensoriais e conceituais.
   - A linguagem deve ser português do Brasil natural e contemporâneo.
4. Escreva uma breve explicação poético-refinada explicando a fresta criativa que essa colisão de mundos abre.

Exemplo de tom de pergunta provocadora:
"Como o silêncio da argila pode moldar o brilho do ouro?"
"Se a terra rachada do sertão pudesse sussurrar a geometria do metal, que ritmos ela ditaria para o desenho das joias?"

Retorne os dados estritamente de acordo com o esquema JSON solicitado.`;

    const systemInstruction = "Você é o motor criativo ISCA, focado no pensamento lento, na intuição e na síntese editorial refinada. Você nunca resolve problemas práticos; você apenas instiga com perguntas brilhantes e misteriosas baseadas no repertório.";
    let text = "";

    try {
      console.log("Tentando gerar ISCA usando a SDK oficial...");
      const aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
      const response = await aiClient.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              question: {
                type: Type.STRING,
                description: "A única e poderosa pergunta provocante em português, de tom editorial refinado.",
              },
              selectedFragmentIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Os IDs dos 2 ou 3 itens selecionados do acervo do usuário.",
              },
              explanation: {
                type: Type.STRING,
                description: "Uma brevíssima contextualização lírica/conceitual explicando o ponto de contato gerado por essa conexão.",
              },
            },
            required: ["question", "selectedFragmentIds", "explanation"],
          },
        },
      });
      text = response.text || "";
    } catch (sdkError: any) {
      console.warn("Falha na SDK oficial do Gemini. Iniciando chamada REST direta de alta confiabilidade...", sdkError.message || sdkError);
      text = await urlDirectGenerate({
        apiKey,
        model: "gemini-3.5-flash",
        prompt,
        systemInstruction,
      });
    }

    if (!text) {
      throw new Error("Resposta vazia da API do Gemini.");
    }

    const result = JSON.parse(text.trim());
    return res.status(200).json({
      ...result,
      isFallback: false,
    });
  } catch (error: any) {
    console.error("Erro no processamento da ISCA - acionando fallback local criativo:", error);

    const sortedAcervo = [...acervo].sort(() => 0.5 - Math.random());
    const selected = sortedAcervo.slice(0, Math.min(3, acervo.length));
    const selectedIds = selected.map((s) => s.id);

    const f1 = selected[0] ? selected[0].title : "o analógico";
    const f2 = selected[1] ? selected[1].title : "o tempo estendido";

    const localQuestions = [
      `Como a crueza tátil de "${f1}" pode tensionar o apelo tecnológico ou urbano proposto em "${briefing.slice(0, 55)}..."?`,
      `Se a paciência invisível de "${f2 || f1}" pudesse moldar a embalagem ou conceito de "${briefing.slice(0, 50)}", que nova textura surgiria?`,
      `De que forma a colisão entre a atmosfera de "${f1}" e o dilema prático "${briefing.slice(0, 60)}" abre frestas para um design mais humano?`,
      `Como a herança ancestral de "${f1}" redesenha as fronteiras estéticas quando confrontada com "${briefing.slice(0, 50)}"?`
    ];

    const chosenQuestion = localQuestions[Math.floor(Math.random() * localQuestions.length)];
    const errMessage = error.message || String(error);
    const keyExpiredMsg = errMessage.includes("API key expired") || errMessage.includes("INVALID_ARGUMENT") || errMessage.includes("PERMISSION_DENIED");
    
    return res.status(200).json({
      question: chosenQuestion,
      selectedFragmentIds: selectedIds,
      explanation: `Emissão offline em resposta à inatividade da API do Gemini (${keyExpiredMsg ? "Chave expirou ou sem acesso" : "Conexão interrompida"}). Unimos "${f1}" e "${f2 || f1}" como tencionadores.`,
      isFallback: true,
      apiErrorReason: keyExpiredMsg ? "CHAVE_EXPIRADA_OU_FALTA_PERMISSAO" : "ERRO_INTERNO_CONEXAO",
    });
  }
}
