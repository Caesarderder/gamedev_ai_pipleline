// Phaser adapter for the prototype. Gameplay state changes live in simulation.js.
const simulation = window.CompanyGameSimulation.createSimulation();

const config = {
    type: Phaser.AUTO,
    width: 1120,
    height: 680,
    parent: 'game-container',
    backgroundColor: '#151412',
    fps: { target: 60 },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: { preload, create, update }
};

const game = new Phaser.Game(config);

let ui = {};
let workerViews = [];
let autoPaused = false;

function preload() {
}

function create() {
    createTextures(this);
    drawOffice(this);
    createWorkers(this);
    createUi(this);
    createAutoTimer(this);
    exposeDebugState();
    refreshUi();
}

function update() {
}

function createTextures(scene) {
    const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
    graphics.fillStyle(0xffffff, 1);
    graphics.fillRoundedRect(8, 10, 34, 34, 8);
    graphics.fillCircle(25, 4, 12);
    graphics.fillRect(13, 44, 10, 18);
    graphics.fillRect(29, 44, 10, 18);
    graphics.generateTexture('worker', 52, 66);
    graphics.destroy();
}

function drawOffice(scene) {
    scene.add.rectangle(560, 340, 1120, 680, 0x151412);
    scene.add.rectangle(380, 470, 610, 170, 0x24221e);
    scene.add.rectangle(395, 500, 470, 32, 0x695542);
    scene.add.rectangle(395, 476, 420, 26, 0x2f2b24);
    scene.add.rectangle(402, 468, 350, 8, 0x7fc8c3);
    scene.add.rectangle(760, 330, 360, 118, 0x24211c).setStrokeStyle(2, 0x6a5d47);
    scene.add.text(602, 280, '白板: 8 周后必须上线', textStyle(18, '#f8f3df'));
    scene.add.text(612, 316, '- 定公司策略\n- 小人自动执行\n- 事故来了再拍板', textStyle(15, '#c8d4e8', 7));
}

function createWorkers(scene) {
    const positions = [
        { x: 210, y: 412 },
        { x: 340, y: 438 },
        { x: 470, y: 405 },
        { x: 600, y: 432 }
    ];
    workerViews = simulation.getState().employees.map((employee, index) => {
        const position = positions[index];
        const sprite = scene.add.sprite(position.x, position.y, 'worker').setScale(1.62);
        sprite.setTint(employee.tint);
        const label = scene.add.text(position.x, position.y + 58, employee.name, textStyle(14, '#f5f1dc')).setOrigin(0.5);
        const bubble = scene.add.text(position.x, position.y - 62, employee.mood, {
            ...textStyle(13, '#f7f0d6'),
            align: 'center',
            wordWrap: { width: 128 }
        }).setOrigin(0.5);
        scene.tweens.add({ targets: sprite, y: position.y + 6, duration: 900, yoyo: true, repeat: -1 });
        return { sprite, label, bubble };
    });
}

function createUi(scene) {
    ui.company = document.getElementById('company-stats');
    ui.project = document.getElementById('project-stats');
    ui.briefing = document.getElementById('briefing-card');
    ui.lastResult = document.getElementById('last-result');
    ui.employee = document.getElementById('employee-stats');
    ui.memory = document.getElementById('memory-log');
    ui.actionButtons = document.getElementById('action-buttons');
    ui.restart = document.getElementById('restart-button');
    ui.pause = document.getElementById('pause-button');
    ui.autoStatus = document.getElementById('auto-status');
    ui.weekTrack = document.getElementById('week-track');
    ui.outcome = document.getElementById('outcome-overlay');
    ui.outcome.setAttribute('data-testid', 'outcome-overlay');
    ui.restart.addEventListener('click', () => {
        simulation.restart();
        autoPaused = false;
        refreshUi();
    });
    ui.pause.addEventListener('click', () => {
        autoPaused = !autoPaused;
        refreshUi();
    });
    window.addEventListener('keydown', handleKeyboard);
    ui.scene = scene;
}

