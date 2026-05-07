// Phaser prototype: a humorous game-studio worker simulator.
const config = {
    type: Phaser.AUTO,
    width: 960,
    height: 640,
    parent: 'game-container',
    backgroundColor: '#161820',
    fps: { target: 60 },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: {
        preload,
        create,
        update
    }
};

const game = new Phaser.Game(config);

const stats = {
    day: 1,
    hour: 9,
    money: 120,
    code: 0,
    bugs: 0,
    joy: 72,
    fatigue: 18,
    dignity: 65,
    reputation: 10,
    projectProgress: 0,
    maxDays: 15
};

const actions = [
    {
        key: 'ONE',
        label: '1 Code',
        title: '写功能',
        detail: '把咖啡变成代码, 顺手引入两个宇宙级边界条件。',
        cost: { fatigue: 10, joy: -5, dignity: -2, code: 15, bugs: 3, progress: 13 }
    },
    {
        key: 'TWO',
        label: '2 Fix',
        title: '修 Bug',
        detail: '修掉旧 Bug, 生成更有资历的新 Bug。',
        cost: { fatigue: 8, joy: -4, dignity: 1, code: 3, bugs: -10, progress: 5 }
    },
    {
        key: 'THREE',
        label: '3 Pitch',
        title: '忽悠投资',
        detail: '把待办事项称为元宇宙级路线图。',
        cost: { fatigue: 6, joy: -2, dignity: -5, money: 55, reputation: 8, bugs: 1 }
    },
    {
        key: 'FOUR',
        label: '4 Nap',
        title: '工位摸鱼',
        detail: '在需求文档后面打开一个像素级小窗。',
        cost: { fatigue: -22, joy: 15, dignity: 3, reputation: -2, progress: -3 }
    }
];

const events = [
    {
        text: '老板说: 这个改动很小, 只是把 2D 游戏改成开放世界。',
        apply: () => ({ fatigue: 8, joy: -8, bugs: 4 })
    },
    {
        text: '发行商喜欢你的 Demo, 但希望它同时更轻松、更硬核、更免费、更赚钱。',
        apply: () => ({ money: 35, dignity: -4, reputation: 4 })
    },
    {
        text: '程序员把变量命名为 finalFinalRealFinal, 全组肃然起敬。',
        apply: () => ({ joy: 6, bugs: 2, code: 4 })
    },
    {
        text: '玩家测试反馈: 很好玩, 但是我不想玩。策划陷入沉思。',
        apply: () => ({ joy: -6, reputation: 2, progress: 2 })
    },
    {
        text: '你用一杯便利店咖啡换来三小时幻觉生产力。',
        apply: () => ({ fatigue: 12, code: 10, money: -12, progress: 8 })
    },
    {
        text: '团队会议取消了。大家第一次听见空调的声音。',
        apply: () => ({ fatigue: -10, joy: 8, progress: 3 })
    }
];

let ui = {};
let keys = {};
let worker;
let moodBubble;
let outcomeShown = false;

function preload() {
}

function create() {
    createTextures(this);
    drawOffice(this);

    worker = this.add.sprite(190, 420, 'worker');
    worker.setScale(2);

    moodBubble = this.add.text(190, 330, '今天也要把梦想拆成 Jira 子任务', {
        fontFamily: 'Arial',
        fontSize: '16px',
        color: '#f7f0d6',
        align: 'center',
        wordWrap: { width: 250 }
    }).setOrigin(0.5);

    this.tweens.add({
        targets: worker,
        y: 425,
        duration: 900,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
    });

    ui.title = this.add.text(32, 24, '打工游戏开发工作室: 今天也是被排期牵着走的一天', {
        fontFamily: 'Arial',
        fontSize: '24px',
        color: '#f8f3df'
    });

    ui.stats = this.add.text(32, 72, '', {
        fontFamily: 'Arial',
        fontSize: '16px',
        color: '#d7def2',
        lineSpacing: 8
    });

    ui.project = this.add.text(500, 84, '', {
        fontFamily: 'Arial',
        fontSize: '17px',
        color: '#eef4ff',
        lineSpacing: 8,
        wordWrap: { width: 410 }
    });

    ui.log = this.add.text(500, 240, '', {
        fontFamily: 'Arial',
        fontSize: '16px',
        color: '#f2d29b',
        lineSpacing: 7,
        wordWrap: { width: 410 }
    });

    ui.actions = [];
    actions.forEach((action, index) => {
        const y = 500 + index * 34;
        const text = this.add.text(46, y, `${action.label}: ${action.title} - ${action.detail}`, {
            fontFamily: 'Arial',
            fontSize: '15px',
            color: '#f5f7fb',
            backgroundColor: '#293042',
            padding: { x: 10, y: 5 },
            fixedWidth: 430
        });
        ui.actions.push(text);
        keys[action.key] = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes[action.key]);
    });

    ui.restart = this.add.text(500, 560, 'R: 重新开档 | 目标: 15 天内把游戏做出来, 同时尽量保留一点人样', {
        fontFamily: 'Arial',
        fontSize: '15px',
        color: '#b9c7df'
    });
    keys.R = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R);

    logMessage('你租下半间办公室, 招牌写着"独立游戏", 工位写着"独立承担"。');
    refreshUi();
}

