// Inventário de aplicações — mantenha em sincronia com o que roda em vps2.tvtupi.com.br
// (docker ps + VIRTUAL_HOST de cada container). Ver README.md para o histórico do levantamento.

module.exports = [
  {
    categoria: "TV Tupi",
    items: [
      { nome: "Site TV Tupi", url: "https://tvtupi.com.br", desc: "Site público" },
      { nome: "TV Tupi Admin", url: "https://admin.tvtupi.com.br", desc: "Painel administrativo" },
      { nome: "TV Tupi API", url: "https://api.tvtupi.com.br", desc: "Backend / API" },
    ],
  },
  {
    categoria: "Streaming",
    items: [
      { nome: "RTMP/HLS Player", url: "https://rtmp.tvtupi.com.br", desc: "Player HLS ao vivo" },
      { nome: "SCTE-35 Monitor", url: "https://streaming.tvtupi.com.br/admin", desc: "Painel admin + cues SCTE-35 (Basic Auth)" },
      { nome: "TVPlay Web", url: "https://vps2.tvtupi.com.br", desc: "Streaming / VOD" },
      { nome: "MinIO Console", url: "http://vps2.tvtupi.com.br:9001", desc: "Storage (buckets do TVPlay) — sem HTTPS" },
    ],
  },
  {
    categoria: "Gestão Videomart",
    items: [
      { nome: "VM2026", url: "https://vm2026.avideomart.com.br", desc: "Sistema de gestão Videomart" },
      { nome: "phpMyAdmin (VM2026)", url: "https://phpmyadmin-vm2026.avideomart.com.br", desc: "Administração do banco MySQL" },
      { nome: "EasyMoney", url: "https://contas.tvtupi.com.br", desc: "Sistema financeiro" },
    ],
  },
  {
    categoria: "Institucional",
    items: [
      { nome: "Videomart", url: "https://www.avideomart.com.br", desc: "Site institucional (WordPress, Hostinger)" },
      { nome: "Videomart wp-admin", url: "https://www.avideomart.com.br/wp-admin", desc: "Administração WordPress" },
    ],
  },
];
