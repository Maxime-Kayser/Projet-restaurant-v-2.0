import { cn } from '@/shared/lib/cn'

const lightIvy = '/decor/lierre-rouge.png'
const darkIvy = '/decor/lierre-rouge-sombre.png'

type IvyBranchProps = {
  side: 'left' | 'right'
}

/**
 * Branche de lierre rouge des maquettes : 1000 px de haut, 55 % d'opacité, derrière le contenu.
 * Rouge mat en mode clair, rouge plus lumineux sur le fond bleu nuit du mode sombre.
 */
function IvyBranch({ side }: IvyBranchProps) {
  const base = cn(
    'pointer-events-none absolute top-[100px] -z-10 h-[1000px] w-auto max-w-none opacity-55 select-none',
    side === 'left' ? 'left-0' : 'right-0 -scale-x-100',
  )

  return (
    <div aria-hidden="true" data-side={side} className="hidden xl:block">
      <img src={lightIvy} alt="" className={cn(base, 'dark:hidden')} />
      <img src={darkIvy} alt="" className={cn(base, 'hidden dark:block')} />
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
