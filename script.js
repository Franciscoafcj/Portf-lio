// Textos da interface por idioma. O restante do conteúdo fica em index.html (pt) e en/index.html (en).
const TEXTS = {
    pt: {
        shutdown: 'Desligando... Brincadeira! O Francisco está pronto para automatizar sua infraestrutura.',
        notFound: "comando não encontrado. Digite 'help' para ajuda.",
        help: `Comandos disponíveis:<br>
            <span class="font-pink">neofetch</span> - exibe informações do sistema<br>
            <span class="font-pink">cv</span> - mostra o resumo do currículo<br>
            <span class="font-pink">experiencia</span> - mostra onde trabalhei<br>
            <span class="font-pink">ls</span> ou <span class="font-pink">projects</span> - lista repositórios de projetos<br>
            <span class="font-pink">cowsay [mensagem]</span> - a vaca diz algo<br>
            <span class="font-pink">clear</span> - limpa a tela<br>
            <span class="font-pink">reboot</span> ou <span class="font-pink">exit</span> - reinicia de volta ao Windows XP`,
        cv: `<div class="cv-project">
            <span class="font-green"># FRANCISCO JUNIOR</span><br>
            <span class="font-pink">## Cloud | DevOps | SRE</span><br>
            Infraestrutura de TI: servidores Linux e Windows, monitoramento, backup e automação.<br>
            <span class="font-yellow">Habilidades:</span> Linux, Docker, Kubernetes, Terraform, Grafana, Zabbix, Veeam, PowerShell, Bash, AWS, Azure.<br>
            <span class="font-yellow">Formação:</span> Engenharia de Software, UniFatecie (dez/2026)<br>
            <a href="Curriculo_Francisco_Correa_Junior.pdf" target="_blank" rel="noopener" class="font-cyan">[Currículo em PDF]</a>
        </div>`,
        experience: `<span class="font-yellow">dez/2026 - hoje</span> &nbsp; Autônomo, Técnico de Informática<br>
            <span class="font-yellow">fev/2026 - nov/2026</span> Orsegups, Técnico de Infraestrutura de TI Júnior<br>
            <span class="font-yellow">ago/2024 - out/2025</span> ZOOMtecnologia (TRE-SP), Técnico de Suporte em TI I<br>
            <span class="font-yellow">jan/2024 - jul/2024</span> Pessoalize, Técnico de Suporte em TI<br>
            <span class="font-yellow">dez/2020 - mar/2022</span> Intelbras, Estagiário de Pós-Vendas<br>
            <span class="font-yellow">dez/2019 - dez/2020</span> Prefeitura de São José, Estagiário de TI`
    },
    en: {
        shutdown: 'Shutting down... Just kidding! Francisco is ready to automate your infrastructure.',
        notFound: "command not found. Type 'help' for a list of commands.",
        help: `Available commands:<br>
            <span class="font-pink">neofetch</span> - shows system information<br>
            <span class="font-pink">cv</span> - shows a résumé summary<br>
            <span class="font-pink">experience</span> - shows where I have worked<br>
            <span class="font-pink">ls</span> or <span class="font-pink">projects</span> - lists project repositories<br>
            <span class="font-pink">cowsay [message]</span> - the cow says something<br>
            <span class="font-pink">clear</span> - clears the screen<br>
            <span class="font-pink">reboot</span> or <span class="font-pink">exit</span> - goes back to Windows XP`,
        cv: `<div class="cv-project">
            <span class="font-green"># FRANCISCO JUNIOR</span><br>
            <span class="font-pink">## Cloud | DevOps | SRE</span><br>
            IT infrastructure: Linux and Windows servers, monitoring, backup and automation.<br>
            <span class="font-yellow">Skills:</span> Linux, Docker, Kubernetes, Terraform, Grafana, Zabbix, Veeam, PowerShell, Bash, AWS, Azure.<br>
            <span class="font-yellow">Education:</span> Software Engineering, UniFatecie (Dec 2026)<br>
            <a href="../Resume_Francisco_Correa_Junior.pdf" target="_blank" rel="noopener" class="font-cyan">[Résumé in PDF]</a>
        </div>`,
        experience: `<span class="font-yellow">Dec 2026 - now</span> &nbsp;&nbsp;&nbsp;&nbsp; Self-employed, IT Technician<br>
            <span class="font-yellow">Feb 2026 - Nov 2026</span> Orsegups, Junior IT Infrastructure Technician<br>
            <span class="font-yellow">Aug 2024 - Oct 2025</span> ZOOMtecnologia (TRE-SP), IT Support Technician I<br>
            <span class="font-yellow">Jan 2024 - Jul 2024</span> Pessoalize, IT Support Technician<br>
            <span class="font-yellow">Dec 2020 - Mar 2022</span> Intelbras, After-Sales Intern<br>
            <span class="font-yellow">Dec 2019 - Dec 2020</span> São José City Hall, IT Intern`
    }
};
const T = document.documentElement.lang.startsWith('en') ? TEXTS.en : TEXTS.pt;