function update() {
    if (Phaser.Input.Keyboard.JustDown(keys.R)) {
        resetGame();
        return;
    }

    if (outcomeShown) {
        return;
    }

    actions.forEach((action) => {
        if (Phaser.Input.Keyboard.JustDown(keys[action.key])) {
            takeAction(this, action);
        }
    });
}

function createTextures(scene) {
    const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
    graphics.fillStyle(0x3f8cff, 1);
    graphics.fillRoundedRect(10, 0, 28, 34, 8);
    graphics.fillStyle(0xf4c27a, 1);
    graphics.fillCircle(24, -6, 12);
    graphics.fillStyle(0x252a38, 1);
    graphics.fillRect(12, 34, 10, 20);
    graphics.fillRect(26, 34, 10, 20);
    graphics.fillStyle(0xffe063, 1);
    graphics.fillRect(8, 10, 32, 8);
    graphics.generateTexture('worker', 48, 58);
    graphics.destroy();
}

function drawOffice(scene) {
    scene.add.rectangle(480, 320, 960, 640, 0x161820);
    scene.add.rectangle(480, 466, 960, 150, 0x202431);
    scene.add.rectangle(180, 454, 250, 24, 0x66513f);
    scene.add.rectangle(180, 438, 190, 20, 0x2c3446);
    scene.add.rectangle(180, 432, 160, 8, 0x8fd3ff);
    scene.add.rectangle(306, 398, 42, 112, 0x33394a);
    scene.add.rectangle(684, 166, 370, 136, 0x202636).setStrokeStyle(2, 0x46516c);
    scene.add.text(520, 120, '白板: 伟大路线图', {
        fontFamily: 'Arial',
        fontSize: '18px',
        color: '#f8f3df'
    });
    scene.add.text(526, 154, '- 今天做完核心玩法\n- 明天融资\n- 后天成为行业灯塔\n- 大后天补昨天的 Bug', {
        fontFamily: 'Arial',
        fontSize: '15px',
        color: '#bfc9dc',
        lineSpacing: 7
    });
}

function takeAction(scene, action) {
    applyDelta(action.cost);
    stats.hour += 2;
    animateWorker(scene, action.key);
    logMessage(`${timeLabel()} ${action.title}: ${action.detail}`);

    if (Phaser.Math.Between(1, 100) <= 45) {
        const event = Phaser.Utils.Array.GetRandom(events);
        applyDelta(event.apply());
        logMessage(event.text);
    }

    if (stats.hour >= 21) {
        endDay();
    }

    clampStats();
    refreshUi();
    checkOutcome();
}

function animateWorker(scene, key) {
    const tintByAction = {
        ONE: 0x77c5ff,
        TWO: 0xff9a6e,
        THREE: 0xffe66d,
        FOUR: 0xa2ff9e
    };
    worker.setTint(tintByAction[key]);
    scene.time.delayedCall(260, () => worker.clearTint());
    scene.tweens.add({
        targets: worker,
        angle: key === 'FOUR' ? -8 : 8,
        duration: 120,
        yoyo: true,
        repeat: 1
    });
}

function endDay() {
    const bugTax = Math.max(0, stats.bugs - 18);
    stats.money -= 28;
    stats.fatigue += 12;
    stats.joy -= 4;
    stats.projectProgress -= Math.floor(bugTax / 2);
    stats.hour = 9;
    stats.day += 1;

    logMessage(`第 ${stats.day - 1} 天结束: 房租和外卖扣 28, Bug 债务扣 ${Math.floor(bugTax / 2)} 进度。`);

    if (stats.fatigue > 82) {
        stats.dignity -= 8;
        stats.joy -= 8;
        logMessage('过劳警报: 你盯着编译进度条, 觉得它比人生更有方向。');
    }
}

