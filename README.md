# portal-vm

Portal de acesso centralizado às aplicações Videomart / TV Tupi hospedadas em `vps2.tvtupi.com.br`.

Login único (admin) protege a listagem de links — inclui painéis administrativos
sensíveis (phpMyAdmin, admins internos), por isso não fica público.

## Serviços listados

Ver [src/services.js](src/services.js) — mantenha esse arquivo em sincronia com o
que roda de fato no servidor (`docker ps` + `VIRTUAL_HOST` de cada container).

Levantado em 2026-08-19 a partir de `docker ps` e `docker inspect` em `vps2.tvtupi.com.br`:

- **TV Tupi**: site, admin e API (tvtupi-prod-*)
- **Streaming**: RTMP/HLS player, SCTE-35 monitor, TVPlay Web, MinIO console
- **Gestão Videomart**: VM2026, phpMyAdmin do VM2026, EasyMoney (financeiro)
- **Institucional**: avideomart.com.br (WordPress, hospedado na Hostinger — fora deste VPS)

VM2025 foi descontinuado e não está listado.

## Rodando localmente

```bash
cp .env.example .env
# gere SESSION_SECRET:
openssl rand -hex 32
# gere o hash da senha do admin:
node scripts/hash-password.js "sua-senha"
# preencha SESSION_SECRET, ADMIN_USER e ADMIN_PASSWORD_HASH no .env

npm install
npm run dev
```

Acesse http://localhost:3000

## Deploy em produção

O compose segue o mesmo padrão dos demais serviços do servidor: usa o
`nginx-proxy` + `acme-companion` já rodando (ver stack do `tvplay-web`) para
TLS automático via `VIRTUAL_HOST`/`LETSENCRYPT_HOST`, conectando-se à rede
externa `tvplay-web_default`.

```bash
cp .env.example .env
# preencha SESSION_SECRET, ADMIN_USER, ADMIN_PASSWORD_HASH
docker compose up -d --build
```

Domínio padrão: `portal.tvtupi.com.br` (aponte o DNS para o mesmo IP dos
demais subdomínios *.tvtupi.com.br antes do primeiro deploy).