// System Audio Controller
let audioContext = null;
let isMuted = false;

function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playSystemSound(type) {
    if (isMuted) return;
    initAudio();
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }

    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);

    const now = audioContext.currentTime;

    if (type === 'beep') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(800, now);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
    } else if (type === 'error') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, now);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
    } else if (type === 'click') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, now);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
    } else if (type === 'navigation') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(500, now + 0.08);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
    } else if (type === 'startup') {
        // Synthesize a classic 4-tone retro logon chime
        const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
        notes.forEach((freq, idx) => {
            const o = audioContext.createOscillator();
            const g = audioContext.createGain();
            o.connect(g);
            g.connect(audioContext.destination);
            o.type = 'sine';
            o.frequency.setValueAtTime(freq, now + idx * 0.12);
            g.gain.setValueAtTime(0, now + idx * 0.12);
            g.gain.linearRampToValueAtTime(0.08, now + idx * 0.12 + 0.05);
            g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.6);
            o.start(now + idx * 0.12);
            o.stop(now + idx * 0.12 + 0.6);
        });
    }
}

function toggleAudioMute() {
    isMuted = !isMuted;
    const audioBtn = document.getElementById('tray-audio-toggle');
    if (isMuted) {
        audioBtn.classList.add('sound-muted');
    } else {
        audioBtn.classList.remove('sound-muted');
        playSystemSound('beep');
    }
}

// Janelas arrastáveis (somente em telas maiores)
const mainWindow = document.getElementById('main-window');

// Traz a janela para frente, sem passar do menu Iniciar (90)
function focusWindow(win) {
    const wins = [...document.querySelectorAll('.desktop > .window')];
    wins.sort((a, b) => (+a.style.zIndex || 50) - (+b.style.zIndex || 50));
    wins.splice(wins.indexOf(win), 1);
    wins.push(win);
    wins.forEach((w, i) => { w.style.zIndex = 50 + i; });
}

function makeDraggable(win) {
    const bar = win.querySelector('.window-titlebar');
    win.addEventListener('mousedown', () => focusWindow(win));
    bar.addEventListener('mousedown', (e) => {
        if (e.target.closest('.win-btn') || window.innerWidth <= 768 || win.classList.contains('maximized')) return;
        const startX = e.clientX, startY = e.clientY;
        const initialX = win.offsetLeft, initialY = win.offsetTop;
        const move = (ev) => {
            win.style.left = `${initialX + ev.clientX - startX}px`;
            win.style.top = `${Math.max(0, initialY + ev.clientY - startY)}px`;
        };
        const stop = () => {
            document.removeEventListener('mousemove', move);
            document.removeEventListener('mouseup', stop);
        };
        document.addEventListener('mousemove', move);
        document.addEventListener('mouseup', stop);
        playSystemSound('click');
    });
}
document.querySelectorAll('.desktop > .window').forEach(makeDraggable);

