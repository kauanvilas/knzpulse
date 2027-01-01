<div align="center">

<img src="assets/logo.svg" width="96" alt="Logo do KNZ Pulse">

# KNZ Pulse

### Veja, entenda e controle seu PC. Tudo em português, em um app só.

Sensores, fans, overlay, limitador de FPS e overclock de GPU para Windows 11.<br>
Sem conta, sem anúncios e sem enviar seus dados para lugar nenhum.

[![Versão](https://img.shields.io/github/v/release/kauanvilas/knzpulse?style=for-the-badge&label=vers%C3%A3o&color=3CC8DC&labelColor=101113)](https://github.com/kauanvilas/knzpulse/releases/latest)
[![Windows 11](https://img.shields.io/badge/Windows%2011-64%20bits-101113?style=for-the-badge&logoColor=white&labelColor=101113&color=5CCB95)](#-instalação)
[![Dados](https://img.shields.io/badge/seus%20dados-ficam%20no%20PC-5CCB95?style=for-the-badge&labelColor=101113)](#-por-que-confiar)

## [⬇ Baixar para Windows](https://github.com/kauanvilas/knzpulse/releases/download/v1.2.1/KNZ-Pulse-Setup-1.2.1.exe)

[O que mudou na 1.2.1](https://github.com/kauanvilas/knzpulse/releases/tag/v1.2.1) · [Site](https://kauanvilas.github.io/knzpulse/) · [Por que confiar](#-por-que-confiar) · [Ajuda](#-ajuda)

<br>

<img src="img/v1.2.1-fans.png" alt="Tela Fans do KNZ Pulse, com a rotação de cada fan e o botão que alterna entre Padrão e KNZ controla">

</div>

## ✨ O que você ganha

| | |
|---|---|
| 🖥️ **Seu PC em uma olhada** | Temperatura, uso e saúde de cada peça, explicados em português claro |
| 🌀 **Fans do seu jeito** | Curvas que seguem a peça mais quente, até 5 perfis e calibração. Sua escolha volta sozinha |
| 🎮 **Overlay no jogo** | 11 formatos prontos, ou monte o seu |
| 🎯 **Limitador de FPS próprio** | Menos calor e ruído, sem precisar do RTSS |
| ⚡ **Overclock de GPU** | Controles e curva, com um teste que volta atrás sozinho |
| 🏁 **Benchmark e stress test** | Meça, compare e teste os limites, com parada automática |
| 📈 **Histórico e travamentos** | O que aconteceu no PC e o que travou |
| 🧹 **Otimização** | Cada ajuste explicado, com confirmação e opção de desfazer |

<table>
<tr>
<td width="50%"><img src="img/tela-seu-pc.png" alt="Tela Seu PC"><br><sub><b>Seu PC:</b> cada peça e como ela está</sub></td>
<td width="50%"><img src="img/tela-limitador.png" alt="Tela Limitador"><br><sub><b>Limitador:</b> o FPS do jogo, medido na hora</sub></td>
</tr>
<tr>
<td width="50%"><img src="img/tela-curva-gpu.png" alt="Editor de curva da GPU"><br><sub><b>Curva da GPU:</b> arraste os pontos e use Testar antes de aplicar</sub></td>
<td width="50%"><img src="img/tela-overlay.png" alt="Formatos do overlay"><br><sub><b>Overlay:</b> quatro dos 11 formatos</sub></td>
</tr>
</table>

<sub>As telas do overlay e da curva da GPU usam números de exemplo.</sub>

## 🛡️ Por que confiar

Um programa que mexe em fans e placa de vídeo precisa merecer sua confiança. Estes são os compromissos do KNZ Pulse.

### Seus dados são seus
- **Nada é enviado.** O app não tem conta, telemetria nem anúncios, e funciona sem internet.
- **O histórico nasce desligado.** Só grava se você ligar, e dá para apagar tudo quando quiser.
- **Nunca grava** o que você digita, sua tela, títulos de janelas ou sites.

### Você decide, e dá para voltar atrás
- **Fans:** começam no Padrão, com a placa-mãe no comando. Se você sair do KNZ ou ele falhar, o controle volta para ela.
- **CPU_FAN:** segue a BIOS até você liberar, porque ali pode estar a bomba do water cooler.
- **GPU:** nasce no padrão de fábrica. Use **Testar** e, se você não confirmar até o fim, a placa volta sozinha ao que era. **Aplicar** vale na hora, e **Voltar ao padrão** desfaz tudo.
- **Windows:** nenhum ajuste é feito sem sua confirmação, e o valor original fica salvo para desfazer.
- **Nunca** desativa o Microsoft Defender nem o Windows Update.

### Respeito aos jogos com anti-cheat
Quando identifica um jogo protegido, o KNZ **não entra nele**: overlay, limitador e medidor de FPS ficam parados. Liberar um jogo é decisão sua, com aviso do risco. Sensores e fans continuam funcionando.

> [!NOTE]
> Nenhum programa pode prometer risco zero: um anti-cheat novo ou desconhecido pode não ser identificado.

### Testado em uso real
Antes de sair, a 1.2.1 controlou as fans de um PC por **8 horas seguidas sem nenhuma queda**, em 28.782 leituras, e passou em **2.025 testes automáticos**. Instalar, atualizar e desinstalar também foram testados.

## 🔍 O que ele instala e por quê

| Item | Para que serve |
|---|---|
| **KNZ Pulse** | O app. A janela abre sem permissão de administrador |
| **KNZ Helper** | Parte separada que roda como administrador para ler sensores protegidos e controlar fans e GPU |
| **[PawnIO](https://pawnio.eu/)** | Driver assinado que dá acesso aos sensores. Se você já tem, o KNZ não mexe nele |
| **[PresentMon](https://github.com/GameTechDev/PresentMon)** | Medidor de FPS da Intel, assinado por ela |

Os sensores são lidos com o [LibreHardwareMonitor](https://github.com/LibreHardwareMonitor/LibreHardwareMonitor), um projeto aberto. As licenças acompanham o programa.

## 🚀 Instalação

1. Baixe o **[KNZ-Pulse-Setup-1.2.1.exe](https://github.com/kauanvilas/knzpulse/releases/download/v1.2.1/KNZ-Pulse-Setup-1.2.1.exe)** (59,2 MB).
2. Abra o arquivo e siga os passos. Ele já leva tudo de que precisa.
3. Já tem o KNZ Pulse? Instale por cima: seus ajustes são mantidos.

**Você precisa de:** Windows 11 de 64 bits e cerca de 200 MB livres.

> [!IMPORTANT]
> **O Windows pode mostrar "editor desconhecido".** Isso acontece porque o instalador ainda não tem assinatura digital, que é paga. Baixe somente desta página, confira o arquivo como mostrado abaixo e use **Mais informações → Executar assim mesmo**.

<details>
<summary><b>Como conferir se o arquivo é o original</b></summary>

<br>

Abra o PowerShell na pasta do download e rode:

```powershell
Get-FileHash .\KNZ-Pulse-Setup-1.2.1.exe
```

O resultado precisa ser igual a este:

```
EA3466BBBFE234E00D52986E3F5602EC7FEC82BB89211035AB592BB79675E913
```

Se for diferente, não abra o arquivo e baixe de novo.

</details>

## 💬 Perguntas frequentes

<details>
<summary><b>Funciona no meu PC?</b></summary>

<br>

Foi testado em um PC com processador Ryzen, placa-mãe Gigabyte e placa de vídeo NVIDIA. Os sensores e controles disponíveis mudam de um PC para outro. Quando algo não pode ser lido, o app mostra "Não disponível" em vez de inventar um número.

O overclock de placas AMD ainda não foi testado em uma placa de verdade.

</details>

<details>
<summary><b>Por que pede permissão de administrador?</b></summary>

<br>

Para instalar, e para a parte que lê sensores protegidos e controla fans e GPU. O Windows só libera isso para administradores. A janela do app roda sem essa permissão.

</details>

<details>
<summary><b>Overclock pode estragar minha placa?</b></summary>

<br>

Todo overclock tem algum risco, como travamentos e mais calor. Por isso o KNZ nasce sem nenhum ajuste ligado e oferece o botão **Testar**, que força a placa e volta atrás sozinho se você não confirmar. Se preferir não mexer, é só não usar essa tela.

</details>

<details>
<summary><b>Preciso do MSI Afterburner ou do RTSS?</b></summary>

<br>

Não. O overlay e o limitador são próprios do KNZ Pulse. Evite deixar dois programas controlando as fans ou a placa ao mesmo tempo.

</details>

<details>
<summary><b>O código-fonte é aberto?</b></summary>

<br>

Não. Este repositório guarda o site e os instaladores. Os componentes de terceiros são identificados acima e nas licenças que acompanham o programa.

</details>

<details>
<summary><b>Como desinstalo?</b></summary>

<br>

Pelo Windows, em **Configurações → Aplicativos**. O programa, a tarefa de inicialização e os atalhos são removidos, e ele pergunta se você também quer apagar seus dados. O PawnIO só sai se foi o KNZ que instalou.

</details>

## 🆘 Ajuda

Encontrou um problema ou tem uma ideia? [Abra um aviso aqui no GitHub](https://github.com/kauanvilas/knzpulse/issues/new) e conte a versão do KNZ, o modelo do PC e o que aconteceu. Os avisos são públicos, então não inclua dados pessoais.

---

<div align="center">

**KNZ Pulse** · O pulso do seu PC, sob comando.

[⬇ Baixar](https://github.com/kauanvilas/knzpulse/releases/latest) · [Site](https://kauanvilas.github.io/knzpulse/) · [Versões](https://github.com/kauanvilas/knzpulse/releases)

</div>
