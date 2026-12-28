import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithProviders } from '@/test-utils'
import { MemberOnlyCard } from './MemberOnlyCard'

describe('MemberOnlyCard', () => {
  it('happy : affiche le titre de la carte', () => {
    renderWithProviders(<MemberOnlyCard title="Ma table" />)

    expect(screen.getByRole('heading', { name: 'Ma table' })).toBeInTheDocument()
  })

  it('happy : invite à se connecter par une simple phrase', () => {
    renderWithProviders(<MemberOnlyCard title="Ma table" />)

    expect(screen.getByText('Veuillez vous connecter')).toBeInTheDocument()
  })

  it('death : ne propose aucun lien de redirection', () => {
    renderWithProviders(<MemberOnlyCard title="Ma table" />)

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('death : ne propose pas de lien d\'inscription', () => {
    renderWithProviders(<MemberOnlyCard title="Ma table" />)

    expect(screen.queryByRole('link', { name: /inscri/i })).not.toBeInTheDocument()
  })
})