function createAutoTimer(scene) {
    scene.time.addEvent({
        delay: 1350,
        loop: true,
        callback: () => {
            const before = simulation.getState();
            if (autoPaused || before.pendingEvent || before.outcome) {
                return;
            }
            const after = simulation.advanceAutoWeek();
            animateWorkers(scene, after.lastTaskId);
            refreshUi();
        }
    });
}

function chooseStrategy(card) {
    simulation.chooseStrategy(card.id);
    pulseStrategy(card.id);
    refreshUi();
}

function chooseEvent(choiceId) {
    simulation.chooseEvent(choiceId);
    animateWorkers(ui.scene, 'event');
    refreshUi();
}

function animateWorkers(scene, id) {
    workerViews.forEach((worker, index) => {
        const angle = id === 'rest' ? -6 : 7 + index * 2;
        scene.tweens.add({ targets: worker.sprite, angle, duration: 120, yoyo: true, repeat: 1 });
    });
}

function pulseStrategy(strategyId) {
    ui.actionButtons.querySelectorAll('button').forEach((button) => {
        button.classList.toggle('selected', button.dataset.strategyId === strategyId);
    });
}

function refreshUi() {
    const state = simulation.getState();
    refreshStats(state);
    refreshWeekTrack(state);
    refreshBriefing(state);
    refreshEmployees(state);
    refreshMemory(state);
    refreshOutcome(state);
    refreshActionArea(state);
    refreshAutoStatus(state);
}

function refreshStats(state) {
    ui.company.innerHTML = [
        statRow('周数', state.week, state.maxWeeks, `${state.week}/${state.maxWeeks}`),
        plainRow('现金', state.coreStates.cash),
        statRow('士气', state.coreStates.morale),
        statRow('期待', state.coreStates.hype)
    ].join('');
    ui.project.innerHTML = [
        statRow('进度', state.coreStates.progress),
        statRow('质量', state.coreStates.quality),
        plainRow('Bug', state.coreStates.bugs),
        statRow('技术债', state.coreStates.debt)
    ].join('');
}

function refreshWeekTrack(state) {
    const items = [];
    for (let week = 1; week <= state.maxWeeks; week += 1) {
        const className = week < state.week ? 'done' : week === state.week ? 'current' : '';
        items.push(`<span class="${className}" title="第 ${week} 周"></span>`);
    }
    ui.weekTrack.innerHTML = items.join('');
}

function refreshBriefing(state) {
    const pressure = getPressureText(state);
    if (state.pendingEvent) {
        ui.briefing.innerHTML = `<strong>${state.pendingEvent.title}</strong><p>${state.pendingEvent.body}</p>`;
    } else if (state.outcome) {
        ui.briefing.innerHTML = `<strong>${state.outcome.title}</strong><p>${state.outcome.body}</p>`;
    } else {
        ui.briefing.innerHTML = `<strong>${pressure.title}</strong><p>${pressure.body}</p>`;
    }
    ui.lastResult.textContent = state.lastResult;
}

function refreshOutcome(state) {
    if (!state.outcome) {
        ui.outcome.classList.remove('visible');
        ui.outcome.innerHTML = '';
        return;
    }
    ui.outcome.classList.add('visible');
    ui.outcome.innerHTML = renderOutcome(state.outcome);
}

function refreshEmployees(state) {
    ui.employee.innerHTML = state.employees.map((employee) => (
        `<div>${employee.name}/${employee.role}: ${employee.task} - ${employee.mood}</div>`
    )).join('');
    workerViews.forEach((worker, index) => {
        worker.bubble.setText(state.employees[index].mood);
    });
}