// Janelas de conteúdo: Experiência, NomaVet e Observabilidade
function getAppTab(id) {
    let tab = document.getElementById('tab-' + id);
    if (!tab) {
        const win = document.getElementById(id);
        tab = document.createElement('button');
        tab.id = 'tab-' + id;
        tab.className = 'taskbar-tab';
        tab.innerHTML = '<img alt=""><span></span>';
        tab.querySelector('img').src = win.dataset.icon;
        tab.querySelector('span').textContent = win.dataset.title;
        tab.onclick = () => win.classList.contains('open') ? minimizeAppWindow(id) : openAppWindow(id);
        document.getElementById('taskbar-tasks').appendChild(tab);
    }
    return tab;
}

function openAppWindow(id) {
    const win = document.getElementById(id);
    win.classList.add('open');
    focusWindow(win);
    const tab = getAppTab(id);
    tab.classList.add('active');
    tab.classList.remove('minimized');
    playSystemSound('navigation');
    if (window.innerWidth <= 768) win.scrollIntoView({ block: 'start' });
}

function minimizeAppWindow(id) {
    document.getElementById(id).classList.remove('open');
    const tab = getAppTab(id);
    tab.classList.remove('active');
    tab.classList.add('minimized');
    playSystemSound('navigation');
    backToMainOnMobile();
}

function closeAppWindow(id) {
    document.getElementById(id).classList.remove('open');
    getAppTab(id).remove();
    playSystemSound('click');
    backToMainOnMobile();
}

// No celular as janelas ficam empilhadas: ao fechar, volta para a principal
function backToMainOnMobile() {
    if (window.innerWidth <= 768) mainWindow.scrollIntoView({ block: 'start' });
}

// Window Control Functions
function minimizeWindow() {
    mainWindow.classList.add('minimized');
    const tab = document.getElementById('taskbar-tab-window');
    tab.classList.remove('active');
    tab.classList.add('minimized');
    playSystemSound('navigation');
}

function toggleMaximize() {
    if (window.innerWidth <= 768) return; // Disable maximize toggle logic on mobile
    mainWindow.classList.toggle('maximized');
    const isMax = mainWindow.classList.contains('maximized');
    if (isMax) {
        mainWindow.style.top = '0';
        mainWindow.style.left = '0';
    } else {
        mainWindow.style.top = '';
        mainWindow.style.left = '';
    }
    playSystemSound('navigation');
}

function closeWindow() {
    mainWindow.style.display = 'none';
    document.getElementById('taskbar-tab-window').style.display = 'none';
    playSystemSound('error');
}

function openWindow() {
    mainWindow.style.display = 'flex';
    mainWindow.classList.remove('minimized');
    focusWindow(mainWindow);
    const tab = document.getElementById('taskbar-tab-window');
    tab.style.display = 'flex';
    tab.classList.add('active');
    tab.classList.remove('minimized');
    playSystemSound('startup');
}

function toggleMinimizeFromTaskbar() {
    const isMin = mainWindow.classList.contains('minimized');
    const isClosed = mainWindow.style.display === 'none';
    
    if (isClosed) {
        openWindow();
        return;
    }

    if (isMin) {
        mainWindow.classList.remove('minimized');
        document.getElementById('taskbar-tab-window').classList.add('active');
        document.getElementById('taskbar-tab-window').classList.remove('minimized');
        playSystemSound('navigation');
    } else {
        minimizeWindow();
    }
}

// Desktop Shortcut Select Icon
function selectIcon(element) {
    document.querySelectorAll('.desktop-icon').forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');
    playSystemSound('beep');
}

// Dismiss selections when clicking desktop background
document.querySelector('.desktop').addEventListener('click', (e) => {
    if (e.target.classList.contains('desktop')) {
        document.querySelectorAll('.desktop-icon').forEach(el => el.classList.remove('selected'));
        document.getElementById('start-menu').classList.remove('open');
    }
});

