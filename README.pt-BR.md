<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo-playline.png">
  <img src="docs/logo-playline-light.png" alt="PlayLine" width="320">
</picture>

### Software de playout televisivo gratuito e de código aberto

Organiza, reproduz e gerencia a programação da emissora de forma contínua e automatizada.

[![Versão](https://img.shields.io/github/v/release/henrique-noronha/PlayLine?label=vers%C3%A3o&color=08c973)](https://github.com/henrique-noronha/PlayLine/releases/latest)
[![Testes](https://github.com/henrique-noronha/PlayLine/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/henrique-noronha/PlayLine/actions/workflows/tests.yml)
[![Licença: GPLv3](https://img.shields.io/badge/licen%C3%A7a-GPLv3-blue)](LICENSE)
[![Windows 10/11](https://img.shields.io/badge/Windows-10%20%7C%2011-0078d4)](#primeiros-passos)
[![Python 3.13](https://img.shields.io/badge/Python-3.13-3776ab)](#desenvolvimento)

**[Site](https://playlinetv.com.br/)** · **[Demo interativa](https://playlinetv.com.br/demo/)** · **[Download](https://playlinetv.com.br/#download)** · **[English](README.md)**

</div>

![Interface do PlayLine: painel de controle, roteiro com horários calculados e biblioteca](docs/InterfacePlayLine.png)

## Por que o PlayLine

Emissoras pequenas, públicas, comunitárias e legislativas precisam manter o sinal no ar o dia inteiro, mas raramente podem pagar um sistema comercial de playout ou manter uma equipe técnica dedicada. O PlayLine cobre essa lacuna:

- **Gratuito e de código aberto.** Sem licença, sem mensalidade, auditável por qualquer pessoa.
- **Feito para quem opera.** Jornalistas e servidores operam pela interface: Play, Pausa, Próximo e o roteiro com horário previsto de cada item, sem terminal.
- **O sinal não depende da interface.** Motor de vídeo, servidor e interface rodam em processos separados. Se a interface fechar ou o servidor reiniciar, o vídeo continua no ar.

Já está em operação diária em uma emissora legislativa.

## Destaques

| Área | O que faz |
|---|---|
| **Roteiro** | Grade montada arrastando vídeos, com ponto de entrada e saída por clipe, horários calculados em tempo real, roteiros salvos e modo repetir |
| **Transições** | CUT ou FTB (fade to black), globais ou por clipe, com o próximo item pré-carregado: troca sem tela preta |
| **Ao vivo** | Vídeos e lives do YouTube sem download, placas de captura e câmeras HDMI, com reconexão automática |
| **Grafismo** | Até 2 logos por clipe, que entram e saem sozinhas, e bloco de hora, temperatura e cidade |
| **Monitoração** | Preview em tempo real, VU meter em dBFS e fader de volume calibrado em dB |
| **Operação sem operador** | Retomada após queda de energia, reabertura do vídeo se o motor cair, watchdog de clipe travado, início junto com o Windows |
| **Acesso remoto** | Operação pelo navegador ou pelo PlayLine-Client em qualquer máquina da rede, e envio de vídeos pelo PlayIngest |
| **Registro** | Histórico de cada exibição, ranking de clipes e total de horas transmitidas |

Interface em português, inglês e espanhol.

<details>
<summary><b>Lista completa de funcionalidades</b></summary>

### Biblioteca de vídeos
- Geração automática de miniaturas
- Miniaturas e durações carregadas em fila e guardadas em cache, com indicador de progresso: a biblioteca fica leve mesmo em máquinas modestas
- Busca por nome em tempo real
- Suporte a MP4, MKV, MXF, MTS, AVI, MOV e outros formatos
- Organização por subpastas (Comerciais, Programas, Vinhetas…)

### Roteiro de programação
- Grade montada arrastando vídeos da biblioteca, com rolagem automática ao levar o clipe perto do topo ou do fim da lista
- Reordenação, remoção e controle preciso de cada item
- **Ponto de entrada e saída** de cada clipe sem editar o arquivo original
- Cálculo em tempo real do horário de início, do tempo restante e da previsão do próximo clipe
- **Transições** CUT (corte seco) ou FTB (fade to black), globais pelo botão no cabeçalho do roteiro ou por clipe no menu ⚙, com duração configurável
- Próximo clipe pré-carregado na fila do MPV: a troca acontece sem tela preta
- **Roteiros salvos**: salvar, carregar e duplicar grades, com modo **repetir** para roteiros em loop
- Recuperação automática de clipes com erro ou travados, que avança sem intervenção do operador

### YouTube
- Vídeos e transmissões ao vivo do YouTube direto no roteiro
- Resolução automática da URL de stream via yt-dlp: sem download, reprodução direta
- Suporte a streams HLS ao vivo com reconexão automática em caso de falha
- URL pré-resolvida e stream pré-carregado enquanto o clipe anterior toca: entrada na live sem espera

### Entrada de vídeo
- Captura ao vivo de qualquer dispositivo conectado: webcam, placa de captura, câmera HDMI
- Detecção automática dos dispositivos disponíveis via DirectShow
- O dispositivo entra no roteiro como item ao vivo, com reconexão automática se o sinal cair
- Quadrante de preview ao lado do roteiro para conferir a câmera ou a live do YouTube antes de entrar no ar

### Sobreposição de logos
- Até 2 logotipos simultâneos, no tamanho original do arquivo
- Configuração de overlay independente para cada clipe do roteiro
- A logo ativa e desativa automaticamente conforme o clipe, sem intervenção manual

### Hora e temperatura
- Bloco de hora, temperatura e cidade sobreposto ao vídeo em tempo real
- **Lista de cidades montada pelo operador** em Configurações: busca por nome em todo o país, até 30 cidades
- Cada cidade guarda suas coordenadas, o que evita a temperatura de uma cidade homônima de outro estado
- Temperatura manual para emissoras com serviço meteorológico próprio
- Integração com a API do OpenWeatherMap, com fallback automático para wttr.in

### Histórico e estatísticas
- Registro automático de cada exibição com data, hora e duração
- Aba **Registro**: listagem cronológica filtrável por data
- Aba **Estatísticas**: ranking completo dos clipes mais exibidos, total de horas transmitidas e histórico de exibição por dia

### Preview em tempo real
- Monitoração do que está no ar direto na interface
- VU meter de áudio em dBFS com peak hold e indicador de clip
- Fader de volume calibrado em dB (de −20 dB a +6 dB)

### Acesso remoto
- Operação de qualquer máquina da rede pelo navegador (`http://<IP>:18000`)
- Ou pelo **PlayLine-Client.exe**, aplicativo leve que dispensa instalar o servidor
- Fora da rede da emissora, use uma VPN (Tailscale, WireGuard etc.): o servidor nunca precisa ficar exposto à internet

### PlayIngest
- Aplicativo separado (`PlayIngest.exe`) para enviar vídeos à biblioteca a partir de qualquer máquina da rede
- Basta informar o IP do servidor, entrar com as mesmas credenciais, arrastar os arquivos e escolher a subpasta de destino
- Verifica espaço em disco e permissões antes de gravar

### Idiomas
- Interface em português, inglês e espanhol, escolhida na primeira execução e alterável em **Configurações > Idioma**
- Terminologia em inglês no padrão internacional de automação de playout (Playlist, On Air, Playout Log)
- O idioma escolhido vale também como padrão para outros navegadores da rede e para a tela de login

### Configurações e segurança
- **Assistente de configuração inicial**: idioma, usuário e senha e pasta da biblioteca na primeira execução; por segurança, só pode ser concluído no próprio computador do PlayLine
- Acesso protegido por usuário e senha (padrão de fábrica `playline`/`playline`, que o assistente propõe trocar), exigidos também nas conexões WebSocket e nos aplicativos auxiliares
- Troca de usuário e senha pela própria interface, mediante confirmação das credenciais atuais; a senha é guardada apenas como hash (PBKDF2-SHA256 com salt)
- Pasta da biblioteca configurável: qualquer pasta do computador, inclusive HD externo, com seletor nativo do Windows
- Duração do fade to black entre clipes
- Sessões de 8 horas; trocar a senha encerra as demais sessões abertas

### Transmissão sem operador
- Retomada automática do ponto em que parou após queda de energia ou reinício inesperado (checkpoint contínuo)
- Reabertura automática do item atual se o MPV encerrar no meio da reprodução
- Watchdog de clipe travado e de live sem sinal, com avanço ou reconexão sem intervenção
- Supervisor do servidor na janela nativa
- `install_autostart.bat`, na pasta do PlayLine: executado uma vez como administrador, faz o PlayLine iniciar junto com o Windows

</details>

## Primeiros passos

1. Baixe o `.zip` da versão mais recente em [playlinetv.com.br](https://playlinetv.com.br/#download) e extraia em qualquer pasta. A instalação é portátil: banco, configurações e biblioteca ficam ao lado do `PlayLine.exe`.
2. Copie seus vídeos para a pasta `Biblioteca` ou escolha outra pasta no assistente da primeira execução (também dá para trocar depois em **Configurações > Biblioteca**).
3. De preferência antes de abrir o programa, conecte o segundo monitor ou a placa de saída: o sinal vai para ele automaticamente.
4. Abra o `PlayLine.exe`. Na primeira execução, um assistente pede o idioma, o usuário e a senha de acesso e a pasta da biblioteca. Ao concluir, o painel abre já logado.

**Requisitos:** Windows 10 ou 11 (64 bits), [Visual C++ Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe) e [WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/). Os dois são gratuitos e normalmente já vêm instalados.

Quer ver antes de baixar? A [demo interativa](https://playlinetv.com.br/demo/) roda a interface real no navegador, com vídeos de exemplo.

## Arquitetura

O PlayLine usa uma arquitetura orientada a eventos com três processos isolados: uma falha na interface ou no servidor não interrompe o sinal no ar.

```mermaid
flowchart LR
    UI["Interface<br/>HTML · CSS · JS"] <-- "WebSocket + HTTP REST" --> SRV["Servidor<br/>FastAPI · SQLite"]
    SRV <-- "TCP 127.0.0.1:6600<br/>JSON" --> DMN["MPV Daemon<br/>motor de vídeo"]
    DMN -- "saída de vídeo" --> TX(["Transmissão"])
    ING["PlayIngest<br/>opcional"] -. "HTTP autenticado" .-> SRV
```

| Processo | Papel |
|---|---|
| **MPV Daemon** | Dono do player de vídeo. Processo separado que sobrevive a quedas e reinícios do servidor |
| **Servidor** | Roteiro, autenticação, histórico e API. Fala com o daemon por TCP local e com a interface por WebSocket |
| **Interface** | Painel do operador, aberto em janela nativa (`PlayLine.exe`), no navegador (`http://<IP>:18000`) ou no `PlayLine-Client.exe` |
| **PlayIngest** | Quarto processo, independente e opcional: envia vídeos à biblioteca pela API autenticada |

**Fluxo típico:** o operador clica em Próximo, a interface envia o comando por WebSocket, o motor de roteiro avança e instrui o daemon por TCP. Como o próximo clipe já está pré-carregado no MPV, a troca é imediata (CUT) ou com fade para o preto (FTB), e todas as interfaces conectadas recebem o novo estado em tempo real.

**Tolerância a falhas:**

| Falha | Reação |
|---|---|
| Clipe corrompido ou inacessível | O MPV sinaliza erro e o sistema pula para o próximo item |
| Servidor cai | O daemon segue tocando e o servidor é relançado e reconectado |
| MPV encerra no meio do clipe | O item atual é reaberto automaticamente |
| Live ou captura perde o sinal | Reconexão automática |
| Queda de energia | Ao religar, o playout retoma a partir do checkpoint |

## Desenvolvimento

Pré-requisitos: Windows, Python 3.13 e a `libmpv-2.dll` dentro de `backend/`. O `ffmpeg.exe` em `backend/` é opcional (usado em miniaturas, durações e captura). Os dois binários não são versionados.

```bash
git clone https://github.com/henrique-noronha/PlayLine.git
cd PlayLine
pip install -r requirements.txt

cd backend
python main.py                              # servidor + janela nativa (porta 18000)
python main.py --server-only --port 18000   # só o servidor; abra http://localhost:18000
pytest                                      # testes
```

A interface (`frontend/`) é HTML, CSS e JavaScript puros, servidos como arquivos estáticos: não há etapa de build nem Node.js. Para gerar os executáveis de distribuição (daemon, servidor, cliente e PlayIngest), rode `build.bat` na raiz do repositório; o resultado fica em `backend/dist/PlayLine/`.

| Camada | Tecnologia |
|---|---|
| Motor de vídeo | MPV + python-mpv |
| Backend | Python 3.13 + FastAPI |
| Persistência | SQLite em modo WAL (roteiro, checkpoint, histórico, roteiros salvos) e `config.json` (credenciais, biblioteca, transições, cidades, idioma) |
| Tempo real | WebSocket autenticado por sessão |
| YouTube | yt-dlp, resolução de stream sem download |
| Overlays | Pillow → BGRA → `overlay-add` do MPV; FTB via `osd-overlay` (ASS) |
| Autenticação | Cookie de sessão HttpOnly; senha com PBKDF2-HMAC-SHA256 |
| Janela nativa | pywebview (WebView2) |
| Distribuição | PyInstaller, sem exigir Python instalado |

## Contexto acadêmico

O PlayLine foi desenvolvido como Trabalho de Conclusão de Curso em **Ciência da Computação** na **Universidade Federal do Tocantins (UFT)**, Campus Palmas, em 2026.

- **Autor:** Henrique Noronha Fernandes
- **Orientador:** Prof. Dr. Edeilson Milhomem

A motivação é democratizar a infraestrutura de *broadcasting* para emissoras de pequeno porte, em regiões onde a televisão aberta ainda é o principal meio de acesso à informação para boa parte da população.

## Contribuições

Contribuições são bem-vindas via Pull Request. Toda modificação é analisada pelo autor antes da aprovação. Consulte o [CONTRIBUTING.md](CONTRIBUTING.md) para as diretrizes.

Encontrou uma vulnerabilidade de segurança? Não abra uma issue pública: escreva para **playline.suporte@gmail.com**.

## Suporte

- 📧 **playline.suporte@gmail.com**
- 🌐 **[playlinetv.com.br](https://playlinetv.com.br/)**, com perguntas frequentes
- 🐛 **[Issues no GitHub](https://github.com/henrique-noronha/PlayLine/issues)**

## Licença e marca

Licenciado sob a **GNU GPLv3**. Veja o arquivo [LICENSE](LICENSE).

O nome "PlayLine" e o logotipo associado são de uso exclusivo deste projeto. Forks e derivações devem adotar nome e identidade visual próprios.

---

<div align="center">

*"O sinal precisa continuar no ar."*

</div>
