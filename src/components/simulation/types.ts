export type SimulationValueType = 'roll' | 'equation';

export type SimulationValue = [SimulationValueType, string];

export type SimulationConfig = Record<string, SimulationValue>;

export interface SimulationState {
  config: SimulationConfig;
  results: Record<string, number | null>;
}

export interface SimulationContextValue {
  state: SimulationState;
  getResult: (key: string) => number | null;
}
