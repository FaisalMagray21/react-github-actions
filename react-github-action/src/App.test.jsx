import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App component', () => {
  // Pehla h1 dikhta hai
  it('shows the first heading', () => {
    render(<App />)
    expect(
      screen.getByText('hello this is my first github action')
    ).toBeInTheDocument()
  })

  // h2 dikhta hai
  it('shows the welcome message', () => {
    render(<App />)
    expect(screen.getByText('Welcome to React!')).toBeInTheDocument()
  })

  // Baqi do h1 dikhte hain
  it('shows the "kr dikhaya ma ny" heading', () => {
    render(<App />)
    expect(screen.getByText('kr dikhaya ma ny')).toBeInTheDocument()
  })

  it('shows the CI/CD heading', () => {
    render(<App />)
    expect(
      screen.getByText('ci/cd pipelines bnana a gya hei')
    ).toBeInTheDocument()
  })

  // Headings ki ginti
  it('has exactly 3 h1 headings', () => {
    render(<App />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(3)
  })

  it('has exactly 1 h2 heading', () => {
    render(<App />)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)
  })
})