function refreshMemory(state) {
    const promises = state.promises.slice(0, 2).map((item) => item.kept ? `已兑现: ${item.text}` : `未兑现: ${item.text}`);
    const sacrifices = state.sacrifices.slice(0, 2).map((item) => `牺牲: ${item}`);
    const lines = [...promises, ...sacrifices, ...state.memoryLog.slice(0, 6)];
    ui.memory.innerHTML = lines.map((line) => `<div>${line}</div>`).join('');
}

function renderOutcome(outcome) {
    const resultMarkup = outcome.storefront
        ? renderStorefront(outcome)
        : renderResultPage(outcome);
    return [
        resultMarkup,
        renderMemoryChains(outcome.memories),
        renderTimeline(outcome.timeline)
    ].join('');
}

function renderStorefront(outcome) {
    const storefront = outcome.storefront;
    return `
        <section class="result-section storefront-section" data-testid="result-section" data-section="result" data-trace-id="${outcome.traceId}" data-source-fact-id="${firstSource(outcome)}">
            <div class="storefront-cover ${outcome.kind}">
                <span data-testid="outcome-kind">${outcome.kind}</span>
                <strong>${escapeHtml(storefront.title)}</strong>
                <small>${escapeHtml(storefront.coverTone)}</small>
            </div>
            <div class="storefront-copy" data-testid="storefront">
                <h2>${escapeHtml(storefront.title)}</h2>
                <p>${escapeHtml(storefront.subtitle)}</p>
                <div class="storefront-tags">${storefront.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
                <p class="review-summary">${escapeHtml(storefront.reviewSummary)}</p>
                <div class="trace-list">${storefront.traces.map(renderTrace).join('')}</div>
                <div class="storefront-columns">
                    <div><b>离谱玩家评论</b>${storefront.comments.map((item) => `<p>${escapeHtml(item)}</p>`).join('')}</div>
                    <div><b>更新记录</b>${storefront.updateNotes.map((item) => `<p>${escapeHtml(item)}</p>`).join('')}</div>
                </div>
            </div>
        </section>
    `;
}

function renderResultPage(outcome) {
    const page = outcome.resultPage;
    return `
        <section class="result-section cancelled-section" data-testid="result-section" data-section="result" data-trace-id="${outcome.traceId}" data-source-fact-id="${firstSource(outcome)}">
            <div class="storefront-cover ${outcome.kind}">
                <span data-testid="outcome-kind">${outcome.kind}</span>
                <strong>${escapeHtml(page.title)}</strong>
                <small>${escapeHtml(page.subtitle)}</small>
            </div>
            <div class="storefront-copy" data-testid="cancelled-page">
                <h2>${escapeHtml(page.title)}</h2>
                <p>${escapeHtml(page.summary)}</p>
                <div class="trace-list">${page.traces.map(renderTrace).join('')}</div>
            </div>
        </section>
    `;
}

function renderTrace(trace) {
    return `
        <article class="result-trace" data-testid="result-trace" data-trace-id="${trace.traceId}" data-source-fact-id="${trace.sourceFactIds[0] || ''}">
            <b>${escapeHtml(trace.label)}</b>
            <p>${escapeHtml(trace.text)}</p>
        </article>
    `;
}

function renderMemoryChains(memories) {
    return `
        <section class="result-section memory-section" data-testid="result-section" data-section="memories">
            <h3>员工与公司记忆</h3>
            <div class="memory-chain-list">
                ${memories.map((memory) => `
                    <article data-testid="memory-chain" data-memory-type="${memory.type}" data-trace-id="${memory.traceId}" data-source-fact-id="${memory.sourceFactIds[0] || ''}">
                        <b>${escapeHtml(memory.title)}</b>
                        <p>${escapeHtml(memory.text)}</p>
                    </article>
                `).join('')}
            </div>
        </section>
    `;
}

