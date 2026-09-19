export interface ServiceConfig {
  readonly name: string;
  readonly maxRetries: number;
  readonly revision: number;
}

export function createConfig(overrides: Partial<ServiceConfig> = {}): ServiceConfig {
  return {
    name: overrides.name ?? 'Stellar_Path_Kit',
    maxRetries: overrides.maxRetries ?? 4,
    revision: overrides.revision ?? 34,
  };
}
