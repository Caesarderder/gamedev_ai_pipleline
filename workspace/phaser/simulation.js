(function attachSimulation(global) {
    const content = global.CompanyGameContent;

    if (!content) {
        throw new Error('CompanyGameContent must load before simulation.js');
    }

    const {
        MAX_WEEKS,
        initialCoreStates,
        employeeTemplates,
        taskCards,
        strategyCards,
        employeeMoodsByTask,
        eventDeck,
        resultTemplates
    } = content;

    function createSimulation() {
        let state = buildInitialState();

        function chooseTask(taskId) {
            if (state.outcome || state.pendingEvent) {
                return snapshot();
            }
            const task = taskCards.find((item) => item.id === taskId);
            if (!task) {
                throw new Error(`Unknown task card: ${taskId}`);
            }
            applyTask(task, '老板临时改派');
            return snapshot();
        }

        function chooseStrategy(strategyId) {
            if (state.outcome) {
                return snapshot();
            }
            const strategy = strategyCards.find((item) => item.id === strategyId);
            if (!strategy) {
                throw new Error(`Unknown strategy: ${strategyId}`);
            }
            state.activeStrategyId = strategy.id;
            state.lastResult = `切换策略「${strategy.title}」: ${strategy.summary}`;
            log(`老板定下「${strategy.title}」策略: ${strategy.summary}`);
            return snapshot();
        }

        function advanceAutoWeek() {
            if (state.outcome || state.pendingEvent) {
                return snapshot();
            }
            const strategy = getActiveStrategy();
            const task = chooseTaskForStrategy(strategy);
            applyTask(task, `策略「${strategy.title}」自动安排`);
            return snapshot();
        }

        function applyTask(task, source) {
            applyDelta(task.delta);
            state.lastTaskId = task.id;
            state.lastResult = `第 ${state.week} 周 ${source}「${task.title}」: ${task.memory}`;
            setEmployeeWork(task);
            log(`第 ${state.week} 周 ${source}「${task.title}」: ${task.memory}`);
            const taskFact = recordFact('task', {
                title: task.title,
                text: task.memory,
                taskId: task.id,
                tone: task.tone,
                source,
                employeeIds: employeesForTask(task.id)
            });
            if (task.id === 'rush' || task.id === 'promise') {
                recordFact('crisis', {
                    title: task.id === 'rush' ? resultTemplates.crisisLabels.sprint : '承诺膨胀周',
                    text: task.memory,
                    sourceTaskId: task.id,
                    employeeIds: employeesForTask(task.id)
                }, taskFact.traceId);
            }
            recordRelationshipFact(task, taskFact.traceId);
            if (task.promise) {
                state.promises.unshift({ text: task.promise, kept: false });
            }
            if (task.sacrifice) {
                state.sacrifices.unshift(task.sacrifice);
            }
            if (task.keepsPromise) {
                keepPromise();
            }
            state.pendingEvent = nextEventForWeek(state.week);
            if (!state.pendingEvent) {
                closeWeek();
            }
        }

        function chooseEvent(choiceId) {
            if (!state.pendingEvent || state.outcome) {
                return snapshot();
            }
            const event = state.pendingEvent;
            const choice = state.pendingEvent.choices.find((item) => item.id === choiceId);
            if (!choice) {
                throw new Error(`Unknown event choice: ${choiceId}`);
            }
            applyDelta(choice.delta);
            state.legacy.unshift(choice.legacy);
            state.lastResult = `事件决策「${choice.title}」: ${choice.memory}`;
            log(`事件 ${event.title}: ${choice.memory}`);
            const eventFact = recordFact('event', {
                title: event.title,
                text: choice.memory,
                choiceId: choice.id,
                legacy: choice.legacy,
                trigger: event.trigger,
                employeeIds: employeesForEvent(event.trigger)
            });
            recordFact('crisis', {
                title: crisisTitleForEvent(event.trigger),
                text: choice.memory,
                sourceEventId: event.trigger,
                employeeIds: employeesForEvent(event.trigger)
            }, eventFact.traceId);
            state.pendingEvent = null;
            closeWeek();
            return snapshot();
        }

        function restart() {
            state = buildInitialState();
            return snapshot();
        }

        function debugForceOutcome(kind) {
            if (state.outcome) {
                return snapshot();
            }
            const titles = {
                launch: '游戏上线',
                deadline: '压线上线',
                collapse: '公司倒闭',
                breakup: '团队散伙'
            };
            const bodies = {
                launch: '测试直接触发上线结算。',
                deadline: '测试直接触发压线结算。',
                collapse: '测试直接触发倒闭结算。',
                breakup: '测试直接触发散伙结算。'
            };
            if (!titles[kind]) {
                throw new Error(`Unknown outcome kind: ${kind}`);
            }
            const fact = recordFact(kind, {
                title: titles[kind],
                text: bodies[kind],
                employeeIds: ['engineer', 'artist', 'designer', 'qa']
            });
            setOutcome(kind, titles[kind], bodies[kind], [fact.id]);
            return snapshot();
        }

        function getActiveStrategy() {
            return strategyCards.find((item) => item.id === state.activeStrategyId) || strategyCards[0];
        }

        function chooseTaskForStrategy(strategy) {
            const rule = strategy.rules.find((item) => matchesRule(item.when));
            if (rule) {
                return getTask(rule.task);
            }
            const weighted = [];
            Object.keys(strategy.bias).forEach((taskId) => {
                for (let count = 0; count < strategy.bias[taskId]; count += 1) {
                    weighted.push(taskId);
                }
            });
            const index = (state.week + state.autoStep + state.memoryLog.length) % weighted.length;
            return getTask(weighted[index] || strategy.fallback);
        }

        function matchesRule(rule) {
            const states = state.coreStates;
            if (rule.cashBelow !== undefined && states.cash >= rule.cashBelow) return false;
            if (rule.moraleBelow !== undefined && states.morale >= rule.moraleBelow) return false;
            if (rule.debtAbove !== undefined && states.debt <= rule.debtAbove) return false;
            if (rule.hypeAbove !== undefined && states.hype <= rule.hypeAbove) return false;
            if (rule.qualityBelow !== undefined && states.quality >= rule.qualityBelow) return false;
            if (rule.progressAbove !== undefined && states.progress <= rule.progressAbove) return false;
            if (rule.promiseOpen && !state.promises.some((item) => !item.kept)) return false;
            if (rule.progressBelowWeekPace && states.progress >= state.week * 13) return false;
            return true;
        }

        function getTask(taskId) {
            return taskCards.find((item) => item.id === taskId) || taskCards[0];
        }

        function closeWeek() {
            state.autoStep += 1;
            applyWeeklyPressure();
            clampState();
            resolveOutcome();
            if (!state.outcome) {
                state.week += 1;
            }
        }

        function applyWeeklyPressure() {
            const debtTax = state.coreStates.debt > 55 ? Math.floor((state.coreStates.debt - 50) / 7) : 0;
            applyDelta({ cash: -14, bugs: debtTax, progress: -Math.floor(debtTax / 2) });
            if (debtTax > 0) {
                log(`技术债反噬: 本周多出 ${debtTax} 个返工点。`);
                recordFact('debt-tax', {
                    title: '技术债反噬',
                    text: `本周多出 ${debtTax} 个返工点。`,
                    amount: debtTax,
                    employeeIds: ['engineer', 'qa']
                });
            }
        }

        function resolveOutcome() {
            const states = state.coreStates;
            if (states.cash <= 0) {
                const fact = recordFact('collapse', {
                    title: resultTemplates.crisisLabels.collapse,
                    text: '现金流先撑不住了。账本上最后一行写着: 梦想也要交房租。',
                    employeeIds: ['designer', 'qa']
                });
                setOutcome('collapse', '公司倒闭', '现金流先撑不住了。账本上最后一行写着: 梦想也要交房租。', [fact.id]);
                return;
            }
            if (states.morale <= 0) {
                const fact = recordFact('breakup', {
                    title: resultTemplates.crisisLabels.breakup,
                    text: '员工还在工位上, 但每个人都开始把简历命名为 final_final。',
                    employeeIds: ['engineer', 'artist', 'designer', 'qa']
                });
                setOutcome('breakup', '团队散伙', '员工还在工位上, 但每个人都开始把简历命名为 final_final。', [fact.id]);
                return;
            }
            if (states.progress >= 100) {
                setLaunchOutcome();
                return;
            }
            if (state.week >= MAX_WEEKS) {
                setLaunchOutcome();
            }
        }

        function setLaunchOutcome() {
            const states = state.coreStates;
            const kept = state.promises.filter((item) => item.kept).length;
            const broken = state.promises.length - kept;
            const score = states.quality + state.reputation - states.bugs - Math.floor(states.debt / 2);
            const kind = states.progress >= 100 ? 'launch' : 'deadline';
            const title = kind === 'launch' ? '游戏上线' : '压线上线';
            const result = score >= 70 ? '口碑不错' : '上线了, 但遗留问题也上线了';
            const fact = recordFact(kind, {
                title,
                text: `${result}。兑现承诺 ${kept} 个, 背着承诺 ${broken} 个。项目遗产: ${legacySummary()}`,
                score,
                kept,
                broken,
                employeeIds: ['engineer', 'artist', 'designer', 'qa']
            });
            setOutcome(kind, title, fact.text, [fact.id]);
        }

        function setOutcome(kind, title, body, sourceFactIds = []) {
            const cause = {
                kind,
                title,
                body,
                traceId: `outcome-${kind}-${state.autoStep}`,
                sourceFactIds
            };
            state.outcome = buildOutcomeResult(state, cause);
            state.lastResult = `${title}: ${body}`;
            state.employees.forEach((employee) => {
                employee.task = '复盘';
                employee.mood = '记住这版';
            });
            log(`${title}: ${body}`);
        }

        function keepPromise() {
            const promise = state.promises.find((item) => !item.kept);
            if (!promise) {
                state.legacy.unshift('没有旧承诺可兑现, 但团队得到了一次喘息。');
                recordFact('promise', {
                    title: '空承诺复盘',
                    text: '没有旧承诺可兑现, 但团队得到了一次喘息。',
                    employeeIds: ['designer', 'qa']
                });
                return;
            }
            promise.kept = true;
            state.reputation += 4;
            state.coreStates.morale += 5;
            state.legacy.unshift(`兑现承诺: ${promise.text}`);
            recordFact('promise', {
                title: '兑现承诺',
                text: promise.text,
                employeeIds: ['designer', 'qa']
            });
        }

        function applyDelta(delta) {
            Object.keys(delta).forEach((key) => {
                if (key in state.coreStates) {
                    state.coreStates[key] += delta[key];
                } else if (key === 'reputation') {
                    state.reputation += delta[key];
                }
            });
        }

        function clampState() {
            Object.keys(state.coreStates).forEach((key) => {
                state.coreStates[key] = Math.round(state.coreStates[key]);
            });
            state.coreStates.cash = Math.max(Math.round(state.coreStates.cash), -99);
            state.coreStates.progress = clamp(state.coreStates.progress, 0, 120);
            state.coreStates.quality = clamp(state.coreStates.quality, 0, 100);
            state.coreStates.bugs = clamp(state.coreStates.bugs, 0, 99);
            state.coreStates.debt = clamp(state.coreStates.debt, 0, 99);
            state.coreStates.morale = clamp(state.coreStates.morale, 0, 100);
            state.coreStates.hype = clamp(state.coreStates.hype, 0, 100);
            state.reputation = clamp(Math.round(state.reputation), 0, 100);
        }

        function setEmployeeWork(task) {
            state.employees.forEach((employee) => {
                employee.task = task.task;
                employee.mood = task.mood;
            });
            if (employeeMoodsByTask[task.id]) {
                state.employees.forEach((employee, index) => {
                    employee.mood = employeeMoodsByTask[task.id][index] || task.mood;
                });
            }
        }

        function nextEventForWeek(week) {
            const event = eventDeck.find((item) => item.week === week);
            return event ? cloneEvent(event) : null;
        }

        function log(message) {
            state.memoryLog.unshift(message);
            state.memoryLog = state.memoryLog.slice(0, 12);
        }

        function legacySummary() {
            const facts = [...state.legacy.slice(0, 2), ...state.sacrifices.slice(0, 1)];
            return facts.length > 0 ? facts.join(' / ') : '这版至少证明团队还会复盘';
        }

        function recordRelationshipFact(task, sourceTraceId) {
            const relationIndex = Math.max(taskCards.findIndex((item) => item.id === task.id), 0) % resultTemplates.relationshipTemplates.length;
            const employeePairs = {
                rush: ['engineer', 'qa'],
                polish: ['artist', 'designer'],
                promise: ['artist', 'designer'],
                rest: ['designer', 'qa']
            };
            recordFact('relationship', {
                title: '临时关系痕迹',
                text: resultTemplates.relationshipTemplates[relationIndex],
                taskId: task.id,
                employeeIds: employeePairs[task.id] || ['engineer', 'qa']
            }, sourceTraceId);
        }

        function recordFact(type, payload, sourceTraceId = null) {
            const id = `fact-${String(state.nextFactNumber).padStart(3, '0')}`;
            state.nextFactNumber += 1;
            const fact = {
                id,
                traceId: `${type}-${id}`,
                type,
                week: state.week,
                title: payload.title,
                text: payload.text,
                employeeIds: payload.employeeIds || [],
                sourceTraceId,
                payload: { ...payload }
            };
            state.runFacts.push(fact);
            return fact;
        }

        function employeesForTask(taskId) {
            const map = {
                rush: ['engineer', 'qa'],
                polish: ['artist', 'qa'],
                promise: ['artist', 'designer'],
                rest: ['designer', 'qa']
            };
            return map[taskId] || ['engineer'];
        }

        function employeesForEvent(trigger) {
            const map = {
                'publisher-demo': ['artist', 'designer'],
                'bug-risk': ['engineer', 'qa'],
                'hype-pressure': ['designer', 'qa']
            };
            return map[trigger] || ['engineer', 'qa'];
        }

        function crisisTitleForEvent(trigger) {
            const map = {
                'publisher-demo': resultTemplates.crisisLabels.publisherDemo,
                'bug-risk': resultTemplates.crisisLabels.bugRisk,
                'hype-pressure': resultTemplates.crisisLabels.hypePressure
            };
            return map[trigger] || '临时危机周';
        }

        function snapshot() {
            return cloneState(state);
        }

        return {
            chooseTask,
            chooseEvent,
            restart,
            chooseStrategy,
            advanceAutoWeek,
            debugForceOutcome,
            getState: snapshot,
            getTaskCards: () => taskCards.map((item) => ({ ...item })),
            getStrategyCards: () => strategyCards.map((item) => ({ ...item })),
            getCoreStateKeys: () => Object.keys(initialCoreStates)
        };
    }

    function buildOutcomeResult(state, cause) {
        const kind = cause.kind;
        const isStorefront = kind === 'launch' || kind === 'deadline';
        const sourceFactIds = uniqueIds([
            ...cause.sourceFactIds,
            ...importantFactIds(state, kind)
        ]).slice(0, 5);
        const traces = buildResultTraces(state, kind, sourceFactIds);
        const memories = buildMemoryChains(state, sourceFactIds);
        const timeline = buildTimeline(state, traces, memories, sourceFactIds);
        const title = cause.title;
        const summary = cause.body;

        return {
            kind,
            traceId: cause.traceId,
            sourceFactIds,
            title,
            body: summary,
            headline: isStorefront ? resultTemplates.titles[kind] : title,
            summary,
            storefront: isStorefront ? buildStorefront(state, kind, traces) : null,
            resultPage: isStorefront ? null : buildCollapsePage(kind, title, summary, traces),
            memories,
            timeline,
            sections: [
                { id: 'result', title: isStorefront ? '成品商店页' : '项目结果页', traceId: cause.traceId, sourceFactIds },
                { id: 'memories', title: '员工与公司记忆', traceId: `memories-${cause.traceId}`, sourceFactIds: memories.flatMap((item) => item.sourceFactIds) },
                { id: 'timeline', title: '公司年表', traceId: `timeline-${cause.traceId}`, sourceFactIds: timeline.flatMap((item) => item.sourceFactIds) }
            ]
        };
    }

    function buildStorefront(state, kind, traces) {
        const states = state.coreStates;
        return {
            title: resultTemplates.titles[kind],
            subtitle: kind === 'deadline' ? '压线发售 / 第一版就像凌晨提交的作业' : '正式发售 / 能跑, 而且留下了证据',
            coverTone: coverToneForState(states),
            tags: tagsForState(states, kind),
            reviewSummary: reviewSummaryForState(states, kind),
            comments: commentsForState(states),
            updateNotes: updateNotesForState(states),
            traces
        };
    }

    function buildCollapsePage(kind, title, summary, traces) {
        return {
            title: resultTemplates.titles[kind] || title,
            subtitle: kind === 'collapse' ? '商店页还没填完, 账本先空了' : '商店页还没上线, 工位先安静了',
            summary,
            traces
        };
    }

    function buildResultTraces(state, kind, sourceFactIds) {
        const states = state.coreStates;
        const facts = state.runFacts;
        const fallback = sourceFactIds[0] || (facts[0] && facts[0].id);
        const candidates = [
            {
                traceId: 'trace-quality',
                label: states.quality >= 68 ? '少数真诚亮点' : '完成度断层',
                text: states.quality >= 68 ? '有一段内容被反复打磨到不像这家公司做的。' : '有些地方像被从周报里直接复制进了游戏。',
                sourceFactIds: [pickFactId(facts, ['task'], fallback)]
            },
            {
                traceId: 'trace-bugs',
                label: states.bugs >= 24 ? '事故遗留' : '救火成功',
                text: states.bugs >= 24 ? '玩家评论里反复提到离谱 Bug, 更新记录像事故清单。' : '几个最致命的问题被上线前拦住了。',
                sourceFactIds: [pickFactId(facts, ['event', 'debt-tax'], fallback)]
            },
            {
                traceId: 'trace-debt',
                label: states.debt >= 48 ? '祖传结构' : '勉强缝好',
                text: states.debt >= 48 ? '系统之间像临时焊在一起, 但居然能跑。' : '底层债务没有清零, 至少没在第一天爆炸。',
                sourceFactIds: [pickFactId(facts, ['debt-tax', 'task'], fallback)]
            },
            {
                traceId: 'trace-team',
                label: states.morale < 38 ? '疲惫署名' : '奇怪默契',
                text: states.morale < 38 ? '鸣谢名单像一份幸存者名单。' : '某些互相救场的痕迹留进了成品。',
                sourceFactIds: [pickFactId(facts, ['relationship'], fallback)]
            },
            {
                traceId: `trace-${kind}`,
                label: kind === 'launch' ? '正式上线' : kind === 'deadline' ? '压线提交' : kind === 'collapse' ? '项目取消' : '团队散伙',
                text: kind === 'launch' ? '它终于被摆上货架, 连伤疤也一起定价。' : kind === 'deadline' ? '它像一份刚从打印机里抢出来的答卷。' : '最终结果不是发售, 而是玩家能看见项目如何停在半路。',
                sourceFactIds: [pickFactId(facts, [kind], fallback)]
            }
        ];
        return candidates
            .filter((trace) => trace.sourceFactIds[0])
            .slice(0, kind === 'launch' || kind === 'deadline' ? 4 : 3);
    }

    function buildMemoryChains(state, sourceFactIds) {
        const facts = state.runFacts;
        const crisis = findFact(facts, ['crisis', 'event', 'debt-tax']) || facts[0];
        const relationship = findFact(facts, ['relationship']) || crisis || facts[0];
        return [
            {
                traceId: `memory-crisis-${crisis ? crisis.id : 'none'}`,
                type: 'crisis',
                title: crisis ? crisis.title : '没有留下足够危机记录',
                text: crisis ? `${employeeNames(state, crisis.employeeIds)}和「${crisis.title}」绑在了一起: ${crisis.text}` : '这局的危机还不够清晰。',
                sourceFactIds: crisis ? [crisis.id] : sourceFactIds.slice(0, 1)
            },
            {
                traceId: `memory-relationship-${relationship ? relationship.id : 'none'}`,
                type: 'relationship',
                title: '员工关系痕迹',
                text: relationship ? relationship.text : '员工之间还没形成可复述的关系。',
                sourceFactIds: relationship ? [relationship.id] : sourceFactIds.slice(0, 1)
            }
        ];
    }

    function buildTimeline(state, traces, memories, sourceFactIds) {
        const factsById = new Map(state.runFacts.map((fact) => [fact.id, fact]));
        const primaryTrace = traces[0] || null;
        const timelineIds = uniqueIds([
            ...(primaryTrace ? primaryTrace.sourceFactIds : []),
            ...memories.flatMap((item) => item.sourceFactIds),
            ...sourceFactIds
        ]).slice(0, 5);

        return timelineIds
            .map((id, index) => {
                const fact = factsById.get(id);
                if (!fact) return null;
                return {
                    traceId: `timeline-${fact.id}`,
                    week: fact.week,
                    title: `第 ${fact.week} 周: ${fact.title}`,
                    text: fact.text,
                    sourceFactIds: [fact.id],
                    explainsTraceId: index === 0 && primaryTrace ? primaryTrace.traceId : null
                };
            })
            .filter(Boolean);
    }

    function importantFactIds(state, kind) {
        const preferredTypes = kind === 'collapse' || kind === 'breakup'
            ? [kind, 'crisis', 'relationship', 'task']
            : [kind, 'event', 'crisis', 'relationship', 'task'];
        return preferredTypes
            .map((type) => pickFactId(state.runFacts, [type], null))
            .filter(Boolean);
    }

    function tagsForState(states, kind) {
        const tags = [];
        if (states.quality >= 68) tags.push(resultTemplates.tags.highQuality);
        if (states.bugs >= 22) tags.push(resultTemplates.tags.highBugs);
        if (states.debt >= 45) tags.push(resultTemplates.tags.highDebt);
        if (states.hype >= 58) tags.push(resultTemplates.tags.highHype);
        if (states.morale < 38) tags.push(resultTemplates.tags.lowMorale);
        if (kind === 'deadline') tags.push(resultTemplates.tags.deadline);
        if (tags.length < 3) tags.push('邪门但上头', '抢先体验', '内容不足');
        return uniqueIds(tags).slice(0, 5);
    }

    function commentsForState(states) {
        const comments = [];
        comments.push(states.quality >= 68 ? resultTemplates.comments.quality : resultTemplates.comments.balanced);
        comments.push(states.bugs >= 22 ? resultTemplates.comments.bugs : resultTemplates.comments.debt);
        if (states.hype >= 58) comments.push(resultTemplates.comments.hype);
        if (states.morale < 38) comments.push(resultTemplates.comments.morale);
        return comments.slice(0, 3);
    }

    function updateNotesForState(states) {
        const notes = [];
        if (states.bugs >= 16) notes.push(resultTemplates.updateNotes.bugs);
        if (states.debt >= 35) notes.push(resultTemplates.updateNotes.debt);
        if (states.hype >= 50) notes.push(resultTemplates.updateNotes.hype);
        if (states.morale < 42) notes.push(resultTemplates.updateNotes.morale);
        if (notes.length < 2) notes.push(resultTemplates.updateNotes.quality, resultTemplates.updateNotes.bugs);
        return notes.slice(0, 3);
    }

    function reviewSummaryForState(states, kind) {
        if (kind === 'deadline') return '褒贬不一: 玩家说它像一场来不及打扫的发布会。';
        if (states.quality - states.bugs > 45) return '多数好评: 大家没想到这家公司真做出了几段能记住的东西。';
        if (states.bugs + states.debt > 70) return '多半差评: 评论区像第二个 Bug 追踪器。';
        return '褒贬不一: 它不干净, 但有几处不像模板生成的真心。';
    }

    function coverToneForState(states) {
        if (states.hype >= 62 && states.quality < 55) return '很会画饼的亮面封面';
        if (states.debt >= 50) return '像被补丁贴满的旧盒子';
        if (states.quality >= 70) return '少数几个像样场景被放在最显眼处';
        return '普通但努力装作没熬夜';
    }

    function pickFactId(facts, types, fallback) {
        const fact = findFact(facts, types);
        return fact ? fact.id : fallback;
    }

    function findFact(facts, types) {
        for (let index = facts.length - 1; index >= 0; index -= 1) {
            if (types.includes(facts[index].type)) {
                return facts[index];
            }
        }
        return null;
    }

    function uniqueIds(items) {
        return [...new Set(items.filter(Boolean))];
    }

    function employeeNames(state, ids) {
        if (!ids || ids.length === 0) return '团队';
        const names = ids.map((id) => {
            const employee = state.employees.find((item) => item.id === id);
            return employee ? employee.name : id;
        });
        return names.join('和');
    }

    function buildInitialState() {
        return {
            week: 1,
            maxWeeks: MAX_WEEKS,
            coreStates: { ...initialCoreStates },
            reputation: 12,
            promises: [],
            sacrifices: [],
            legacy: [],
            memoryLog: ['你用第一桶金租下办公室, 白板写着: 上线之前公司别倒。'],
            runFacts: [],
            nextFactNumber: 1,
            employees: employeeTemplates.map((item) => ({ ...item })),
            activeStrategyId: 'balanced',
            autoStep: 0,
            pendingEvent: null,
            outcome: null,
            lastTaskId: null,
            lastResult: '第一周开始。先定公司策略, 小人会自动推进。'
        };
    }

    function cloneState(state) {
        return {
            week: state.week,
            maxWeeks: state.maxWeeks,
            coreStates: { ...state.coreStates },
            reputation: state.reputation,
            promises: state.promises.map((item) => ({ ...item })),
            sacrifices: [...state.sacrifices],
            legacy: [...state.legacy],
            memoryLog: [...state.memoryLog],
            runFacts: state.runFacts.map(cloneFact),
            employees: state.employees.map((item) => ({ ...item })),
            activeStrategyId: state.activeStrategyId,
            activeStrategyTitle: (strategyCards.find((item) => item.id === state.activeStrategyId) || strategyCards[0]).title,
            autoStep: state.autoStep,
            pendingEvent: state.pendingEvent ? cloneEvent(state.pendingEvent) : null,
            outcome: state.outcome ? cloneOutcome(state.outcome) : null,
            lastTaskId: state.lastTaskId,
            lastResult: state.lastResult
        };
    }

    function cloneFact(fact) {
        return {
            ...fact,
            employeeIds: [...fact.employeeIds],
            payload: { ...fact.payload }
        };
    }

    function cloneOutcome(outcome) {
        return JSON.parse(JSON.stringify(outcome));
    }

    function cloneEvent(event) {
        return {
            week: event.week,
            title: event.title,
            body: event.body,
            choices: event.choices.map((choice) => ({
                ...choice,
                delta: { ...choice.delta }
            }))
        };
    }

    function clamp(value, min, max) {
        return Math.min(Math.max(Math.round(value), min), max);
    }

    global.CompanyGameSimulation = { createSimulation };
})(window);
