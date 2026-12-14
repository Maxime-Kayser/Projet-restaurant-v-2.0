import { cn } from '@/shared/lib/cn'

// Motif de 2000 px : une branche de lierre à l'endroit, puis la même retournée.
// Répété verticalement, les tiges se raccordent et le lierre descend jusqu'en bas de la page.
const lightPattern = '/decor/lierre-rouge-motif.png'
const darkPattern = '/decor/lierre-rouge-sombre-motif.png'

type IvyBranchProps = {
  side: 'left' | 'right'
}

/**
 * Colonne de lierre rouge des maquettes, de 100 px sous le haut jusqu'au bas de la page.
 * Rouge mat en mode clair, rouge plus lumineux sur le fond bleu nuit du mode sombre, 55 % d'opacité, derrière le contenu.
 */
function IvyBranch({ side }: IvyBranchProps) {
  const base = cn(
    'pointer-events-none absolute top-[100px] bottom-0 -z-10 w-[320px] bg-[length:320px_2000px] bg-top bg-repeat-y opacity-55',
    side === 'left' ? 'left-0' : 'right-0 -scale-x-100',
  )

  return (
    <div aria-hidden="true" data-side={side} className="hidden xl:block">
      <div data-testid="ivy-light" className={cn(base, 'dark:hidden')} style={{ backgroundImage: `url(${lightPattern})` }} />
      <div data-testid="ivy-dark" className={cn(base, 'hidden dark:block')} style={{ backgroundImage: `url(${darkPattern})` }} />
    </div>
  )
}

export function IvyDecoration() {
  return (
    <>
      <IvyBranch side="left" />
      <IvyBranch side="right" />
    </>
  )
}
