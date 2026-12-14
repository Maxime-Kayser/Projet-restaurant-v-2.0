import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { IvyDecoration } from './IvyDecoration'

describe('IvyDecoration', () => {
  it('happy : affiche deux branches décoratives masquées aux lecteurs d\'écran', () => {
    const { container } = render(<IvyDecoration />)

    const branches = container.querySelectorAll('[aria-hidden="true"]')
    expect(branches).toHaveLength(2)
    expect(branches[0]).toHaveAttribute('data-side', 'left')
    expect(branches[1]).toHaveAttribute('data-side', 'right')
    expect(branches[0]?.querySelector('img')).toHaveClass('left-0')
    expect(branches[1]?.querySelector('img')).toHaveClass('right-0')
  })

  it('happy : utilise le lierre rouge en clair et le lierre rouge sombre en mode nuit', () => {
    const { container } = render(<IvyDecoration />)

    const sources = [...container.querySelectorAll('img')].map((image) => image.getAttribute('src'))
    expect(sources).toEqual([
      '/decor/lierre-rouge.png',
      '/decor/lierre-rouge-sombre.png',
      '/decor/lierre-rouge.png',
      '/decor/lierre-rouge-sombre.png',
    ])
    container.querySelectorAll('img').forEach((image) => expect(image).toHaveAttribute('alt', ''))
  })

  it('death : n\'empêche pas les clics sur le contenu', () => {
    const { container } = render(<IvyDecoration />)

    container.querySelectorAll('img').forEach((image) => {
      expect(image).toHaveClass('pointer-events-none')
      expect(image).toHaveClass('-z-10')
    })
  })
})
