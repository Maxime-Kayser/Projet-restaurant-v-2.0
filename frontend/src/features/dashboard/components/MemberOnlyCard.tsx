type MemberOnlyCardProps = {
  title: string
}

export function MemberOnlyCard({ title }: MemberOnlyCardProps) {
  return (
    <section className="flex flex-col gap-2 rounded-none bg-white p-6 shadow dark:bg-slate-900">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400">Veuillez vous connecter</p>
    </section>
  )
}