function checkOutcome() {
    if (stats.projectProgress >= 100) {
        const ending = stats.dignity >= 35 && stats.joy >= 25
            ? '游戏上线了。玩家说"有点意思", 你说"那就值了", 然后打开下一版排期。'
            : '游戏上线了。下载量不错, 但你已经能用眼神识别需求变更的脚步声。';
        showOutcome(`小有成就`, ending);
    } else if (stats.money <= 0) {
        showOutcome('现金流断裂', '工作室倒了, 但你获得一项新技能: 把失败包装成创业复盘。');
    } else if (stats.dignity <= 0 || stats.joy <= 0) {
        showOutcome('精神离职', '你还坐在工位上, 但灵魂已经提交了离职申请。');
    } else if (stats.day > stats.maxDays) {
        showOutcome('延期发布', '第 15 天过去了, 项目还差一点点。所谓一点点, 指一个完整游戏。');
    }
}

function showOutcome(title, body) {
    outcomeShown = true;
    logMessage(`${title}: ${body}`);
    moodBubble.setText('结局达成: ' + title);
    ui.restart.setText('R: 再开一局, 继续证明做游戏也是打工');
    refreshUi();
}

function resetGame() {
    Object.assign(stats, {
        day: 1,
        hour: 9,
        money: 120,
        code: 0,
        bugs: 0,
        joy: 72,
        fatigue: 18,
        dignity: 65,
        reputation: 10,
        projectProgress: 0,
        maxDays: 15
    });
    outcomeShown = false;
    ui.log.setData('lines', []);
    moodBubble.setText('今天也要把梦想拆成 Jira 子任务');
    logMessage('新档开始: 你再次相信这次排期会比较健康。');
    refreshUi();
}

function applyDelta(delta) {
    Object.keys(delta).forEach((key) => {
        if (key === 'progress') {
            stats.projectProgress += delta[key];
        } else {
            stats[key] += delta[key];
        }
    });
}

function clampStats() {
    stats.money = Math.round(stats.money);
    stats.code = Math.max(0, Math.round(stats.code));
    stats.bugs = Math.max(0, Math.round(stats.bugs));
    stats.joy = Phaser.Math.Clamp(Math.round(stats.joy), 0, 100);
    stats.fatigue = Phaser.Math.Clamp(Math.round(stats.fatigue), 0, 100);
    stats.dignity = Phaser.Math.Clamp(Math.round(stats.dignity), 0, 100);
    stats.reputation = Phaser.Math.Clamp(Math.round(stats.reputation), 0, 100);
    stats.projectProgress = Phaser.Math.Clamp(Math.round(stats.projectProgress), 0, 120);
}

function refreshUi() {
    ui.stats.setText([
        `第 ${stats.day}/${stats.maxDays} 天  ${String(stats.hour).padStart(2, '0')}:00`,
        `现金: ${stats.money}`,
        `代码量: ${stats.code}`,
        `Bug: ${stats.bugs}`,
        `快乐: ${bar(stats.joy)}`,
        `疲劳: ${bar(stats.fatigue)}`,
        `尊严: ${bar(stats.dignity)}`,
        `口碑: ${bar(stats.reputation)}`
    ]);

    ui.project.setText([
        `项目: 工位求生模拟器`,
        `进度: ${bar(stats.projectProgress, 100)}`,
        `核心循环: 接活 -> 熬夜 -> 修 Bug -> 交付 -> 继续接活`,
        `失败条件: 没钱、没快乐、没尊严、或排期超过 15 天`
    ]);

    const pressure = stats.fatigue + stats.bugs - stats.joy;
    if (!outcomeShown) {
        if (pressure > 85) {
            moodBubble.setText('我不是热爱游戏, 我是被需求热爱。');
        } else if (stats.projectProgress > 70) {
            moodBubble.setText('快完成了, 这句话通常最危险。');
        } else if (stats.money < 50) {
            moodBubble.setText('梦想很贵, 账户余额很幽默。');
        } else {
            moodBubble.setText('今天也要把梦想拆成 Jira 子任务');
        }
    }
}

function logMessage(message) {
    const lines = ui.log && ui.log.getData('lines') ? ui.log.getData('lines') : [];
    lines.unshift(message);
    const trimmed = lines.slice(0, 8);
    if (ui.log) {
        ui.log.setData('lines', trimmed);
        ui.log.setText(trimmed.join('\n\n'));
    }
}

function bar(value, max = 100) {
    const slots = 12;
    const filled = Phaser.Math.Clamp(Math.round((value / max) * slots), 0, slots);
    return `${'#'.repeat(filled)}${'-'.repeat(slots - filled)} ${value}/${max}`;
}

function timeLabel() {
    return `D${stats.day} ${String(stats.hour).padStart(2, '0')}:00`;
}
