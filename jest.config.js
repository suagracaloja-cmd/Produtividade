/** Projetos separados: `app` (jest-expo, React Native) e `db`/`node` (Node puro, PGlite e lógica compartilhada). */
module.exports = {
  projects: [
    {
      displayName: 'app',
      preset: 'jest-expo',
      testMatch: ['<rootDir>/src/**/__tests__/**/*.test.(ts|tsx)'],
      moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
        '^@content/(.*)$': '<rootDir>/content/$1',
        '^@shared/(.*)$': '<rootDir>/supabase/functions/_shared/$1',
      },
      setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
    },
    {
      displayName: 'db',
      testEnvironment: 'node',
      testMatch: ['<rootDir>/tests/db/**/*.test.ts', '<rootDir>/supabase/functions/_shared/**/__tests__/**/*.test.ts', '<rootDir>/content/**/__tests__/**/*.test.ts', '<rootDir>/scripts/**/__tests__/**/*.test.ts'],
      transform: { '^.+\\.tsx?$': ['babel-jest', { presets: ['babel-preset-expo'] }] },
      moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
        '^@content/(.*)$': '<rootDir>/content/$1',
        '^@shared/(.*)$': '<rootDir>/supabase/functions/_shared/$1',
      },
      testTimeout: 60000,
    },
  ],
};
