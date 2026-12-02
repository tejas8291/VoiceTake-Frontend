import type { MouseEvent } from 'react'

export type Route = '/' | '/studio' | '/projects' | '/voices' | '/help'
export type Navigate = (route: Route, event?: MouseEvent<HTMLAnchorElement>) => void
