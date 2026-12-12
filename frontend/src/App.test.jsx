import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App.jsx'

function getApplicationDate(daysFromToday = 1) {
  const date = new Date()
  date.setDate(date.getDate() + daysFromToday)
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

function formatApplicationDate(dateKey) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  }).format(new Date(`${dateKey}T12:00:00`))
}

function formatCalendarDate(dateKey) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${dateKey}T12:00:00`))
}

async function addApplication(user, {
  role,
  company,
  deadline = '',
  status = 'Saved',
}) {
  await user.click(screen.getByRole('button', { name: 'Add application' }))
  const dialog = screen.getByRole('dialog', { name: 'Add an application' })
  await user.type(within(dialog).getByLabelText(/Job title/), role)
  await user.type(within(dialog).getByLabelText(/Company name/), company)
  if (deadline) {
    await user.type(within(dialog).getByLabelText(/Application deadline/), deadline)
  }
  await user.selectOptions(within(dialog).getByLabelText('Application status'), status)
  await user.click(within(dialog).getByRole('button', { name: 'Save application' }))
}

function getDashboardStatistics() {
  return Array.from(document.querySelectorAll('.stat-number'), (item) => item.textContent)
}

describe('AppTrack application workflows', () => {
  beforeEach(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  })

  it('starts empty and keeps the labeled example out of counts, deadlines, and notifications', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)

    expect(getDashboardStatistics()).toEqual(['0', '0', '0', '0'])
    expect(screen.queryByText('EXAMPLE ONLY - NOT SAVED')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open calendar' }))
    expect(container.querySelectorAll('.calendar-indicator')).toHaveLength(0)
    await user.click(screen.getByRole('button', { name: 'Close calendar' }))

    await user.click(screen.getByRole('button', { name: 'Notifications' }))
    expect(screen.getByText("You're all caught up!")).toBeInTheDocument()
    expect(container.querySelector('.notification-dot')).not.toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /My applications/ }))
    expect(screen.getByText('EXAMPLE ONLY - NOT SAVED')).toBeInTheDocument()
    expect(screen.getByRole('article', {
      name: 'Example only, not a saved application',
    })).toHaveTextContent('Product Designer')
    expect(screen.queryByRole('table', { name: 'All saved applications' }))
      .not.toBeInTheDocument()
  })

  it('adds an application, assigns its color once, and updates status statistics', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)
    const deadline = getApplicationDate()

    await addApplication(user, {
      role: 'Software Engineer',
      company: 'Northstar Labs',
      deadline,
    })

    expect(screen.getByRole('row', {
      name: /Software Engineer Northstar Labs Saved/,
    })).toBeInTheDocument()
    expect(getDashboardStatistics()).toEqual(['1', '0', '0', '1'])

    const companyLogo = container.querySelector('.application-row .company-logo')
    const assignedColor = companyLogo.style.getPropertyValue('--application-color')
    expect(assignedColor).toMatch(/^#[0-9a-f]{6}$/i)

    const statusSelect = screen.getByLabelText(
      'Update status for Software Engineer at Northstar Labs',
    )
    await user.selectOptions(statusSelect, 'Applied')
    expect(getDashboardStatistics()).toEqual(['1', '1', '0', '0'])
    expect(companyLogo.style.getPropertyValue('--application-color')).toBe(assignedColor)

    await user.selectOptions(statusSelect, 'Interviewing')
    expect(getDashboardStatistics()).toEqual(['1', '1', '1', '0'])
  })

  it('searches by job title or company and filters by status without changing records', async () => {
    const user = userEvent.setup()
    render(<App />)

    await addApplication(user, {
      role: 'Product Designer',
      company: 'Cedar Works',
      status: 'Applied',
    })
    await addApplication(user, {
      role: 'Data Analyst',
      company: 'Northstar Labs',
      status: 'Interviewing',
    })
    await user.click(screen.getByRole('link', { name: /My applications/ }))

    const search = screen.getByRole('searchbox', {
      name: 'Search by job title or company',
    })
    await user.type(search, 'northstar')
    expect(screen.getByRole('row', { name: /Data Analyst Northstar Labs/ }))
      .toBeInTheDocument()
    expect(screen.queryByRole('row', { name: /Product Designer Cedar Works/ }))
      .not.toBeInTheDocument()
    expect(screen.getByText('1 of 2 applications')).toBeInTheDocument()

    await user.clear(search)
    await user.type(search, 'designer')
    expect(screen.getByRole('row', { name: /Product Designer Cedar Works/ }))
      .toBeInTheDocument()
    expect(screen.queryByRole('row', { name: /Data Analyst Northstar Labs/ }))
      .not.toBeInTheDocument()

    await user.clear(search)
    await user.selectOptions(screen.getByLabelText('Status'), 'Applied')
    expect(screen.getByRole('row', { name: /Product Designer Cedar Works Applied/ }))
      .toBeInTheDocument()
    expect(screen.queryByRole('row', { name: /Data Analyst Northstar Labs/ }))
      .not.toBeInTheDocument()
    expect(screen.getByText('1 of 2 applications')).toBeInTheDocument()
  })

  it('edits and confirms deletion through shared application state', async () => {
    const user = userEvent.setup()
    render(<App />)

    await addApplication(user, {
      role: 'UX Researcher',
      company: 'Maple Design',
      deadline: getApplicationDate(),
    })
    await user.click(screen.getByRole('link', { name: /My applications/ }))

    let applicationRow = screen.getByRole('row', { name: /UX Researcher Maple Design/ })
    await user.click(within(applicationRow).getByRole('button', { name: 'Details' }))
    await user.click(screen.getByRole('button', { name: 'Edit application' }))

    await user.clear(screen.getByLabelText('Job title'))
    await user.type(screen.getByLabelText('Job title'), 'Senior UX Researcher')
    await user.clear(screen.getByLabelText('Company name'))
    await user.type(screen.getByLabelText('Company name'), 'Maple Studio')
    const updatedDeadline = getApplicationDate(2)
    await user.clear(screen.getByLabelText('Application deadline'))
    await user.type(screen.getByLabelText('Application deadline'), updatedDeadline)
    fireEvent.change(screen.getByLabelText('Application color'), {
      target: { value: '#123abc' },
    })
    await user.click(screen.getByRole('button', { name: 'Save changes' }))

    applicationRow = screen.getByRole('row', {
      name: /Senior UX Researcher Maple Studio/,
    })
    expect(applicationRow).toHaveTextContent(formatApplicationDate(updatedDeadline))
    expect(applicationRow.querySelector('.company-logo').style
      .getPropertyValue('--application-color')).toBe('#123abc')
    expect(screen.getByText('1 of 1 applications')).toBeInTheDocument()

    vi.spyOn(window, 'confirm').mockReturnValue(true)
    await user.click(within(applicationRow).getByRole('button', {
      name: 'Delete Senior UX Researcher at Maple Studio',
    }))
    expect(window.confirm).toHaveBeenCalledOnce()
    expect(screen.getByRole('heading', { name: 'No applications yet' }))
      .toBeInTheDocument()
    expect(screen.getByText('EXAMPLE ONLY - NOT SAVED')).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Dashboard', exact: true }))
    expect(getDashboardStatistics()).toEqual(['0', '0', '0', '0'])
    await user.click(screen.getByRole('button', { name: 'Open calendar' }))
    expect(document.querySelectorAll('.calendar-indicator')).toHaveLength(0)
  })

  it('shows color-coded upcoming notifications and multiple indicators for a shared deadline', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)
    const deadline = getApplicationDate()

    await addApplication(user, {
      role: 'Frontend Developer',
      company: 'Bluebird Tech',
      deadline,
    })
    await addApplication(user, {
      role: 'QA Engineer',
      company: 'Redwood Apps',
      deadline,
    })

    const bell = screen.getByRole('button', { name: 'Notifications' })
    expect(bell.querySelector('.notification-dot')).toBeInTheDocument()
    await user.click(bell)
    const notifications = container.querySelectorAll('.notification-item')
    expect(notifications).toHaveLength(2)
    expect(notifications[0]).toHaveTextContent('Frontend Developer')
    expect(notifications[0]).toHaveTextContent('Bluebird Tech')
    expect(notifications[0]).toHaveTextContent(formatApplicationDate(deadline))

    const applicationColor = container.querySelector(
      '.application-row .company-logo',
    ).style.getPropertyValue('--application-color')
    const colorProbe = document.createElement('span')
    colorProbe.style.backgroundColor = applicationColor
    expect(notifications[0].querySelector('.notification-marker').style.backgroundColor)
      .toBe(colorProbe.style.backgroundColor)

    await user.click(notifications[0])
    expect(screen.getByRole('dialog', { name: 'Frontend Developer' }))
      .toHaveTextContent('Bluebird Tech')
    await user.click(screen.getByRole('button', { name: 'Close application details' }))

    await user.click(screen.getByRole('button', { name: 'Open calendar' }))
    const dateLabel = formatCalendarDate(deadline)
    const deadlineCell = screen.getByRole('gridcell', {
      name: `${dateLabel}, 2 application deadlines`,
    })
    expect(deadlineCell.querySelectorAll('.calendar-indicator')).toHaveLength(2)
    await user.click(deadlineCell)
    const selectedDateDeadlines = container.querySelector('.selected-date-deadlines')
    expect(within(selectedDateDeadlines).getByRole('button', {
      name: /Frontend DeveloperBluebird Tech/,
    }))
      .toBeInTheDocument()
    expect(within(selectedDateDeadlines).getByRole('button', {
      name: /QA EngineerRedwood Apps/,
    }))
      .toBeInTheDocument()
  })
})
