import { useState, useEffect, createContext, useContext, useCallback } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const toast = useCallback(({ message, type = 'success', duration = 3000 }) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration)
  }, [])

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 w-full max-w-sm px-4 pointer-events-none">
        {toasts.map(t => (
          <div key={t.id}
            className={`fade-in flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl text-sm font-medium border backdrop-blur-xl ${
              t.type === 'success' ? 'bg-[#0d1a10]/95 border-[#52B788]/30 text-[#52B788]' :
              t.type === 'error'   ? 'bg-[#1a0d0d]/95 border-[#f06060]/30 text-[#f06060]' :
                                     'bg-[#111a11]/95 border-[#3a5a3a] text-[#8db88d]'
            }`}>
            <span>{t.type === 'success' ? '✓' : t.type === 'error' ? '✕' : 'ℹ'}</span>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}
