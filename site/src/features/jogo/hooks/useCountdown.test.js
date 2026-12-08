import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { useCountdown } from './useCountdown.js';
import { tempoAjustado } from './useGamePreferences.js';

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'setTimeout', 'clearTimeout', 'performance'] });
});

afterEach(() => {
  vi.useRealTimers();
});

test('tempoAjustado dobra o tempo ou desliga o cronômetro conforme a preferência', () => {
  expect(tempoAjustado(25, 'normal')).toBe(25);
  expect(tempoAjustado(25, 'dobro')).toBe(50);
  expect(tempoAjustado(25, 'livre')).toBeNull();
  expect(tempoAjustado(25, 'valor-desconhecido')).toBe(25);
});

test('conta, avisa nos últimos 5 segundos e chama onFim uma vez', () => {
  const onAviso = vi.fn();
  const onFim = vi.fn();
  const { result } = renderHook(() => useCountdown({ segundos: 12, ativo: true, reinicio: 0, onAviso, onFim }));

  act(() => { vi.advanceTimersByTime(6000); });
  expect(result.current).toBeCloseTo(6, 0);
  expect(onAviso).not.toHaveBeenCalled();

  act(() => { vi.advanceTimersByTime(1500); });
  expect(onAviso).toHaveBeenCalledTimes(1);

  act(() => { vi.advanceTimersByTime(10000); });
  expect(result.current).toBe(0);
  expect(onFim).toHaveBeenCalledTimes(1);
});

test('pausar congela o tempo e retomar continua de onde parou', () => {
  const { result, rerender } = renderHook(
    ({ ativo }) => useCountdown({ segundos: 20, ativo, reinicio: 0 }),
    { initialProps: { ativo: true } },
  );

  act(() => { vi.advanceTimersByTime(5000); });
  rerender({ ativo: false });
  const congelado = result.current;
  act(() => { vi.advanceTimersByTime(30000); });
  expect(result.current).toBe(congelado);

  rerender({ ativo: true });
  act(() => { vi.advanceTimersByTime(5000); });
  expect(result.current).toBeCloseTo(10, 0);
});

test('sem limite devolve null e nunca termina', () => {
  const onFim = vi.fn();
  const { result } = renderHook(() => useCountdown({ segundos: null, ativo: true, reinicio: 0, onFim }));
  act(() => { vi.advanceTimersByTime(120000); });
  expect(result.current).toBeNull();
  expect(onFim).not.toHaveBeenCalled();
});
