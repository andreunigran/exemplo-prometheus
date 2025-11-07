const express = require("express");
const client = require("prom-client");

const app = express();
const register = new client.Registry();

// Métricas
const contadorRequisicoes = new client.Counter({
  name: "app_requisicoes_total",
  help: "Contagem total de requisições recebidas"
});
register.registerMetric(contadorRequisicoes);

const tempoResposta = new client.Histogram({
  name: "app_tempo_resposta_segundos",
  help: "Tempo de resposta da requisição",
  buckets: [0.1, 0.3, 0.5, 1, 2]
});
register.registerMetric(tempoResposta);

client.collectDefaultMetrics({ register });

app.get("/", async (req, res) => {
  contadorRequisicoes.inc();
  const fim = tempoResposta.startTimer();

  // Simula processamento
  await new Promise(resolve => setTimeout(resolve, Math.random() * 500));

  fim();
  res.json({ status: "ok", mensagem: "Aplicação Node monitorada" });
});

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

app.listen(8080, () => {
  console.log("Aplicação escutando na porta 8080");
});
