import { useState, useEffect, useCallback, type ReactNode } from 'react';
import { SimulationContext } from './SimulationContext';
import type { SimulationConfig, SimulationState } from './types';

interface SimulationProviderProps {
  config: SimulationConfig;
  children: ReactNode;
}

function rollDice(diceNotation: string): number {
  const match = diceNotation.match(/^(\d+)d(\d+)$/);
  if (!match) return 0;

  const count = parseInt(match[1], 10);
  const sides = parseInt(match[2], 10);

  let total = 0;
  for (let i = 0; i < count; i++) {
    total += Math.floor(Math.random() * sides) + 1;
  }
  return total;
}

function evaluateEquation(
  equation: string,
  results: Record<string, number | null>
): number {
  let expr = equation;
  for (const [key, value] of Object.entries(results)) {
    if (value !== null) {
      expr = expr.replace(new RegExp(`\\b${key}\\b`, 'g'), value.toString());
    }
  }

  expr = expr.replace(/max\(([^)]+)\)/g, (_, args) => {
    const values = args.split(',').map((v: string) => parseFloat(v.trim()));
    return Math.max(...values).toString();
  });

  expr = expr.replace(/min\(([^)]+)\)/g, (_, args) => {
    const values = args.split(',').map((v: string) => parseFloat(v.trim()));
    return Math.min(...values).toString();
  });

  try {
    return Function(`"use strict"; return (${expr})`)();
  } catch {
    return 0;
  }
}

function runSimulation(config: SimulationConfig): Record<string, number | null> {
  const results: Record<string, number | null> = {};

  for (const [key, [type, value]] of Object.entries(config)) {
    if (type === 'roll') {
      results[key] = rollDice(value);
    }
  }

  for (const [key, [type, value]] of Object.entries(config)) {
    if (type === 'equation') {
      results[key] = evaluateEquation(value, results);
    }
  }

  return results;
}

export function SimulationProvider({ config, children }: SimulationProviderProps) {
  const [state, setState] = useState<SimulationState>(() => ({
    config,
    results: runSimulation(config),
  }));

  useEffect(() => {
    setState({
      config,
      results: runSimulation(config),
    });
  }, [config]);

  const getResult = useCallback((key: string): number | null => {
    return state.results[key] ?? null;
  }, [state.results]);

  return (
    <SimulationContext.Provider value={{ state, getResult }}>
      {children}
    </SimulationContext.Provider>
  );
}
