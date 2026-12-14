// Pages de contenu qui reçoivent une marge latérale sur grand écran pour laisser la place au lierre.
const ivyPrefixes = ['/carte', '/avis', '/a-propos', '/contact', '/blog', '/reserver']

export function isIvyPath(pathname: string): boolean {
  return ivyPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
}
