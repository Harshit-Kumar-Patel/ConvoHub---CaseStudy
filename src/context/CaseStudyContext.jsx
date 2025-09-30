import React, { createContext, useContext } from 'react'

const CaseStudyContext = createContext(null)

export function CaseStudyProvider({ value, children }) {
  return (
    <CaseStudyContext.Provider value={value}>
      {children}
    </CaseStudyContext.Provider>
  )
}

export function useCaseStudy() {
  const ctx = useContext(CaseStudyContext)
  if (!ctx) {
    throw new Error('useCaseStudy must be used within a CaseStudyProvider')
  }
  return ctx
}