// Start Menu Toggling
function toggleStartMenu() {
    const startMenu = document.getElementById('start-menu');
    startMenu.classList.toggle('open');
    playSystemSound('click');
}

// System Help Modal Toggle
function toggleHelpModal() {
    const modal = document.getElementById('help-modal');
    const isOpen = modal.classList.contains('open');
    if (!isOpen) {
        modal.classList.add('open');
        playSystemSound('navigation');
    } else {
        modal.classList.remove('open');
        playSystemSound('click');
    }
}

// Shutdown simulation
function shutdownSystem() {
    playSystemSound('error');
    setTimeout(() => {
        alert(T.shutdown);
    }, 300);
}

// System Tray Clock script
function updateClock() {
    const clockEl = document.getElementById('tray-clock');
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    const ampm = hours >= 12 ? ' PM' : ' AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? '0' + minutes : minutes;
    clockEl.textContent = hours + ':' + minutes + ampm;
}
setInterval(updateClock, 1000);
updateClock();

// Notepad Focus Function
function focusNotepad() {
    const textarea = document.querySelector('.notepad-textarea');
    if (textarea) {
        textarea.focus();
        playSystemSound('click');
    }
}

// ========================================================================
// Dual Boot Transition & Linux Desktop Script Logic
// ========================================================================

// Linux Clock & Date update
function updateLinuxClock() {
    const clockEl = document.getElementById('linux-clock');
    const dateEl = document.getElementById('linux-date');
    if (!clockEl || !dateEl) return;
    const now = new Date();
    
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    clockEl.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;
    
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const day = days[now.getDay()];
    const dd = now.getDate() < 10 ? '0' + now.getDate() : now.getDate();
    const mm = (now.getMonth() + 1) < 10 ? '0' + (now.getMonth() + 1) : (now.getMonth() + 1);
    const yy = now.getFullYear().toString().substr(-2);
    dateEl.textContent = `${day} ${dd}/${mm}/${yy}`;
}
setInterval(updateLinuxClock, 1000);

let activeGrubSelection = 'linux'; // 'linux' or 'win'
let grubTimerInterval = null;

function playBiosBeep() {
    if (isMuted) return;
    initAudio();
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, audioContext.currentTime);
    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);
    osc.start();
    osc.stop(audioContext.currentTime + 0.1);
}

function playLinuxStartup() {
    if (isMuted) return;
    initAudio();
    const now = audioContext.currentTime;
    // Modern chord synth chime
    const notes = [130.81, 196.00, 261.63, 329.63, 392.00, 523.25]; // C3, G3, C4, E4, G4, C5
    notes.forEach((freq, idx) => {
        const o = audioContext.createOscillator();
        const g = audioContext.createGain();
        const filter = audioContext.createBiquadFilter();
        
        o.connect(filter);
        filter.connect(g);
        g.connect(audioContext.destination);
        
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(freq, now + idx * 0.04);
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(200, now);
        filter.frequency.exponentialRampToValueAtTime(1500, now + 1.0);
        
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(0.04, now + idx * 0.04 + 0.1);
        g.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
        
        o.start(now);
        o.stop(now + 1.2);
    });
}

// GRUB menu Keyboard Navigator
function handleGrubKeys(e) {
    const linuxOpt = document.getElementById('grub-opt-linux');
    const winOpt = document.getElementById('grub-opt-win');
    
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        playSystemSound('click');
        clearInterval(grubTimerInterval); // stop countdown on interaction
        document.getElementById('grub-countdown').parentNode.style.display = 'none';
        
        if (activeGrubSelection === 'linux') {
            activeGrubSelection = 'win';
            linuxOpt.classList.remove('selected');
            linuxOpt.innerHTML = '&nbsp;&nbsp;Artix Linux (Sway WM)';
            winOpt.classList.add('selected');
            winOpt.innerHTML = '* Windows XP Professional (Luna Blue)';
        } else {
            activeGrubSelection = 'linux';
            winOpt.classList.remove('selected');
            winOpt.innerHTML = '&nbsp;&nbsp;Windows XP Professional (Luna Blue)';
            linuxOpt.classList.add('selected');
            linuxOpt.innerHTML = '* Artix Linux (Sway WM)';
        }
    } else if (e.key === 'Enter') {
        playBiosBeep();
        clearInterval(grubTimerInterval);
        document.removeEventListener('keydown', handleGrubKeys);
        executeGrubChoice();
    }
}

