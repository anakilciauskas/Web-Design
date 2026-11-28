# Controle de Versões

## Introdução ao Versionamento
- Processo de atribuir **identificador único** a cada versão de um documento/software.
  - Numérico (v1.0, v1.1, v2.0) ou por data (2023-10-01).
- Registra **o que mudou, quem mudou e quando**; garante rastreabilidade e auditoria.
- Facilita organização, colaboração e recuperação de versões anteriores.

### O caos antes do versionamento
- Arquivos duplicados sem contexto (`versao_final_agora_sim2.zip`)
- Código perdido (uma alteração apaga dias de trabalho)
- Conflito entre devs (dois editam o mesmo arquivo)
- Sem histórico (impossível saber o que mudou e quando)

### Versionamento Semântico (SemVer) – `MAJOR.MINOR.PATCH` (ex.: 2.1.3)
| Parte | Quando incrementar |
|---|---|
| **MAJOR** | Mudanças **incompatíveis** com versões anteriores |
| **MINOR** | **Novas funcionalidades** compatíveis |
| **PATCH** | **Correção de bugs** sem alterar a API |

Exemplo prático:
- `1.0.0` primeira versão estável
- `1.1.0` funcionalidade nova compatível
- `1.1.1` correção de bug
- `2.0.0` mudança incompatível

**Vantagens**: facilita gestão de dependências; clareza para devs e usuários; previsibilidade e manutenção.

### Tipos de alterações no código
Bug Fix · New Feature · Feature Enhancement · Refactoring · Performance · Security Patch · Dependency Update · Adding Tests

### Importância do versionamento
- **Controle de mudanças**: vários colaboradores no mesmo projeto, sem perda de trabalho
- **Histórico e auditabilidade**: todas as modificações registradas
- **Recuperação de dados**: reverter para versões anteriores
- **Colaboração eficiente**: *branches* testam mudanças sem afetar a versão principal
- **Gerenciamento da qualidade**: só versões validadas são liberadas
- **Aprimoramento contínuo**: análise da evolução do projeto
- **Integração** com gestão de projetos e integração contínua (CI)

## Git
- **Sistema de controle de versão** (criado por Linus Torvalds), instalado localmente e usado via linha de comando.
- Sincroniza com **repositórios online** (baixar/enviar código); registra versões e permite restaurar anteriores.

### Instalação e configuração
```bash
git --version                              # testa a instalação
git config --global user.name "<Nome>"
git config --global user.email "<Email>"
```

### Fluxo no VS Code
1. Criar pasta e abrir no VS Code; criar `index.html`, `style.css`, `script.js`
2. Aba **Controle de Código-Fonte** → **Inicializar Repositório**
3. Escrever mensagem e fazer **Commit**
4. **Publicar Branch** (login no GitHub; escolher repositório público ou privado)

### Tags no Git
- **Tags** = marcadores de pontos específicos do histórico (ex.: versões estáveis v1.0, v2.0).
- Tipos: **leve (lightweight)** – só um nome para um commit; **anotada (annotated)** – guarda data, autor e mensagem.
- Uso comum: marcar *releases*.
```bash
git tag                    # lista as tags
git tag 1.0.0              # cria tag (ex.: primeiro commit)
git push origin 1.0.0      # envia a tag ao repositório remoto
```

## Deploy e hospedagem
- **Deploy**: colocar a aplicação **em produção**, acessível aos usuários finais; objetivo é garantir que funcione corretamente nesse ambiente.
- Etapas comuns: compilação do código → configuração do ambiente → testes finais → publicação.

### Vercel
- Plataforma que simplifica o deploy de **sites estáticos e aplicações modernas**
- Integra com **GitHub, GitLab e Bitbucket** (deploy automático a cada *push*)
- Suporta Next.js, Nuxt.js, React, Vue etc.
- Deploys rápidos e **rollback** possível