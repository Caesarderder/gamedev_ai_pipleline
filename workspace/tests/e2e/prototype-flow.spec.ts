import { expect, type Page, test } from '@playwright/test';

type DebugState = {
  week: number;
  maxWeeks: number;
  cash: number;
  progress: number;
  quality: number;
  bugs: number;
  debt: number;
  morale: number;
  hype: number;
  reputation: number;
  promiseCount: number;
  keptPromiseCount: number;
  sacrificeCount: number;
  legacyCount: number;
  runFactCount: number;
  runFacts: Array<{ id: string; traceId: string; type: string }>;
  employeeCount: number;
  employeeTasks: string[];
  memoryLines: string[];
  coreStateCount: number;
  activeStrategyId: string;
  activeStrategyTitle: string;
  autoStep: number;
  autoPaused: boolean;
  pendingEventTitle: string | null;
  outcomeTitle: string | null;
  outcomeKind: 'launch' | 'deadline' | 'collapse' | 'breakup' | null;
  outcome: null | {
    kind: 'launch' | 'deadline' | 'collapse' | 'breakup';
    traceId: string;
    sourceFactIds: string[];
    storefront: null | { traces: Array<{ traceId: string; sourceFactIds: string[] }> };
    resultPage: null | { traces: Array<{ traceId: string; sourceFactIds: string[] }> };
    memories: Array<{ type: string; traceId: string; sourceFactIds: string[] }>;
    timeline: Array<{ traceId: string; sourceFactIds: string[]; explainsTraceId: string | null }>;
  };
  storefrontTraceCount: number;
  memoryChainCount: number;
  timelineCount: number;
  outcomeShown: boolean;
};

declare global {
  interface Window {
    __gameDebug?: {
      getState: () => DebugState;
      chooseStrategy: (id: string) => void;
      advanceAutoWeek: () => void;
      chooseEvent: (id: string) => void;
      forceOutcome: (kind: 'launch' | 'deadline' | 'collapse' | 'breakup') => void;
    };
  }
}

async function readState(page: Page): Promise<DebugState> {
  return page.evaluate(() => {
    const state = window.__gameDebug?.getState?.();
    if (!state) {
      throw new Error('window.__gameDebug.getState is not available');
    }
    return state;
  });
}

function expectSourceLinksToResolve(state: DebugState): void {
  if (!state.outcome) {
    throw new Error('Expected an outcome before checking source links');
  }
  const factIds = new Set(state.runFacts.map((fact) => fact.id));
  expect(state.outcome.sourceFactIds.length).toBeGreaterThan(0);
  state.outcome.sourceFactIds.forEach((id) => expect(factIds.has(id)).toBe(true));
  const traces = state.outcome.storefront?.traces ?? state.outcome.resultPage?.traces ?? [];
  traces.forEach((trace) => {
    expect(trace.traceId).toBeTruthy();
    expect(trace.sourceFactIds.length).toBeGreaterThan(0);
    trace.sourceFactIds.forEach((id) => expect(factIds.has(id)).toBe(true));
  });
  state.outcome.memories.forEach((memory) => {
    expect(memory.sourceFactIds.length).toBeGreaterThan(0);
    memory.sourceFactIds.forEach((id) => expect(factIds.has(id)).toBe(true));
  });
  expect(state.outcome.timeline.some((entry) => Boolean(entry.explainsTraceId))).toBe(true);
}

test('boots the Phaser prototype without browser console errors', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') {
      consoleErrors.push(message.text());
    }
  });
  page.on('pageerror', (error) => {
    consoleErrors.push(error.message);
  });

  await page.goto('/');
  await expect(page.locator('canvas')).toBeVisible();
  await page.waitForFunction(() => Boolean(window.__gameDebug?.getState));

  const state = await readState(page);

  expect(state.employeeCount).toBe(4);
  expect(state.week).toBe(1);
  expect(state.maxWeeks).toBe(8);
  expect(state.coreStateCount).toBe(7);
  expect(state.cash).toBeGreaterThan(0);
  expect(state.progress).toBe(0);
  expect(state.activeStrategyId).toBe('balanced');
  expect(state.outcomeShown).toBe(false);
  expect(state.runFactCount).toBe(0);
  expect(consoleErrors).toEqual([]);
});

