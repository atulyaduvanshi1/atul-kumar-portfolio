import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { UIProvider } from '@/context/UIProvider'
import { MainLayout } from '@/layouts/MainLayout'
import { Loader } from '@/components/common/Loader'
import { Home } from '@/routes/Home'
import { NotFound } from '@/routes/NotFound'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <UIProvider>
      <Loader show={loading} />
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </UIProvider>
  )
}

export default App
