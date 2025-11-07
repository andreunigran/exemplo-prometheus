# Exemplo Prometheus

Demonstração de instrumentação de uma aplicação, coleta de métricas com Prometheus e visualização no Grafana usando Docker Compose.

## Visão Geral
A aplicação expõe métricas. O Prometheus coleta essas métricas e o Grafana permite visualizar e criar dashboards.

## Tecnologias
- Node.js (aplicação exemplo)
- Prometheus
- Grafana
- Docker e Docker Compose

## Executar
git clone https://github.com/andreunigran/exemplo-prometheus.git
cd exemplo-prometheus
docker-compose up --build
Aplicação: http://localhost:3000
Prometheus: http://localhost:9090
Grafana: http://localhost:3001
Login padrão Grafana:
Usuário: admin
Senha: admin

No Grafana:

Acesse Configuration > Data Sources.

Adicione Prometheus.

URL: http://prometheus:9090

Teste e salve.

Crie dashboards ou importe modelos.

Estrutura
├── app/                 # aplicação exemplo
├── docker-compose.yml   # orquestração (app + prometheus + grafana)
├── prometheus.yml       # configuração do Prometheus
└── README.md
Consultas Iniciais no Prometheus
up

http_requests_total

process_cpu_seconds_total

process_resident_memory_bytes

Painéis no Grafana
Criar um dashboard e adicionar gráficos usando:

rate(http_requests_total[1m])

process_resident_memory_bytes

process_cpu_seconds_total

Customizações
Instrumentar métricas personalizadas na aplicação.

Ajustar scrape_interval no prometheus.yml.

Importar dashboards prontos: https://grafana.com/grafana/dashboards/

Referências
Prometheus: https://prometheus.io/docs/

Grafana: https://grafana.com/docs/

Licença
MIT (caso adicionada).

Demonstração de instrumentação de uma aplicação, coleta de métricas com Prometheus e visualização no Grafana usando Docker Compose.

## Visão Geral
A aplicação expõe métricas. O Prometheus coleta essas métricas e o Grafana permite visualizar e criar dashboards.

## Tecnologias
- Node.js (aplicação exemplo)
- Prometheus
- Grafana
- Docker e Docker Compose

## Executar
git clone https://github.com/andreunigran/exemplo-prometheus.git
cd exemplo-prometheus
docker-compose up --build
Aplicação: http://localhost:3000
Prometheus: http://localhost:9090
Grafana: http://localhost:3001
Login padrão Grafana:
Usuário: admin
Senha: admin

No Grafana:

Acesse Configuration > Data Sources.

Adicione Prometheus.

URL: http://prometheus:9090

Teste e salve.

Crie dashboards ou importe modelos.
