import { mkdirSync, cpSync } from 'fs'

mkdirSync('dist/onboarding-assets', { recursive: true })
cpSync('src/onboarding-assets/', 'dist/onboarding-assets/', { recursive: true })