test('automates strategy-driven worker flow with event pause, outcome, and restart', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('canvas')).toBeVisible();
  await page.waitForFunction(() => Boolean(window.__gameDebug?.getState));

  await page.getByRole('button', { name: /暂停观察/ }).click();
  await expect.poll(async () => (await readState(page)).autoPaused).toBe(true);

  await page.getByRole('button', { name: /社区造势/ }).click();
  await expect.poll(async () => (await readState(page)).activeStrategyId).toBe('community');
  await page.evaluate(() => window.__gameDebug?.advanceAutoWeek());
  await expect.poll(async () => (await readState(page)).promiseCount).toBe(1);

  await page.getByRole('button', { name: /稳扎稳打/ }).click();
  await page.evaluate(() => window.__gameDebug?.advanceAutoWeek());
  await expect.poll(async () => (await readState(page)).keptPromiseCount).toBe(1);
  if ((await readState(page)).pendingEventTitle) {
    await page.getByRole('button', { name: /做演示/ }).click();
  }

  let state = await readState(page);
  expect(state.week).toBe(3);
  expect(state.progress).toBeGreaterThan(0);
  expect(state.morale).toBeGreaterThan(0);
  expect(state.employeeTasks).toContain('休整复盘');

  await page.getByRole('button', { name: /死亡冲刺/ }).click();
  for (let i = 0; i < 12; i += 1) {
    state = await readState(page);
    if (state.outcomeShown) {
      break;
    }
    if (state.pendingEventTitle) {
      await page.getByRole('button', { name: /做演示|停下来修|宣布上线周/ }).click();
      continue;
    }
    await page.evaluate(() => window.__gameDebug?.advanceAutoWeek());
  }

  await expect.poll(async () => (await readState(page)).outcomeShown).toBe(true);
  state = await readState(page);
  expect(state.outcomeTitle).toMatch(/游戏上线|压线上线/);
  expect(state.outcomeKind).toMatch(/launch|deadline/);
  expect(state.outcome?.storefront).not.toBeNull();
  expect(state.storefrontTraceCount).toBeGreaterThanOrEqual(3);
  expect(state.memoryChainCount).toBeGreaterThanOrEqual(2);
  expect(state.timelineCount).toBeGreaterThanOrEqual(1);
  expect(state.outcome?.memories.some((memory) => memory.type === 'crisis')).toBe(true);
  expect(state.outcome?.memories.some((memory) => memory.type === 'relationship')).toBe(true);
  expectSourceLinksToResolve(state);
  expect(state.memoryLines.length).toBeGreaterThanOrEqual(3);
  expect(state.sacrificeCount).toBeGreaterThanOrEqual(1);
  expect(state.employeeTasks.every((task) => task === '复盘')).toBe(true);

  const sections = page.getByTestId('result-section');
  await expect(sections).toHaveCount(3);
  await expect(sections.nth(0)).toHaveAttribute('data-section', 'result');
  await expect(sections.nth(1)).toHaveAttribute('data-section', 'memories');
  await expect(sections.nth(2)).toHaveAttribute('data-section', 'timeline');
  await expect(page.getByTestId('storefront')).toBeVisible();
  await expect(page.getByTestId('result-trace')).toHaveCount(state.storefrontTraceCount);
  await expect(page.getByTestId('memory-chain')).toHaveCount(state.memoryChainCount);
  await expect(page.getByTestId('timeline-entry')).toHaveCount(state.timelineCount);
  await expect(page.getByTestId('timeline-entry').first()).not.toHaveAttribute('data-explains-trace-id', '');
  await expect(page.getByTestId('outcome-overlay')).not.toContainText(/暴君老板|好老板|坏老板/);

  await page.getByRole('button', { name: /重新开公司|再开一局/ }).click();
  await expect.poll(async () => (await readState(page)).outcomeShown).toBe(false);
  state = await readState(page);
  expect(state.week).toBe(1);
  expect(state.cash).toBe(140);
  expect(state.promiseCount).toBe(0);
  expect(state.activeStrategyId).toBe('balanced');
  expect(state.runFactCount).toBe(0);
});

test('renders collapse and breakup as cancelled result pages instead of fake storefronts', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => Boolean(window.__gameDebug?.getState));

  await page.evaluate(() => window.__gameDebug?.forceOutcome('collapse'));
  let state = await readState(page);
  expect(state.outcomeKind).toBe('collapse');
  expect(state.outcome?.storefront).toBeNull();
  expect(state.outcome?.resultPage).not.toBeNull();
  expectSourceLinksToResolve(state);
  await expect(page.getByTestId('cancelled-page')).toBeVisible();
  await expect(page.getByTestId('storefront')).toHaveCount(0);

  await page.getByRole('button', { name: /重新开公司|再开一局/ }).click();
  await page.evaluate(() => window.__gameDebug?.forceOutcome('breakup'));
  state = await readState(page);
  expect(state.outcomeKind).toBe('breakup');
  expect(state.outcome?.storefront).toBeNull();
  expect(state.outcome?.resultPage).not.toBeNull();
  expectSourceLinksToResolve(state);
  await expect(page.getByTestId('cancelled-page')).toBeVisible();
  await expect(page.getByTestId('storefront')).toHaveCount(0);
});
