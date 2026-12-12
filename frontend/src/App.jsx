import { useEffect, useRef, useState } from 'react'
import './App.css'

const initialApplications = []

const exampleApplication = {
  company: 'Acme Studio',
  initials: 'AS',
  color: '#5277e8',
  role: 'Product Designer',
  location: 'Remote',
  status: 'Interviewing',
}

const applicationColorPalette = [
  '#5277e8',
  '#e8793f',
  '#8b5cf6',
  '#21a0a0',
  '#d9576d',
  '#4b5563',
  '#56a36c',
  '#d19a32',
]

const statusClassNames = {
  Interviewing: 'status-interviewing',
  Applied: 'status-applied',
  Saved: 'status-saved',
  Incomplete: 'status-incomplete',
  Accepted: 'status-accepted',
}

const initialFormValues = {
  role: '',
  company: '',
  url: '',
  location: '',
  deadline: '',
  status: 'Saved',
}

const applicationStatuses = [
  'Saved',
  'Incomplete',
  'Applied',
  'Interviewing',
  'Accepted',
]

function getCompanyInitials(companyName) {
  return companyName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

function formatDeadline(deadline) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  }).format(new Date(`${deadline}T12:00:00`))
}

function getDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function ApplicationsPage({
  applications,
  onAddApplication,
  onOpenApplication,
  onUpdateStatus,
  onDeleteApplication,
}) {
  const [searchText, setSearchText] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const normalizedSearch = searchText.trim().toLocaleLowerCase()
  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      !normalizedSearch ||
      application.role.toLocaleLowerCase().includes(normalizedSearch) ||
      application.company.toLocaleLowerCase().includes(normalizedSearch)
    const matchesStatus =
      statusFilter === 'All statuses' || application.status === statusFilter
    return matchesSearch && matchesStatus
  })

  function clearFilters() {
    setSearchText('')
    setStatusFilter('All statuses')
  }

  return (
    <div className="dashboard-content applications-page">
      <section className="welcome-section applications-page-heading" aria-labelledby="my-applications-title">
        <div>
          <p className="eyebrow">YOUR OPPORTUNITIES</p>
          <h1 id="my-applications-title">My Applications</h1>
          <p className="welcome-copy">
            Keep track of all your job and internship applications in one place.
          </p>
        </div>
        <button
          className="primary-button"
          type="button"
          aria-haspopup="dialog"
          onClick={onAddApplication}
        >
          <span aria-hidden="true">+</span>
          Add application
        </button>
      </section>

      {applications.length === 0 ? (
        <section className="empty-applications" aria-live="polite">
          <h2>No applications yet</h2>
          <p>
            You haven&apos;t added any applications yet. Start tracking your
            opportunities by adding your first application.
          </p>
          <button className="primary-button" type="button" onClick={onAddApplication}>
            <span aria-hidden="true">+</span>
            Add application
          </button>
          <article className="example-application" aria-label="Example only, not a saved application">
            <p className="example-application-label">EXAMPLE ONLY - NOT SAVED</p>
            <div className="position-cell">
              <span
                className="company-logo"
                style={{ '--application-color': exampleApplication.color }}
                aria-hidden="true"
              >
                {exampleApplication.initials}
              </span>
              <span className="position-copy">
                <strong>{exampleApplication.role}</strong>
                <span>
                  {exampleApplication.company}
                  <span className="location-separator">·</span>
                  {exampleApplication.location}
                </span>
              </span>
            </div>
            <span className={`example-application-status ${statusClassNames[exampleApplication.status]}`}>
              <span className="status-dot" aria-hidden="true" />
              {exampleApplication.status}
            </span>
          </article>
        </section>
      ) : (
        <>
          <div className="application-filters" role="search">
            <label className="application-search">
              <span className="visually-hidden">Search by job title or company</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.3" />
                <path d="m15.4 15.4 4.1 4.1" />
              </svg>
              <input
                type="search"
                placeholder="Search title or company"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
              />
            </label>
            <label className="application-status-filter">
              <span>Status</span>
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option>All statuses</option>
                {applicationStatuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </label>
            <span className="application-result-count" aria-live="polite">
              {filteredApplications.length} of {applications.length} applications
            </span>
          </div>

          {filteredApplications.length > 0 ? (
            <section className="applications-page-panel" aria-label="All applications">
              <div className="applications-page-table-wrap">
                <div
                  className="applications-page-table"
                  role="table"
                  aria-label="All saved applications"
                >
                  <div className="applications-page-row applications-page-header" role="row">
                    <span role="columnheader">POSITION</span>
                    <span role="columnheader">STATUS</span>
                    <span role="columnheader">LOCATION</span>
                    <span role="columnheader">DEADLINE</span>
                    <span role="columnheader">COLOR</span>
                    <span role="columnheader">ACTIONS</span>
                  </div>
                  {filteredApplications.map((application) => (
                    <div className="applications-page-row" role="row" key={application.id}>
                      <div className="position-cell" role="cell">
                        <span
                          className="company-logo"
                          style={{ '--application-color': application.color }}
                          aria-hidden="true"
                        >
                          {application.initials}
                        </span>
                        <span className="position-copy">
                          <button
                            className="application-title-button"
                            type="button"
                            onClick={() => onOpenApplication(application)}
                          >
                            {application.role}
                          </button>
                          <span>{application.company}</span>
                        </span>
                      </div>
                      <div role="cell">
                        <label className={`status-control ${statusClassNames[application.status]}`}>
                          <span className="status-dot" aria-hidden="true" />
                          <select
                            className="status-select"
                            aria-label={`Update status for ${application.role} at ${application.company}`}
                            value={application.status}
                            onChange={(event) =>
                              onUpdateStatus(application.id, event.target.value)
                            }
                          >
                            {applicationStatuses.map((status) => (
                              <option key={status} value={status}>{status}</option>
                            ))}
                          </select>
                        </label>
                      </div>
                      <span className="application-page-location" role="cell">
                        {application.location || '—'}
                      </span>
                      <span className="deadline-cell" role="cell">
                        {application.deadline ? formatDeadline(application.deadline) : 'No deadline'}
                      </span>
                      <span className="application-page-color" role="cell">
                        <span
                          className="application-color-swatch"
                          style={{ backgroundColor: application.color }}
                          aria-hidden="true"
                        />
                        <span className="visually-hidden">Application color {application.color}</span>
                      </span>
                      <div className="application-page-actions" role="cell">
                        <button
                          className="application-action-button"
                          type="button"
                          onClick={() => onOpenApplication(application)}
                        >
                          Details
                        </button>
                        <button
                          className="application-action-button application-delete-button"
                          type="button"
                          aria-label={`Delete ${application.role} at ${application.company}`}
                          onClick={() => onDeleteApplication(application)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : (
            <section className="empty-applications filtered-empty" aria-live="polite">
              <h2>No matching applications</h2>
              <p>Try another title, company, or status filter.</p>
              <button className="secondary-button" type="button" onClick={clearFilters}>
                Clear filters
              </button>
            </section>
          )}
        </>
      )}
    </div>
  )
}

function App() {
  const [applications, setApplications] = useState(initialApplications)
  const [activePage, setActivePage] = useState('dashboard')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [formValues, setFormValues] = useState({ ...initialFormValues })
  const [formErrors, setFormErrors] = useState({})
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const [viewedMonth, setViewedMonth] = useState(() => {
    const today = new Date()
    return new Date(today.getFullYear(), today.getMonth(), 1)
  })
  const [selectedDate, setSelectedDate] = useState(() => getDateKey(new Date()))
  const [selectedApplicationId, setSelectedApplicationId] = useState(null)
  const [isEditingApplication, setIsEditingApplication] = useState(false)
  const [editValues, setEditValues] = useState(null)
  const [editError, setEditError] = useState('')
  const dialogRef = useRef(null)
  const detailsDialogRef = useRef(null)
  const jobTitleRef = useRef(null)
  const companyRef = useRef(null)
  const urlRef = useRef(null)

  const submittedCount = applications.filter((application) =>
    ['Applied', 'Interviewing'].includes(application.status),
  ).length
  const interviewCount = applications.filter(
    (application) => application.status === 'Interviewing',
  ).length
  const attentionCount = applications.filter((application) =>
    ['Saved', 'Incomplete'].includes(application.status),
  ).length
  const todayKey = getDateKey(new Date())
  const upcomingDeadlines = applications
    .filter((application) => application.deadline && application.deadline >= todayKey)
    .sort((first, second) => first.deadline.localeCompare(second.deadline))
  const selectedApplication = applications.find(
    (application) => application.id === selectedApplicationId,
  )
  const calendarStart = new Date(
    viewedMonth.getFullYear(),
    viewedMonth.getMonth(),
    1 - new Date(viewedMonth.getFullYear(), viewedMonth.getMonth(), 1).getDay(),
  )
  const calendarDates = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(calendarStart)
    date.setDate(calendarStart.getDate() + index)
    return date
  })
  const selectedDateApplications = applications.filter(
    (application) => application.deadline === selectedDate,
  )
  const viewedMonthLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(viewedMonth)
  const selectedDateLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${selectedDate}T12:00:00`))

  function openForm() {
    setFormValues({ ...initialFormValues })
    setFormErrors({})
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setFormValues({ ...initialFormValues })
    setFormErrors({})
  }

  function updateApplicationStatus(applicationId, status) {
    setApplications((currentApplications) =>
      currentApplications.map((application) =>
        application.id === applicationId
          ? { ...application, status }
          : application,
      ),
    )
  }

  function navigateToPage(page) {
    setActivePage(page)
    setIsCalendarOpen(false)
    setIsNotificationsOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function deleteApplication(application) {
    const confirmed = window.confirm(
      `Delete "${application.role}" at ${application.company}? This cannot be undone.`,
    )
    if (!confirmed) return

    setApplications((currentApplications) =>
      currentApplications.filter((currentApplication) => currentApplication.id !== application.id),
    )
    if (selectedApplicationId === application.id) closeApplicationDetails()
  }

  function openApplicationDetails(application) {
    setSelectedApplicationId(application.id)
    setIsEditingApplication(false)
    setEditValues({ ...application })
    setEditError('')
  }

  function closeApplicationDetails() {
    setSelectedApplicationId(null)
    setIsEditingApplication(false)
    setEditValues(null)
    setEditError('')
  }

  function handleEditFieldChange(event) {
    const { name, value } = event.target
    setEditValues((currentValues) => ({ ...currentValues, [name]: value }))
    setEditError('')
  }

  function handleEditSubmit(event) {
    event.preventDefault()
    if (!selectedApplication || !editValues) return

    const cleanedValues = {
      ...editValues,
      role: editValues.role.trim(),
      company: editValues.company.trim(),
      url: (editValues.url || '').trim(),
      location: (editValues.location || '').trim(),
    }

    if (!cleanedValues.role) {
      setEditError('Enter a job title.')
      return
    }
    if (!cleanedValues.company) {
      setEditError('Enter a company name.')
      return
    }

    if (cleanedValues.url) {
      try {
        const postingUrl = new URL(cleanedValues.url)
        if (!['http:', 'https:'].includes(postingUrl.protocol)) {
          setEditError('Enter a valid web address starting with http:// or https://.')
          return
        }
      } catch {
        setEditError('Enter a valid web address starting with http:// or https://.')
        return
      }
    }

    setApplications((currentApplications) =>
      currentApplications.map((application) =>
        application.id === selectedApplication.id
          ? {
              ...application,
              ...cleanedValues,
              initials: getCompanyInitials(cleanedValues.company),
            }
          : application,
      ),
    )
    closeApplicationDetails()
  }

  useEffect(() => {
    if (!isFormOpen && !selectedApplicationId) return undefined

    const previousFocus = document.activeElement
    const dialog = isFormOpen ? dialogRef.current : detailsDialogRef.current
    const firstInput = isFormOpen
      ? dialog?.querySelector('#job-title')
      : dialog?.querySelector('button:not([disabled]), input:not([disabled])')
    firstInput?.focus()

    function handleDialogKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        if (isFormOpen) {
          setIsFormOpen(false)
          setFormValues({ ...initialFormValues })
          setFormErrors({})
        } else {
          setSelectedApplicationId(null)
          setIsEditingApplication(false)
          setEditValues(null)
          setEditError('')
        }
        return
      }

      if (event.key !== 'Tab' || !dialog) return

      const focusableElements = dialog.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled])',
      )
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    window.addEventListener('keydown', handleDialogKeyDown)
    return () => {
      window.removeEventListener('keydown', handleDialogKeyDown)
      previousFocus?.focus()
    }
  }, [isFormOpen, selectedApplicationId])

  function handleFieldChange(event) {
    const { name, value } = event.target
    setFormValues((currentValues) => ({ ...currentValues, [name]: value }))
    if (formErrors[name]) {
      setFormErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    const cleanedValues = {
      role: formValues.role.trim(),
      company: formValues.company.trim(),
      url: formValues.url.trim(),
      location: formValues.location.trim(),
      deadline: formValues.deadline,
      status: formValues.status,
    }
    const errors = {}

    if (!cleanedValues.role) errors.role = 'Enter a job title.'
    if (!cleanedValues.company) errors.company = 'Enter a company name.'

    if (cleanedValues.url) {
      try {
        const postingUrl = new URL(cleanedValues.url)
        if (!['http:', 'https:'].includes(postingUrl.protocol)) {
          errors.url = 'Enter a valid web address starting with http:// or https://.'
        }
      } catch {
        errors.url = 'Enter a valid web address starting with http:// or https://.'
      }
    }

    setFormErrors(errors)
    if (Object.keys(errors).length > 0) {
      if (errors.role) jobTitleRef.current?.focus()
      else if (errors.company) companyRef.current?.focus()
      else urlRef.current?.focus()
      return
    }

    const newApplication = {
      id: globalThis.crypto?.randomUUID
        ? globalThis.crypto.randomUUID()
        : `application-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      company: cleanedValues.company,
      initials: getCompanyInitials(cleanedValues.company),
      color: applicationColorPalette[
        Math.floor(Math.random() * applicationColorPalette.length)
      ],
      role: cleanedValues.role,
      location: cleanedValues.location,
      status: cleanedValues.status,
      deadline: cleanedValues.deadline,
      url: cleanedValues.url,
    }

    setApplications((currentApplications) => [
      ...currentApplications,
      newApplication,
    ])
    closeForm()
  }

  function changeViewedMonth(amount) {
    setViewedMonth((currentMonth) =>
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + amount, 1),
    )
  }

  return (
    <div className="app-shell" id="dashboard">
      <aside className="sidebar">
        <a
          className="brand"
          href="#dashboard"
          aria-label="AppTrack home"
          onClick={(event) => {
            event.preventDefault()
            navigateToPage('dashboard')
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path
                d="M7 23.5 14.8 7l4.3 9.1 2.4-4.8L27 23.5h-5.3l-2.7-5.7-2.8 5.7H7Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span>apptrack</span>
        </a>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          <a
            className={`nav-link ${activePage === 'dashboard' ? 'active' : ''}`}
            href="#dashboard"
            aria-current={activePage === 'dashboard' ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault()
              navigateToPage('dashboard')
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
              <rect x="13.5" y="3.5" width="7" height="4" rx="1.5" />
              <rect x="13.5" y="10.5" width="7" height="10" rx="1.5" />
              <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
            </svg>
            <span>Dashboard</span>
          </a>
          <a
            className={`nav-link ${activePage === 'applications' ? 'active' : ''}`}
            href="#my-applications"
            aria-current={activePage === 'applications' ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault()
              navigateToPage('applications')
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M8 3.5v3M16 3.5v3M4 9.5h16M8 13h3M8 16.5h6" />
            </svg>
            <span>My applications</span>
            <span className="nav-count">{applications.length}</span>
          </a>
        </nav>

        <div className="sidebar-note">
          <span className="note-icon" aria-hidden="true">✦</span>
          <p>Small steps add up.</p>
          <span>Keep your job search moving forward.</span>
        </div>

        <div className="profile">
          <span className="avatar">AT</span>
          <span className="profile-copy">
            <strong>AppTrack user</strong>
            <span>Job seeker</span>
          </span>
          <span className="profile-menu" aria-hidden="true">···</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>{activePage === 'dashboard' ? 'Dashboard' : 'My Applications'}</strong>
          </div>
          <div className="topbar-actions">
            <span className="today-label">
              {new Intl.DateTimeFormat('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              }).format(new Date())}
            </span>
            <div className="notification-menu">
              <button
                className="icon-button notification-button"
                type="button"
                aria-label="Notifications"
                aria-expanded={isNotificationsOpen}
                aria-controls="notification-panel"
                onClick={() => setIsNotificationsOpen((isOpen) => !isOpen)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />
                </svg>
                {upcomingDeadlines.length > 0 && <span className="notification-dot" />}
              </button>
              {isNotificationsOpen && (
                <section
                  className="notification-panel"
                  id="notification-panel"
                  aria-label="Deadline notifications"
                >
                  <div className="notification-panel-heading">
                    <strong>Notifications</strong>
                    {upcomingDeadlines.length > 0 && (
                      <span>{upcomingDeadlines.length}</span>
                    )}
                  </div>
                  {upcomingDeadlines.length > 0 ? (
                    <div className="notification-list">
                      {upcomingDeadlines.map((application) => (
                        <button
                          className="notification-item"
                          type="button"
                          key={application.id}
                          onClick={() => {
                            openApplicationDetails(application)
                            setIsNotificationsOpen(false)
                          }}
                        >
                          <span
                            className="notification-marker"
                            style={{ backgroundColor: application.color }}
                            aria-hidden="true"
                          />
                          <span className="notification-copy">
                            <strong>{application.role}</strong>
                            <span>{application.company}</span>
                          </span>
                          <time dateTime={application.deadline}>
                            {formatDeadline(application.deadline)}
                          </time>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="notifications-empty">You&apos;re all caught up!</p>
                  )}
                </section>
              )}
            </div>
          </div>
        </header>

        {activePage === 'dashboard' ? (
        <div className="dashboard-content">
          <section className="welcome-section" aria-labelledby="welcome-title">
            <div>
              <p className="eyebrow">YOUR JOB SEARCH, IN ONE PLACE</p>
              <h1 id="welcome-title">Your opportunities, organized.</h1>
              <p className="welcome-copy">A little progress every day gets you closer to the right opportunity.</p>
            </div>
            <button
              className="primary-button"
              type="button"
              aria-haspopup="dialog"
              onClick={openForm}
            >
              <span aria-hidden="true">+</span>
              Add application
            </button>
          </section>

          <section className="stats-grid" aria-label="Application summary">
            <article className="stat-card">
              <div className="stat-topline">
                <span className="stat-icon icon-blue" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3.5v3M16 3.5v3M4 9.5h16" /></svg>
                </span>
                <span className="stat-caption">ALL TIME</span>
              </div>
              <div className="stat-number">{applications.length}</div>
              <div className="stat-label">Total applications</div>
            </article>
            <article className="stat-card">
              <div className="stat-topline">
                <span className="stat-icon icon-green" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="m5 12 4.5 4.5L19 7" /></svg>
                </span>
                <span className="stat-caption">IN PROGRESS</span>
              </div>
              <div className="stat-number">{submittedCount}</div>
              <div className="stat-label">Submitted</div>
            </article>
            <article className="stat-card">
              <div className="stat-topline">
                <span className="stat-icon icon-orange" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7M4 8h16l-1 12H5L4 8Z" /><path d="M4.5 12h15M10 12v2h4v-2" /></svg>
                </span>
                <span className="stat-caption">NEXT STEP</span>
              </div>
              <div className="stat-number">{interviewCount}</div>
              <div className="stat-label">Interviewing</div>
            </article>
            <article className="stat-card">
              <div className="stat-topline">
                <span className="stat-icon icon-red" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M12 3.5 21 20H3l9-16.5Z" /><path d="M12 9v4.5M12 17h.01" /></svg>
                </span>
                <span className="stat-caption">TO REVIEW</span>
              </div>
              <div className="stat-number">{attentionCount}</div>
              <div className="stat-label">Need attention</div>
            </article>
          </section>

          <div className="dashboard-columns">
            <section className="applications-panel" id="applications" aria-labelledby="applications-title">
              <div className="panel-heading">
                <div>
                  <h2 id="applications-title">My applications</h2>
                  <p>Your opportunities at a glance</p>
                </div>
                <a
                  className="text-link"
                  href="#my-applications"
                  onClick={(event) => {
                    event.preventDefault()
                    navigateToPage('applications')
                  }}
                >
                  View all <span aria-hidden="true">→</span>
                </a>
              </div>

              <div className="application-table" role="table" aria-label="Your applications">
                <div className="table-header" role="row">
                  <span role="columnheader">POSITION</span>
                  <span role="columnheader">STATUS</span>
                  <span role="columnheader">DEADLINE</span>
                  <span className="table-action-heading" role="columnheader"> </span>
                </div>
                {applications.map((application) => (
                  <div className="application-row" role="row" key={application.id}>
                    <div className="position-cell" role="cell">
                      <span
                        className="company-logo"
                        style={{ '--application-color': application.color }}
                        aria-hidden="true"
                      >
                        {application.initials}
                      </span>
                      <span className="position-copy">
                        <button
                          className="application-title-button"
                          type="button"
                          onClick={() => openApplicationDetails(application)}
                        >
                          {application.role}
                        </button>
                        <span>
                          {application.company}
                          {application.location && (
                            <>
                              <span className="location-separator">·</span>
                              {application.location}
                            </>
                          )}
                        </span>
                      </span>
                    </div>
                    <div role="cell">
                      <label className={`status-control ${statusClassNames[application.status]}`}>
                        <span className="status-dot" aria-hidden="true" />
                        <select
                          className="status-select"
                          aria-label={`Update status for ${application.role} at ${application.company}`}
                          value={application.status}
                          onChange={(event) =>
                            updateApplicationStatus(application.id, event.target.value)
                          }
                        >
                          {applicationStatuses.map((status) => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <span className="deadline-cell" role="cell">
                      {application.deadline ? formatDeadline(application.deadline) : 'No deadline'}
                    </span>
                    <button
                      className="row-menu"
                      type="button"
                      aria-label={`View details for ${application.role} at ${application.company}`}
                      onClick={() => openApplicationDetails(application)}
                    >
                      ···
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <aside className="right-column" aria-label="Job search reminders">
              <section className="deadlines-panel" aria-labelledby="deadlines-title">
                <div className="panel-heading compact-heading">
                  <div>
                    <h2 id="deadlines-title">Coming up</h2>
                    <p>Keep an eye on these</p>
                  </div>
                  <button
                    className="calendar-mark"
                    type="button"
                    aria-label={isCalendarOpen ? 'Close calendar' : 'Open calendar'}
                    aria-expanded={isCalendarOpen}
                    aria-controls="calendar-panel"
                    onClick={() => setIsCalendarOpen((isOpen) => !isOpen)}
                  >
                    <svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3.5v3M16 3.5v3M4 9.5h16" /></svg>
                  </button>
                </div>
                {isCalendarOpen && (
                  <div className="calendar-panel" id="calendar-panel">
                    <div className="calendar-month-heading">
                      <button
                        className="calendar-nav-button"
                        type="button"
                        aria-label="Previous month"
                        onClick={() => changeViewedMonth(-1)}
                      >
                        ‹
                      </button>
                      <strong>{viewedMonthLabel}</strong>
                      <button
                        className="calendar-nav-button"
                        type="button"
                        aria-label="Next month"
                        onClick={() => changeViewedMonth(1)}
                      >
                        ›
                      </button>
                    </div>
                    <div className="calendar-weekdays" aria-hidden="true">
                      {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                        <span key={day}>{day}</span>
                      ))}
                    </div>
                    <div className="calendar-grid" role="grid" aria-label={viewedMonthLabel}>
                      {calendarDates.map((date) => {
                        const dateKey = getDateKey(date)
                        const dateApplications = applications.filter(
                          (application) => application.deadline === dateKey,
                        )
                        const isSelected = dateKey === selectedDate
                        const isToday = dateKey === todayKey
                        const isCurrentMonth = date.getMonth() === viewedMonth.getMonth()
                        const dayClassNames = [
                          'calendar-day',
                          isSelected && 'is-selected',
                          isToday && 'is-today',
                          !isCurrentMonth && 'is-outside-month',
                        ].filter(Boolean).join(' ')

                        return (
                          <button
                            className={dayClassNames}
                            type="button"
                            key={dateKey}
                            role="gridcell"
                            aria-label={`${new Intl.DateTimeFormat('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            }).format(date)}${dateApplications.length ? `, ${dateApplications.length} application deadline${dateApplications.length === 1 ? '' : 's'}` : ''}`}
                            aria-current={isToday ? 'date' : undefined}
                            aria-pressed={isSelected}
                            onClick={() => {
                              setSelectedDate(dateKey)
                              if (!isCurrentMonth) {
                                setViewedMonth(new Date(date.getFullYear(), date.getMonth(), 1))
                              }
                            }}
                          >
                            <span>{date.getDate()}</span>
                            {dateApplications.length > 0 && (
                              <span className="calendar-indicators" aria-hidden="true">
                                {dateApplications.map((application) => (
                                  <span
                                    className="calendar-indicator"
                                    key={application.id}
                                    style={{ backgroundColor: application.color }}
                                  />
                                ))}
                              </span>
                            )}
                          </button>
                        )
                      })}
                    </div>
                    <div className="selected-date-deadlines">
                      <p>{selectedDateLabel}</p>
                      {selectedDateApplications.length > 0 ? (
                        selectedDateApplications.map((application) => (
                          <button
                            className="calendar-deadline"
                            type="button"
                            key={application.id}
                            onClick={() => openApplicationDetails(application)}
                          >
                            <span
                              className="calendar-deadline-marker"
                              style={{ backgroundColor: application.color }}
                              aria-hidden="true"
                            />
                            <span>
                              <strong>{application.role}</strong>
                              <span>{application.company}</span>
                            </span>
                          </button>
                        ))
                      ) : (
                        <span className="calendar-empty-date">No deadlines on this date.</span>
                      )}
                    </div>
                  </div>
                )}
                <div className="deadline-list">
                  {upcomingDeadlines.length > 0 ? (
                    upcomingDeadlines.map((application) => (
                      <button
                        className="deadline-item"
                        type="button"
                        key={application.id}
                        onClick={() => openApplicationDetails(application)}
                      >
                        <span
                          className="deadline-marker"
                          style={{ backgroundColor: application.color }}
                        />
                        <div>
                          <strong>{application.role}</strong>
                          <span>{application.company} · Application due</span>
                        </div>
                        <time dateTime={application.deadline}>
                          {formatDeadline(application.deadline)}
                        </time>
                      </button>
                    ))
                  ) : (
                    <p className="empty-deadlines">No upcoming deadlines.</p>
                  )}
                </div>
                <a
                  className="calendar-link"
                  href="#my-applications"
                  onClick={(event) => {
                    event.preventDefault()
                    navigateToPage('applications')
                  }}
                >
                  See applications <span aria-hidden="true">→</span>
                </a>
              </section>

              <section className="encouragement-card">
                <span className="encouragement-icon" aria-hidden="true">✦</span>
                <p className="encouragement-label">A NOTE FOR YOU</p>
                <h2>Every application is a step forward.</h2>
                <p>Stay consistent, celebrate the small wins, and trust your progress.</p>
                <span className="sparkle sparkle-one" aria-hidden="true">✳</span>
                <span className="sparkle sparkle-two" aria-hidden="true">✦</span>
              </section>
            </aside>
          </div>
        </div>
        ) : (
          <ApplicationsPage
            applications={applications}
            onAddApplication={openForm}
            onOpenApplication={openApplicationDetails}
            onUpdateStatus={updateApplicationStatus}
            onDeleteApplication={deleteApplication}
          />
        )}
      </main>

      {isFormOpen && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeForm()
          }}
        >
          <section
            ref={dialogRef}
            className="application-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-dialog-title"
            aria-describedby="application-dialog-description"
          >
            <div className="dialog-heading">
              <div>
                <p className="dialog-eyebrow">NEW OPPORTUNITY</p>
                <h2 id="application-dialog-title">Add an application</h2>
                <p id="application-dialog-description">
                  Keep the details together so you can stay on top of your search.
                </p>
              </div>
              <button
                className="dialog-close"
                type="button"
                aria-label="Close application form"
                onClick={closeForm}
              >
                ×
              </button>
            </div>

            <form className="application-form" noValidate onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="job-title">Job title <span aria-hidden="true">*</span></label>
                  <input
                    ref={jobTitleRef}
                    autoComplete="organization-title"
                    id="job-title"
                    name="role"
                    type="text"
                    placeholder="e.g. Product Designer"
                    value={formValues.role}
                    onChange={handleFieldChange}
                    aria-invalid={Boolean(formErrors.role)}
                    aria-describedby={formErrors.role ? 'job-title-error' : undefined}
                    required
                  />
                  {formErrors.role && <p className="field-error" id="job-title-error">{formErrors.role}</p>}
                </div>

                <div className="form-field">
                  <label htmlFor="company-name">Company name <span aria-hidden="true">*</span></label>
                  <input
                    ref={companyRef}
                    autoComplete="organization"
                    id="company-name"
                    name="company"
                    type="text"
                    placeholder="e.g. Acme Inc."
                    value={formValues.company}
                    onChange={handleFieldChange}
                    aria-invalid={Boolean(formErrors.company)}
                    aria-describedby={formErrors.company ? 'company-name-error' : undefined}
                    required
                  />
                  {formErrors.company && <p className="field-error" id="company-name-error">{formErrors.company}</p>}
                </div>

                <div className="form-field form-field-wide">
                  <label htmlFor="posting-url">Job posting URL <span className="optional-label">Optional</span></label>
                  <input
                    ref={urlRef}
                    autoComplete="url"
                    id="posting-url"
                    name="url"
                    type="url"
                    inputMode="url"
                    placeholder="https://company.com/careers/job"
                    value={formValues.url}
                    onChange={handleFieldChange}
                    aria-invalid={Boolean(formErrors.url)}
                    aria-describedby={formErrors.url ? 'posting-url-error' : undefined}
                  />
                  {formErrors.url && <p className="field-error" id="posting-url-error">{formErrors.url}</p>}
                </div>

                <div className="form-field">
                  <label htmlFor="application-location">Location <span className="optional-label">Optional</span></label>
                  <input
                    autoComplete="address-level2"
                    id="application-location"
                    name="location"
                    type="text"
                    placeholder="e.g. Remote or Chicago, IL"
                    value={formValues.location}
                    onChange={handleFieldChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="application-deadline">Application deadline <span className="optional-label">Optional</span></label>
                  <input
                    id="application-deadline"
                    name="deadline"
                    type="date"
                    value={formValues.deadline}
                    onChange={handleFieldChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="application-status">Application status</label>
                  <select
                    id="application-status"
                    name="status"
                    value={formValues.status}
                    onChange={handleFieldChange}
                  >
                    {applicationStatuses.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="required-note"><span aria-hidden="true">*</span> Required fields</p>
              <div className="form-actions">
                <button className="secondary-button" type="button" onClick={closeForm}>
                  Cancel
                </button>
                <button className="primary-button" type="submit">
                  Save application
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {selectedApplication && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeApplicationDetails()
          }}
        >
          <section
            ref={detailsDialogRef}
            className="application-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-details-title"
          >
            <div className="dialog-heading">
              <div>
                <p className="dialog-eyebrow">
                  {isEditingApplication ? 'UPDATE OPPORTUNITY' : 'APPLICATION DETAILS'}
                </p>
                <h2 id="application-details-title">
                  {isEditingApplication ? 'Edit application' : selectedApplication.role}
                </h2>
                <p>{isEditingApplication ? 'Update your application details and color.' : selectedApplication.company}</p>
              </div>
              <button
                className="dialog-close"
                type="button"
                aria-label="Close application details"
                onClick={closeApplicationDetails}
              >
                ×
              </button>
            </div>

            {isEditingApplication && editValues ? (
              <form className="application-form" noValidate onSubmit={handleEditSubmit}>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="edit-job-title">Job title</label>
                    <input
                      id="edit-job-title"
                      name="role"
                      type="text"
                      value={editValues.role}
                      onChange={handleEditFieldChange}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="edit-company-name">Company name</label>
                    <input
                      id="edit-company-name"
                      name="company"
                      type="text"
                      value={editValues.company}
                      onChange={handleEditFieldChange}
                      required
                    />
                  </div>
                  <div className="form-field form-field-wide">
                    <label htmlFor="edit-posting-url">Job posting URL</label>
                    <input
                      id="edit-posting-url"
                      name="url"
                      type="url"
                      value={editValues.url || ''}
                      onChange={handleEditFieldChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="edit-application-location">Location</label>
                    <input
                      id="edit-application-location"
                      name="location"
                      type="text"
                      value={editValues.location || ''}
                      onChange={handleEditFieldChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="edit-application-deadline">Application deadline</label>
                    <input
                      id="edit-application-deadline"
                      name="deadline"
                      type="date"
                      value={editValues.deadline || ''}
                      onChange={handleEditFieldChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="edit-application-status">Application status</label>
                    <select
                      id="edit-application-status"
                      name="status"
                      value={editValues.status}
                      onChange={handleEditFieldChange}
                    >
                      {applicationStatuses.map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="edit-application-color">Application color</label>
                    <input
                      className="color-picker"
                      id="edit-application-color"
                      name="color"
                      type="color"
                      value={editValues.color}
                      onChange={handleEditFieldChange}
                    />
                  </div>
                </div>
                {editError && <p className="field-error" role="alert">{editError}</p>}
                <div className="form-actions">
                  <button
                    className="secondary-button"
                    type="button"
                    onClick={() => {
                      setIsEditingApplication(false)
                      setEditValues({ ...selectedApplication })
                      setEditError('')
                    }}
                  >
                    Cancel
                  </button>
                  <button className="primary-button" type="submit">Save changes</button>
                </div>
              </form>
            ) : (
              <div className="application-details">
                <div className="detail-color">
                  <span
                    className="detail-color-swatch"
                    style={{ backgroundColor: selectedApplication.color }}
                    aria-hidden="true"
                  />
                  <span>Application color</span>
                </div>
                <dl className="detail-list">
                  <div>
                    <dt>Company</dt>
                    <dd>{selectedApplication.company}</dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>{selectedApplication.location || 'Not specified'}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>{selectedApplication.status}</dd>
                  </div>
                  <div>
                    <dt>Deadline</dt>
                    <dd>{selectedApplication.deadline ? formatDeadline(selectedApplication.deadline) : 'No deadline'}</dd>
                  </div>
                  {selectedApplication.url && (
                    <div className="detail-list-wide">
                      <dt>Job posting</dt>
                      <dd><a href={selectedApplication.url} target="_blank" rel="noreferrer">{selectedApplication.url}</a></dd>
                    </div>
                  )}
                </dl>
                <div className="form-actions">
                  <button
                    className="secondary-button"
                    type="button"
                    onClick={closeApplicationDetails}
                  >
                    Close
                  </button>
                  <button
                    className="primary-button"
                    type="button"
                    onClick={() => {
                      setEditValues({ ...selectedApplication })
                      setIsEditingApplication(true)
                    }}
                  >
                    Edit application
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default App