// Initiate Dual Boot Sequence
function startDualBoot(os) {
    playSystemSound('navigation');
    // Hide windows
    document.getElementById('xp-system-wrapper').style.display = 'none';
    document.getElementById('help-modal').classList.remove('open');
    
    // Show boot screen
    document.getElementById('boot-screen-wrapper').style.display = 'flex';
    document.getElementById('grub-screen').style.display = 'flex';
    document.getElementById('boot-console').style.display = 'none';
    document.getElementById('xp-loading-screen').style.display = 'none';
    
    // Focus options
    activeGrubSelection = 'linux';
    const linuxOpt = document.getElementById('grub-opt-linux');
    const winOpt = document.getElementById('grub-opt-win');
    linuxOpt.classList.add('selected');
    linuxOpt.innerHTML = '* Artix Linux (Sway WM)';
    winOpt.classList.remove('selected');
    winOpt.innerHTML = '&nbsp;&nbsp;Windows XP Professional (Luna Blue)';
    
    // Bind keyboard listeners
    document.addEventListener('keydown', handleGrubKeys);
    
    // Reset and start countdown
    let seconds = 3;
    document.getElementById('grub-countdown').textContent = seconds;
    document.getElementById('grub-countdown').parentNode.style.display = 'block';
    
    grubTimerInterval = setInterval(() => {
        seconds--;
        document.getElementById('grub-countdown').textContent = seconds;
        if (seconds <= 0) {
            clearInterval(grubTimerInterval);
            document.removeEventListener('keydown', handleGrubKeys);
            executeGrubChoice();
        }
    }, 1000);
}

function executeGrubChoice() {
    document.getElementById('grub-screen').style.display = 'none';
    
    if (activeGrubSelection === 'linux') {
        bootLinuxOS();
    } else {
        bootWindowsXP();
    }
}

// Mensagens de boot no estilo OpenRC: o Artix Linux não usa systemd
const openrcStartupLogs = [
    "OpenRC is starting up Artix Linux (x86_64)",
    "* Mounting /proc ...",
    "* Mounting /run ...",
    "* Mounting /sys ...",
    "* Mounting /dev ...",
    "* Starting udev ...",
    "* Generating a rule to create a /dev/root symlink ...",
    "* Waiting for uevents to be processed ...",
    "* Loading kernel modules ...",
    "* Setting system clock using the hardware clock [UTC] ...",
    "* Checking local filesystems ...",
    "* Remounting root filesystem read/write ...",
    "* Activating swap devices ...",
    "* Mounting local filesystems ...",
    "* Configuring kernel parameters ...",
    "* Setting hostname to artix ...",
    "* Creating user login records ...",
    "* Starting dbus ...",
    "* Starting elogind ...",
    "* Starting NetworkManager ...",
    "* Starting sshd ...",
    "* Starting local ...",
    "Starting Sway ..."
];

// Linhas "* serviço ..." recebem o [ ok ] à direita, como no OpenRC
function createConsoleLine(text) {
    const div = document.createElement('div');
    div.className = 'console-line';
    if (text.startsWith('* ')) {
        div.classList.add('console-service');
        const star = document.createElement('span');
        star.className = 'status-ok';
        star.textContent = '*';
        const label = document.createElement('span');
        label.className = 'console-label';
        label.textContent = text.slice(2);
        const ok = document.createElement('span');
        ok.className = 'status-ok';
        ok.textContent = '[ ok ]';
        div.append(star, label, ok);
    } else {
        div.textContent = text;
    }
    return div;
}

