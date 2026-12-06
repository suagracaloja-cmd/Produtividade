import { useQuery } from '@tanstack/react-query';
import { politicsService } from '@/services/practice';

const STATIC = { staleTime: 30 * 60_000 } as const;
export const usePoliticalConcepts = () => useQuery({ queryKey: ['politics', 'concepts'], queryFn: () => politicsService.concepts(), ...STATIC });
export const usePoliticalReadings = () => useQuery({ queryKey: ['politics', 'readings'], queryFn: () => politicsService.readings(), ...STATIC });
export const usePoliticalCases = () => useQuery({ queryKey: ['politics', 'cases'], queryFn: () => politicsService.cases(), ...STATIC });
