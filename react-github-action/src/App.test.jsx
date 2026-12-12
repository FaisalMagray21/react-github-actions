import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App component', () => {
  it('heading dikhata hai', () => {
    render(<App />)
    expect(
      screen.getByText('hello this is my first github action')
    ).toBeInTheDocument()
  })

  it('welcome message dikhata hai', () => {
    render(<App />)
    expect(screen.getByText('Welcome to React!')).toBeInTheDocument()
  })
it('kr dikhaya ma ny', () => {
    render(<App />)
    expect(screen.getByText('kr dikhaya ma ny')).toBeInTheDocument()
  })
  it('ci/cd pipelines bnana a gya hei', () => {
    render(<App />)
    expect(screen.getByText('ci/cd pipelines bnana a gya hei')).toBeInTheDocument()
  })
  it('h1 aur h2 dono maujood hain', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 1 }).length).toBe(3)
    expect(screen.getAllByRole('heading', { level: 2 }).length).toBe(1)
    
  })
})