// Animate console output log lines
function bootLinuxOS() {
    const consoleWrapper = document.getElementById('boot-console');
    const linesContainer = document.getElementById('console-lines-container');
    consoleWrapper.style.display = 'flex';
    linesContainer.innerHTML = '';
    
    let lineIndex = 0;
    
    function printNextLine() {
        if (lineIndex < openrcStartupLogs.length) {
            const div = createConsoleLine(openrcStartupLogs[lineIndex]);
            linesContainer.appendChild(div);
            consoleWrapper.scrollTop = consoleWrapper.scrollHeight;
            lineIndex++;
            
            // Random console printing delay
            const delay = Math.random() * 80 + 30;
            setTimeout(printNextLine, delay);
        } else {
            // Boot finished
            setTimeout(() => {
                playLinuxStartup();
                document.getElementById('boot-screen-wrapper').style.display = 'none';
                document.getElementById('linux-desktop-wrapper').style.display = 'flex';
                // No celular, focar o terminal abriria o teclado e pularia o currículo
                if (window.innerWidth > 768) focusLinuxTerminal();
            }, 500);
        }
    }
    
    printNextLine();
}

// Reboot back to Windows XP
function rebootToWindows() {
    stopMusicSynth();
    playBiosBeep();
    
    // Show shutdown console log
    document.getElementById('linux-desktop-wrapper').style.display = 'none';
    document.getElementById('boot-screen-wrapper').style.display = 'flex';
    document.getElementById('grub-screen').style.display = 'none';
    
    const consoleWrapper = document.getElementById('boot-console');
    const linesContainer = document.getElementById('console-lines-container');
    consoleWrapper.style.display = 'flex';
    linesContainer.innerHTML = '';
    
    const shutdownLogs = [
        "* Stopping local ...",
        "* Stopping sshd ...",
        "* Stopping NetworkManager ...",
        "* Stopping elogind ...",
        "* Unmounting filesystems ...",
        "* Deactivating swap devices ...",
        "* Remounting remaining filesystems read-only ...",
        "reboot: Restarting system"
    ];
    
    let idx = 0;
    function printShutdownLine() {
        if (idx < shutdownLogs.length) {
            const div = createConsoleLine(shutdownLogs[idx]);
            linesContainer.appendChild(div);
            consoleWrapper.scrollTop = consoleWrapper.scrollHeight;
            idx++;
            setTimeout(printShutdownLine, 120);
        } else {
            // Trigger Windows loading screen
            setTimeout(() => {
                bootWindowsXP();
            }, 600);
        }
    }
    printShutdownLine();
}

function bootWindowsXP() {
    document.getElementById('boot-console').style.display = 'none';
    document.getElementById('xp-loading-screen').style.display = 'flex';
    
    // Wait, then load windows XP desktop
    setTimeout(() => {
        playSystemSound('startup');
        document.getElementById('boot-screen-wrapper').style.display = 'none';
        document.getElementById('xp-loading-screen').style.display = 'none';
        
        // Show XP Desktop
        document.getElementById('xp-system-wrapper').style.display = 'block';
        openWindow();
    }, 3000);
}

// Focus Linux terminal input
function focusLinuxTerminal() {
    const input = document.getElementById('linux-terminal-input');
    if (input) {
        input.focus();
    }
}

