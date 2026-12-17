import { useEffect } from 'react'

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} - Nigbur CodeSolutions` : 'Nigbur CodeSolutions'
  }, [title])
}