function renderTimeline(timeline) {
    return `
        <section class="result-section timeline-section" data-testid="result-section" data-section="timeline">
            <h3>公司年表</h3>
            <ol>
                ${timeline.map((entry) => `
                    <li data-testid="timeline-entry" data-trace-id="${entry.traceId}" data-source-fact-id="${entry.sourceFactIds[0] || ''}" data-explains-trace-id="${entry.explainsTraceId || ''}">
                        <b>${escapeHtml(entry.title)}</b>
                        <span>${escapeHtml(entry.text)}</span>
                    </li>
                `).join('')}
            </ol>
        </section>
    `;
}

function refreshActionArea(state) {
    ui.actionButtons.replaceChildren();
    ui.actionButtons.classList.toggle('event-mode', Boolean(state.pendingEvent));
    ui.actionButtons.classList.toggle('strategy-mode', !state.pendingEvent && !state.outcome);
    if (state.outcome) {
        ui.restart.textContent = '再开一局';
        addDisabledButton('本局结算完成', state.outcome.body);
        return;
    }
    ui.restart.textContent = '重新开公司';
    if (state.pendingEvent) {
        ui.pause.textContent = '事故暂停中';
        ui.pause.disabled = true;
        state.pendingEvent.choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'action-card event';
            button.innerHTML = `<strong><kbd>${index + 1}</kbd>${choice.title}</strong><span>${choice.memory}</span>`;
            button.addEventListener('click', () => chooseEvent(choice.id));
            ui.actionButtons.appendChild(button);
        });
        return;
    }
    ui.pause.disabled = false;
    ui.pause.textContent = autoPaused ? '继续自动推进' : '暂停观察';
    simulation.getStrategyCards().forEach((card, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.strategyId = card.id;
        button.className = `action-card strategy ${card.tone}${state.activeStrategyId === card.id ? ' selected' : ''}`;
        button.innerHTML = `<strong><kbd>${index + 1}</kbd>${card.title}</strong><span>${card.detail}</span><div class="effect-list"><em>${card.summary}</em></div>`;
        button.addEventListener('click', () => chooseStrategy(card));
        ui.actionButtons.appendChild(button);
    });
}

function refreshAutoStatus(state) {
    if (state.outcome) {
        ui.autoStatus.textContent = '本局结束';
        return;
    }
    if (state.pendingEvent) {
        ui.autoStatus.textContent = '自动推进暂停: 等你处理事故';
        return;
    }
    ui.autoStatus.textContent = autoPaused
        ? `已暂停观察 / 当前策略: ${state.activeStrategyTitle}`
        : `自动推进中 / 当前策略: ${state.activeStrategyTitle}`;
}

function handleKeyboard(event) {
    const state = simulation.getState();
    if (event.key.toLowerCase() === 'r') {
        simulation.restart();
        autoPaused = false;
        refreshUi();
        return;
    }
    if (event.code === 'Space') {
        autoPaused = !autoPaused;
        refreshUi();
        return;
    }
    if (state.outcome || !['1', '2', '3', '4', '5', '6'].includes(event.key)) {
        return;
    }
    const index = Number(event.key) - 1;
    if (state.pendingEvent) {
        const choice = state.pendingEvent.choices[index];
        if (choice) {
            chooseEvent(choice.id);
        }
        return;
    }
    const card = simulation.getStrategyCards()[index];
    if (card) {
        chooseStrategy(card);
    }
}

function addDisabledButton(title, body) {
    const button = document.createElement('button');
    button.type = 'button';
    button.disabled = true;
    button.innerHTML = `<strong>${title}</strong><span>${body}</span>`;
    ui.actionButtons.appendChild(button);
}

function getPressureText(state) {
    const states = state.coreStates;
    if (states.cash < 42) {
        return { title: '现金危险', body: '再烧几周钱公司就会停摆。短期收入和少花钱都比体面更重要。' };
    }
    if (states.morale < 35) {
        return { title: '团队要散', body: '员工状态已经影响项目判断。继续压榨会很快触发散伙结局。' };
    }
    if (states.debt > 55) {
        return { title: '技术债反噬', body: '每周都会被返工拖慢。继续赶进度会把上线版变成事故现场。' };
    }
    if (states.progress >= 75) {
        return { title: '上线窗口', body: '项目快够上线了。现在的质量、Bug 和承诺会决定结算口碑。' };
    }
    if (state.promises.some((item) => !item.kept)) {
        return { title: '承诺挂账', body: '玩家期待已经被拉高。兑现承诺能补口碑, 放着不管会变成上线风险。' };
    }
    return { title: '自动执行中', body: `你定策略, 小人自动干活。当前策略是「${state.activeStrategyTitle}」, 事故出现时会暂停等你拍板。` };
}

