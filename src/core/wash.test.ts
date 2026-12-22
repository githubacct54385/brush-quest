import { describe, expect, it } from 'vitest';
import { WASH_KEY, loadWash, morningStatus, needsWashToday, parseWash, saveWash, setWash, clearWash, washStatus, washDaysThisWeek, washHistory, washOn, type WashEntry } from './wash';

const store = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
};
const night = (date: string): WashEntry => ({ date, slot: 'night', kind: 'bath' });
const morning = (date: string): WashEntry => ({ date, slot: 'morning', kind: 'shower' });

describe('wash log', () => {
  it('bath last night covers this morning', () => {
    expect(morningStatus([night('2026-03-01')], '2026-03-02')).toBe('covered');
  });
  it('a morning wash counts as done', () => {
    expect(morningStatus([morning('2026-03-02')], '2026-03-02')).toBe('done');
  });
  it('skipping the night means the morning needs one', () => {
    expect(morningStatus([night('2026-02-27')], '2026-03-02')).toBe('needed');
  });
  it('flags today only when nothing covers it', () => {
    const e = [night('2026-02-27')];
    expect(needsWashToday(e, '2026-03-02')).toBe(true);
    expect(needsWashToday([...e, morning('2026-03-02')], '2026-03-02')).toBe(false);
    expect(needsWashToday([...e, night('2026-03-02')], '2026-03-02')).toBe(false);
    expect(needsWashToday([...e, { date: '2026-03-02', slot: 'night', kind: 'later' }], '2026-03-02')).toBe(false);
    expect(needsWashToday([night('2026-03-01')], '2026-03-02')).toBe(false);
  });
  it('never nags before anything is logged', () => {
    expect(needsWashToday([], '2026-03-02')).toBe(false);
  });
  it('setting replaces and clearing removes', () => {
    let e = setWash([], '2026-03-02', 'night', 'bath');
    expect(washOn(e, '2026-03-02', 'night')).toBe('bath');
    e = setWash(e, '2026-03-02', 'night', 'shower');
    expect(e).toHaveLength(1);
    expect(washOn(e, '2026-03-02', 'night')).toBe('shower');
    expect(clearWash(e, '2026-03-02', 'night')).toEqual([]);
  });
  it('a later note does not cover the morning or count as washed', () => {
    const later: WashEntry = { date: '2026-03-01', slot: 'night', kind: 'later' };
    expect(morningStatus([later], '2026-03-02')).toBe('needed');
    expect(washDaysThisWeek([later], '2026-03-02')).toBe(0);
  });
  it('home status: new, ok, later, needed', () => {
    expect(washStatus([], '2026-03-02')).toBe('new');
    expect(washStatus([night('2026-03-01')], '2026-03-02')).toBe('ok');
    expect(washStatus([morning('2026-03-02')], '2026-03-02')).toBe('ok');
    expect(washStatus([night('2026-02-27')], '2026-03-02')).toBe('needed');
    // a bath tonight keeps tomorrow morning covered and today ok
    expect(washStatus([night('2026-03-02')], '2026-03-02')).toBe('ok');
    const later: WashEntry = { date: '2026-03-02', slot: 'night', kind: 'later' };
    expect(washStatus([night('2026-02-27'), later], '2026-03-02')).toBe('later');
    // "in the morning" said last night: tomorrow morning is needed, not later
    expect(washStatus([{ date: '2026-03-01', slot: 'night', kind: 'later' }], '2026-03-02')).toBe('needed');
  });
  it('history lists newest first with statuses', () => {
    const h = washHistory([night('2026-03-01')], '2026-03-02', 3);
    expect(h.map((d) => d.date)).toEqual(['2026-03-02', '2026-03-01', '2026-02-28']);
    expect(h[0]?.morningStatus).toBe('covered');
    expect(h[1]?.night).toBe('bath');
  });
  it('counts days this week', () => {
    expect(washDaysThisWeek([night('2026-03-01'), morning('2026-03-01'), night('2026-02-20')], '2026-03-02')).toBe(1);
  });
  it('round trips and drops bad data', () => {
    const s = store();
    expect(saveWash([night('2026-03-01')], s)).toBe(true);
    expect(loadWash(s)).toEqual([night('2026-03-01')]);
    s.setItem(WASH_KEY, 'nope');
    expect(loadWash(s)).toEqual([]);
    expect(parseWash([{ date: '2026-02-31', slot: 'night', kind: 'bath' }, { date: '2026-03-01', slot: 'noon', kind: 'bath' }, night('2026-03-01')])).toEqual([night('2026-03-01')]);
    expect(parseWash('x')).toEqual([]);
  });
});
