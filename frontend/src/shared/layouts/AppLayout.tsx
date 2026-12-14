import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { IvyDecoration } from '@/features/site/components/IvyDecoration'
import { SiteHeader } from '@/features/site/components/SiteHeader'
import { isIvyPath } from '@/features/site/lib/ivy-routes'
import { AppErrorBoundary } from '@/shared/components/AppErrorBoundary'
import { PageLoader } from '@/shared/components/PageLoader'
import { ScrollToTopButton } from '@/shared/components/ScrollToTopButton'
import { cn } from '@/shared/lib/cn'

export function AppLayout() {
  const location = useLocation()
  // Le lierre est sur toutes les pages ; les pages de contenu gardent en plus une marge pour ne pas le recouvrir.
  const withIvyMargin = isIvyPath(location.pathname)

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-creme text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <IvyDecoration />
      <SiteHeader />

      <AppErrorBoundary>
        <Suspense fallback={<PageLoader />}>
          <div key={location.pathname} className={cn('animate-fade-in', withIvyMargin && 'xl:px-56')}>
            <Outlet />
          </div>
        </Suspense>
      </AppErrorBoundary>

      <ScrollToTopButton />
    </div>
  )
}
