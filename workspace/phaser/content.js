(function attachContent(global) {
    const MAX_WEEKS = 8;

    const initialCoreStates = {
        cash: 140,
        progress: 0,
        quality: 36,
        bugs: 8,
        debt: 12,
        morale: 66,
        hype: 18
    };

    const employeeTemplates = [
        { id: 'engineer', name: '程序', role: '功能', mood: '等需求冻结', task: '待命', tint: 0x7fc8ff },
        { id: 'artist', name: '美术', role: '表现', mood: '盯着像素格', task: '待命', tint: 0xffd37f },
        { id: 'designer', name: '策划', role: '体验', mood: '在白板旁徘徊', task: '待命', tint: 0x9dffb1 },
        { id: 'qa', name: '测试', role: '风险', mood: '已经闻到 Bug', task: '待命', tint: 0xff9bd2 }
    ];

    const taskCards = [
        {
            id: 'rush',
            title: '赶进度',
            detail: '把版本堆出来, 测试和睡眠下周再说。',
            tone: 'pace',
            task: '加班冲刺',
            mood: '加班中',
            effects: ['进度大涨', 'Bug 增加', '士气下降'],
            memory: '老板牺牲测试和休息换取进度。',
            delta: { cash: -8, progress: 18, quality: -2, bugs: 7, debt: 8, morale: -8, hype: 2 },
            sacrifice: '牺牲测试和休息换取进度'
        },
        {
            id: 'polish',
            title: '打磨质量',
            detail: '砍掉花活, 把手感、Bug 和可读性补回来。',
            tone: 'quality',
            task: '测试打磨',
            mood: 'Bug 在减少',
            effects: ['质量上涨', 'Bug 下降', '现金下降'],
            memory: '老板放慢进度, 把一部分时间还给质量。',
            delta: { cash: -12, progress: 9, quality: 13, bugs: -8, debt: -5, morale: -1, hype: -1 }
        },
        {
            id: 'promise',
            title: '公开承诺',
            detail: '告诉玩家新版本会有更大的梦想, 先把期待拉起来。',
            tone: 'promise',
            task: '做 Demo 和宣发',
            mood: '白板变长了',
            effects: ['现金回流', '期待上涨', '债务增加'],
            memory: '老板公开承诺了新卖点, 团队把它记在白板上。',
            delta: { cash: 10, progress: 5, quality: -1, bugs: 2, debt: 7, morale: -3, hype: 16 },
            promise: '承诺给玩家一个更完整的上线版本'
        },
        {
            id: 'rest',
            title: '兑现休整',
            detail: '补测试、补休息、补文档, 把承诺还给团队一部分。',
            tone: 'rest',
            task: '休整复盘',
            mood: '终于能喘气',
            effects: ['士气上涨', '技术债下降', '进度很少'],
            memory: '老板兑现了一次休整, 团队记住了这件事。',
            delta: { cash: -10, progress: 5, quality: 5, bugs: -5, debt: -8, morale: 14, hype: -2 },
            keepsPromise: true
        }
    ];

    const strategyCards = [
        {
            id: 'balanced',
            title: '稳扎稳打',
            detail: '按项目短板自动安排任务, 避免单一数值失控。',
            tone: 'balanced',
            bias: { rush: 1, polish: 1, promise: 1, rest: 1 },
            rules: [
                { when: { debtAbove: 45 }, task: 'polish' },
                { when: { moraleBelow: 42 }, task: 'rest' },
                { when: { promiseOpen: true }, task: 'rest' },
                { when: { progressBelowWeekPace: true }, task: 'rush' }
            ],
            fallback: 'polish',
            summary: '小人会优先补最危险的短板。'
        },
        {
            id: 'sprint',
            title: '死亡冲刺',
            detail: '优先进度, 让版本先能上线, 后果以后再说。',
            tone: 'pace',
            bias: { rush: 5, polish: 1, promise: 1, rest: 0 },
            rules: [
                { when: { moraleBelow: 28 }, task: 'rest' },
                { when: { debtAbove: 70 }, task: 'polish' }
            ],
            fallback: 'rush',
            summary: '小人会主动加班冲刺, 但技术债和士气风险更高。'
        },
        {
            id: 'quality',
            title: '口碑优先',
            detail: '优先打磨质量和压 Bug, 宁可慢一点上线。',
            tone: 'quality',
            bias: { rush: 1, polish: 5, promise: 0, rest: 1 },
            rules: [
                { when: { progressAbove: 82, qualityBelow: 72 }, task: 'polish' },
                { when: { moraleBelow: 35 }, task: 'rest' }
            ],
            fallback: 'polish',
            summary: '小人会更常测试、打磨和偿还技术债。'
        },
        {
            id: 'community',
            title: '社区造势',
            detail: '主动承诺和宣发换资源, 让期待变成压力燃料。',
            tone: 'promise',
            bias: { rush: 1, polish: 1, promise: 4, rest: 1 },
            rules: [
                { when: { hypeAbove: 66, qualityBelow: 58 }, task: 'polish' },
                { when: { promiseOpen: true }, task: 'rest' }
            ],
            fallback: 'promise',
            summary: '小人会做 Demo、宣发和承诺, 也更容易背上期待。'
        },
        {
            id: 'tech',
            title: '还债重构',
            detail: '先处理技术债和 Bug, 避免上线前集中爆炸。',
            tone: 'rest',
            bias: { rush: 0, polish: 4, promise: 0, rest: 3 },
            rules: [
                { when: { debtAbove: 28 }, task: 'polish' },
                { when: { moraleBelow: 45 }, task: 'rest' },
                { when: { progressBelowWeekPace: true }, task: 'rush' }
            ],
            fallback: 'polish',
            summary: '小人会自动修补底层问题, 进度会比较保守。'
        },
        {
            id: 'survival',
            title: '现金续命',
            detail: '现金危险时会多接曝光和承诺, 尽量让公司先活着。',
            tone: 'survival',
            bias: { rush: 2, polish: 0, promise: 4, rest: 0 },
            rules: [
                { when: { cashBelow: 54 }, task: 'promise' },
                { when: { moraleBelow: 24 }, task: 'rest' },
                { when: { progressAbove: 82 }, task: 'rush' }
            ],
            fallback: 'promise',
            summary: '小人会把现金流放在体面前面。'
        }
    ];

    const employeeMoodsByTask = {
        rush: ['需求冻结吧', '先别加特效', '拆小一点', '风险写满了'],
        polish: ['少一点崩溃', '手感回来了', '节奏稳住', 'Bug 在减少'],
        promise: ['又要加功能', '素材要重排', '范围变大了', '测试表变长'],
        rest: ['终于能喘气', '补休整顿', '复盘一下', '风险下降']
    };

    const eventDeck = [
        {
            week: 2,
            trigger: 'publisher-demo',
            title: '发行方临时要一个演示版本',
            body: '这能换来曝光, 也会打断本周节奏。',
            choices: [
                {
                    id: 'demo',
                    title: '做演示',
                    delta: { cash: 12, progress: 4, bugs: 3, debt: 5, hype: 10, morale: -3 },
                    memory: '团队做了临时演示, 热度来了, 债也来了。',
                    legacy: '临时 Demo 换来曝光, 也把返工留进项目。'
                },
                {
                    id: 'focus',
                    title: '拒绝插单',
                    delta: { cash: -4, quality: 5, bugs: -3, hype: -4, morale: 4 },
                    memory: '老板拒绝插单, 这周保住了开发节奏。',
                    legacy: '拒绝插单让项目少偏航一次。'
                }
            ]
        },
        {
            week: 4,
            trigger: 'bug-risk',
            title: '测试说存档偶尔会坏',
            body: '修它会慢, 不修它可能跟着上线。',
            choices: [
                {
                    id: 'fix-save',
                    title: '停下来修',
                    delta: { cash: -8, progress: -3, quality: 8, bugs: -10, morale: 3 },
                    memory: '团队停下来修存档, 上线风险少了一块。',
                    legacy: '存档问题在上线前被拦住。'
                },
                {
                    id: 'ship-risk',
                    title: '先记已知问题',
                    delta: { progress: 8, bugs: 8, debt: 5, morale: -5 },
                    memory: '存档 Bug 被写进已知问题, 大家假装没看见。',
                    legacy: '一个会毁档的已知问题被带到上线边缘。'
                }
            ]
        },
        {
            week: 6,
            trigger: 'hype-pressure',
            title: '玩家社区开始催上线日期',
            body: '可以给日期稳住期待, 也可以继续保持沉默。',
            choices: [
                {
                    id: 'date',
                    title: '宣布上线周',
                    delta: { cash: 8, hype: 12, debt: 6, morale: -4 },
                    memory: '老板宣布上线周, 每个人都听见倒计时开始响。',
                    legacy: '上线日期把团队和玩家都绑上了倒计时。'
                },
                {
                    id: 'silence',
                    title: '只发开发日志',
                    delta: { quality: 5, bugs: -4, hype: -2, morale: 4 },
                    memory: '团队只发开发日志, 少一点热度, 多一点实情。',
                    legacy: '开发日志保住了项目诚实度。'
                }
            ]
        }
    ];

    const resultTemplates = {
        titles: {
            launch: '《加班奇谭: 能跑就行版》',
            deadline: '《加班奇谭: 压线提交版》',
            collapse: '项目取消页: 公司先倒了',
            breakup: '项目冻结页: 团队散了'
        },
        tags: {
            highQuality: '意外感人',
            highBugs: '优化灾难',
            highDebt: '祖传代码',
            highHype: '宣传过热',
            lowMorale: '工位灵异',
            deadline: '压线上线',
            collapse: '项目取消',
            breakup: '团队散伙'
        },
        comments: {
            quality: '第三章像有人凌晨四点边哭边做, 但它居然是全作最真诚的地方。',
            bugs: '我不知道主角为什么会倒着进门, 但补丁说明说这不是特色。',
            hype: '商店页看起来像年度大作, 玩起来像内部演示忘了删。',
            debt: '每个菜单都像从不同年代挖出来的, 邪门但能点。',
            morale: '有些关卡像是在向某个已经离职的人道歉。',
            balanced: '这游戏不完美, 但能看出团队真的把几处伤口缝上了。'
        },
        updateNotes: {
            bugs: '1.0.3 修复了若干会让角色倒着进门的问题。',
            debt: '1.0.4 重写了一个没人敢承认存在的结算按钮。',
            hype: '1.0.5 下调了宣传图里不存在的功能占比。',
            morale: '1.0.6 鸣谢名单加入了上线前夜仍在线的人。',
            quality: '1.0.7 微调了最像完整游戏的那一章。'
        },
        crisisLabels: {
            publisherDemo: '发行演示夜',
            bugRisk: '存档事故周',
            hypePressure: '上线倒计时周',
            sprint: '死亡冲刺周',
            collapse: '账本归零日',
            breakup: '简历 final_final 日'
        },
        relationshipTemplates: [
            '程序和测试形成了临时救火默契: 一个先把门堵上, 一个负责告诉大家哪里还在漏水。',
            '美术和策划开始互相替对方收拾范围变化, 白板上的箭头越来越像案发现场。',
            '测试更常替程序挡临时需求, 代价是测试表变得像遗书。',
            '策划把锅拆小, 美术把锅画圆, 两个人暂时达成了奇怪和平。'
        ]
    };

    global.CompanyGameContent = {
        MAX_WEEKS,
        initialCoreStates,
        employeeTemplates,
        taskCards,
        strategyCards,
        employeeMoodsByTask,
        eventDeck,
        resultTemplates
    };
})(window);