function textStyle(size, color, lineSpacing = 0) {
    return { fontFamily: 'Arial', fontSize: `${size}px`, color, lineSpacing };
}

function plainRow(label, value) {
    return `<div class="stat-row"><span>${label}</span><span>${value}</span><b></b></div>`;
}

function statRow(label, value, max = 100, suffix = `${value}/${max}`) {
    const safeValue = Math.min(Math.max(value, 0), max);
    const percent = Math.round((safeValue / max) * 100);
    const tone = percent >= 65 ? 'good' : percent >= 35 ? 'warn' : 'bad';
    return `<div class="stat-row"><span>${label}</span><div class="meter ${tone}"><span style="width:${percent}%"></span></div><b>${suffix}</b></div>`;
}

function exposeDebugState() {
    const isDevHost = ['localhost', '127.0.0.1', ''].includes(window.location.hostname);
    if (!isDevHost && !window.location.search.includes('debug=1')) {
        return;
    }
    window.__gameDebug = {
        getState: () => {
            const state = simulation.getState();
            return {
                week: state.week,
                maxWeeks: state.maxWeeks,
                coreStateCount: Object.keys(state.coreStates).length,
                coreStates: state.coreStates,
                cash: state.coreStates.cash,
                progress: state.coreStates.progress,
                quality: state.coreStates.quality,
                bugs: state.coreStates.bugs,
                debt: state.coreStates.debt,
                morale: state.coreStates.morale,
                hype: state.coreStates.hype,
                reputation: state.reputation,
                activeStrategyId: state.activeStrategyId,
                activeStrategyTitle: state.activeStrategyTitle,
                autoStep: state.autoStep,
                autoPaused,
                promiseCount: state.promises.length,
                keptPromiseCount: state.promises.filter((item) => item.kept).length,
                sacrificeCount: state.sacrifices.length,
                legacyCount: state.legacy.length,
                runFacts: state.runFacts,
                runFactCount: state.runFacts.length,
                employeeCount: state.employees.length,
                employeeTasks: state.employees.map((employee) => employee.task),
                memoryLines: state.memoryLog,
                pendingEventTitle: state.pendingEvent ? state.pendingEvent.title : null,
                outcomeTitle: state.outcome ? state.outcome.title : null,
                outcomeKind: state.outcome ? state.outcome.kind : null,
                outcome: state.outcome,
                storefrontTraceCount: state.outcome && state.outcome.storefront ? state.outcome.storefront.traces.length : 0,
                memoryChainCount: state.outcome ? state.outcome.memories.length : 0,
                timelineCount: state.outcome ? state.outcome.timeline.length : 0,
                outcomeShown: Boolean(state.outcome)
            };
        },
        chooseTask: (id) => {
            simulation.chooseTask(id);
            refreshUi();
        },
        chooseStrategy: (id) => {
            simulation.chooseStrategy(id);
            refreshUi();
        },
        advanceAutoWeek: () => {
            simulation.advanceAutoWeek();
            refreshUi();
        },
        chooseEvent: (id) => {
            simulation.chooseEvent(id);
            refreshUi();
        },
        forceOutcome: (kind) => {
            simulation.debugForceOutcome(kind);
            refreshUi();
        }
    };
}

function firstSource(outcome) {
    return outcome.sourceFactIds && outcome.sourceFactIds.length > 0 ? outcome.sourceFactIds[0] : '';
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