// Interactive Linux Terminal logic
function handleLinuxTerminalKey(e) {
    if (e.key === 'Enter') {
        const input = document.getElementById('linux-terminal-input');
        const history = document.getElementById('linux-terminal-history');
        const cmd = input.value.trim();
        
        if (cmd === '') return;
        
        // Print command prompt
        const cmdLine = document.createElement('div');
        cmdLine.innerHTML = '<span class="terminal-prompt">francisco ~ ($)</span> <span style="color: #fff;"></span>';
        cmdLine.lastElementChild.textContent = cmd; // textContent: o que foi digitado nunca vira HTML
        history.appendChild(cmdLine);
        
        // Parse command
        const parts = cmd.split(' ');
        const baseCmd = parts[0].toLowerCase();
        const args = parts.slice(1).join(' ');
        
        const response = document.createElement('div');
        response.className = 'terminal-log';
        
        if (baseCmd === 'clear') {
            history.innerHTML = '';
            input.value = '';
            return;
        } else if (baseCmd === 'help') {
            response.innerHTML = T.help;
        } else if (baseCmd === 'neofetch') {
            response.innerHTML = `<pre class="font-cyan" style="line-height:1.2; font-size:11px;">
      /\\       francisco@artix
     /  \\      ---------------
    /\\  /\\     OS: Artix Linux x86_64
   /  \\/  \\    Kernel: 7.0.10-zen1-1-zen
  /   ||   \\   WM: Sway (Wayland)
 /____||____\\  Shell: bash 5.1.16
       Terminal: Sway Terminal
</pre>`;
        } else if (baseCmd === 'cv' || (baseCmd === 'cat' && args.toLowerCase() === 'cv.md')) {
            response.innerHTML = T.cv;
        } else if (['experiencia', 'experiência', 'experience'].includes(baseCmd)) {
            response.innerHTML = T.experience;
        } else if (baseCmd === 'ls' || baseCmd === 'projects') {
            response.innerHTML = `nomavet/<br>
            terraform-azure-dev-environment/<br>
            PROJETO-kubernetes-1/<br>
            ad-user-creator-main/<br>
            AD-Monitor-Blocked-Users/<br>
            lpic1-simulator/<br>
            cv.md`;
        } else if (baseCmd === 'cowsay') {
            const msg = (args || 'Moo! Francisco DevOps!').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
            response.innerHTML = `<pre style="line-height:1.2; font-size:11px; color:#abb2bf;">
 _____________________
< ${msg} >
 ---------------------
\\   ^__^
 \\  (oo)\\_______
    (__)\\       )\\/\\
        ||----w |
        ||     ||
</pre>`;
        } else if (baseCmd === 'reboot' || baseCmd === 'exit') {
            rebootToWindows();
            input.value = '';
            return;
        } else {
            response.textContent = `bash: ${baseCmd}: ${T.notFound}`;
        }
        
        history.appendChild(response);
        history.scrollTop = history.scrollHeight;
        input.value = '';
        playSystemSound('click');
    }
}

// Vosza procedural chiptune synth player
let musicInterval = null;
let musicPlaying = false;

function playMusicSynth() {
    if (musicPlaying) return;
    musicPlaying = true;
    initAudio();
    
    const vinyl = document.getElementById('vinyl-rec');
    if (vinyl) vinyl.classList.add('playing');
    
    const chords = [
        [261.63, 329.63, 392.00], // C major
        [293.66, 349.23, 440.00], // D minor
        [349.23, 440.00, 523.25], // F major
        [392.00, 493.88, 587.33]  // G major
    ];
    
    let step = 0;
    const progress = document.getElementById('media-progress-inner');
    
    musicInterval = setInterval(() => {
        if (isMuted) return;
        const now = audioContext.currentTime;
        const chordIdx = Math.floor(step / 4) % chords.length;
        const freq = chords[chordIdx][step % 3];
        
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        
        osc.connect(gain);
        gain.connect(audioContext.destination);
        
        // retro style triangle/square wave
        osc.type = (step % 2 === 0) ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now);
        
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        
        osc.start(now);
        osc.stop(now + 0.4);
        
        step++;
        if (progress) {
            progress.style.width = `${(step * 4) % 100}%`;
        }
    }, 300);
}

function stopMusicSynth() {
    musicPlaying = false;
    if (musicInterval) {
        clearInterval(musicInterval);
        musicInterval = null;
    }
    const vinyl = document.getElementById('vinyl-rec');
    if (vinyl) vinyl.classList.remove('playing');
    const progress = document.getElementById('media-progress-inner');
    if (progress) progress.style.width = '0%';
}

// Bind startup events
window.addEventListener('load', () => {
    updateClock();
    updateLinuxClock();
});
