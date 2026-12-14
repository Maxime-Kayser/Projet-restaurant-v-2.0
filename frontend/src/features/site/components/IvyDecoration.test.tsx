import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { IvyDecoration } from './IvyDecoration'

describe('IvyDecoration', () => {
  it('happy : affiche deux colonnes décoratives masquées aux lecteurs d\'écran', () => {
    const { container } = render(<IvyDecoration />)

    const branches = container.querySelectorAll(':scope > [aria-hidden="true"]')
    expect(branches).toHaveLength(2)
    expect(branches[0]).toHaveAttribute('data-side', 'left')
    expect(branches[1]).toHaveAttribute('data-side', 'right')
    expect(branches[0]?.firstElementChild).toHaveClass('left-0')
    expect(branches[1]?.firstElementChild).toHaveClass('right-0')
  })

  it('happy : répète le motif de lierre jusqu\'en bas, en clair comme en sombre', () => {
    render(<IvyDecoration />)

    screen.getAllByTestId('ivy-light').forEach((column) => {
      expect(column).toHaveStyle({ backgroundImage: 'url(/decor/lierre-rouge-motif.png)' })
      expect(column).toHaveClass('bg-repeat-y', 'bottom-0')
    })
    screen.getAllByTestId('ivy-dark').forEach((column) => {
      expect(column).toHaveStyle({ backgroundImage: 'url(/decor/lierre-rouge-sombre-motif.png)' })
      expect(column).toHaveClass('bg-repeat-y', 'bottom-0')
    })
  })

  it('death : n\'empêche pas les clics sur le contenu et reste derrière', () => {
    render(<IvyDecoration />)

    ;[...screen.getAllByTestId('ivy-light'), ...screen.getAllByTestId('ivy-dark')].forEach((column) => {
      expect(column).toHaveClass('pointer-events-none')
      expect(column).toHaveClass('-z-10')
    })
  })
})
