import type { UseQueryResult } from '@tanstack/react-query';
import type { Settings } from '../types';

export const settingsQueryKeys = {
  all: ['settings'] as const,
};

export const useSettings = (): UseQueryResult<Settings> => {
  throw new Error('not implemented');
};
