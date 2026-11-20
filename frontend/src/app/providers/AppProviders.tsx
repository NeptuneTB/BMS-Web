import ToastHost from '../../components/ui/Toast'
import { AuthProvider } from '../../context/AuthContext'
import QueryProvider from './QueryProvider'

type AppProvidersProps = {
  children?: React.ReactNode
}

/** รวม provider ทั้งหมด: Query / Auth + กล่อง Toast */
export default function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryProvider>
      <AuthProvider>
        {children}
        <ToastHost />
      </AuthProvider>
    </QueryProvider>
  )
}
