# Agenda da Luana

PWA em HTML, CSS e JavaScript puro, sem build.

## Publicar (GitHub Pages)

1. Crie um repositório no GitHub e envie todos os arquivos desta pasta, com o `index.html` na raiz.
2. Em **Settings > Pages**, escolha a branch `main` e a pasta `/ (root)`.
3. Abra o link que aparece ali, no celular da Luana.

No plano grátis, o repositório precisa ser público, e o site também fica acessível a quem tiver o link.

## Instalar no celular

- **iPhone:** abra no Safari, toque em Compartilhar e em "Adicionar à tela de início".
- **Android:** abra no Chrome, toque no menu e em "Instalar app" ou "Adicionar à tela inicial".

## Atualizar o cronograma

Mexa só no `cronograma.json` e envie de novo para o GitHub. A Luana não reinstala nada: ao abrir o app com internet, ele busca a versão nova e mostra o que mudou.

Cada dia é uma linha:

```json
"2027-03-01": {"presencial": true, "aulas": ["09:00-13:00 UC02726", "14:00-17:00 PRA"]},
```

- Data: ano-mês-dia. Horas: sempre com dois dígitos (`09:00`).
- `presencial`: `true` é presencial, `false` é em casa.
- Dia sem aula: `{"aulas": [], "nota": "Feriado."}`
- Acrescente os meses novos sem apagar os antigos.
- Toda linha termina com vírgula, menos a última. Para conferir, use https://jsonlint.com
- Os nomes das matérias ficam em `"materias"`, no começo do arquivo.
