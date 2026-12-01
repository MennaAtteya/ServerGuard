
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [reports, setReports] = useState([])
  const [allReports, setAllReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reportsLoading, setReportsLoading] = useState(false)
  const [reportsError, setReportsError] = useState('')
  const [activePage, setActivePage] = useState('dashboard')

  useEffect(() => {
    async function fetchLatestReports() {
      try {
        const response = await fetch('/api/reports')

        if (!response.ok) {
          throw new Error('Failed to fetch reports')
        }

        const data = await response.json()
        setReports(data)
        setError('')
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchLatestReports()
    const interval = setInterval(fetchLatestReports, 5000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (activePage !== 'reports') {
      return
    }

    async function fetchAllReports() {
      setReportsLoading(true)
      try {
        const response = await fetch('/api/reports/all')

        if (!response.ok) {
          throw new Error('Failed to fetch all reports')
        }

        const data = await response.json()
        setAllReports(data)
        setReportsError('')
      } catch (err) {
        setReportsError(err.message)
      } finally {
        setReportsLoading(false)
      }
    }

    fetchAllReports()
  }, [activePage])

  const latestReport = reports[0]

  const stats = [
    {
      title: 'CPU Usage',
      value: latestReport ? `${latestReport.cpu}%` : '--',
      description: 'Processor utilization',
    },
    {
      title: 'Memory Usage',
      value: latestReport ? `${latestReport.memory}%` : '--',
      description: 'RAM utilization',
    },
    {
      title: 'Disk Usage',
      value: latestReport ? `${latestReport.disk}%` : '--',
      description: 'Storage utilization',
    },
    {
      title: 'Network Sent',
      value: latestReport ? `${latestReport.network_sent} MB` : '--',
      description: 'Total data sent',
    },
  ]

  const networkStats = [
    {
      title: 'Data Sent',
      value: latestReport ? `${latestReport.network_sent} MB` : '--',
    },
    {
      title: 'Data Received',
      value: latestReport ? `${latestReport.network_received} MB` : '--',
    },
  ]

  function renderDashboard() {
    return (
      <>
        <section className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.title}>
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
              <span>{stat.description}</span>
            </div>
          ))}
        </section>

        <section className="content-grid">
          <div className="panel latest-report-panel">
            <div className="latest-report-header">
              <div>
                <h3>Latest System Report</h3>
                <p>Most recent saved monitoring data</p>
              </div>
              <span className="latest-report-id">
                {latestReport ? `#${latestReport.id}` : 'No report'}
              </span>
            </div>

            <div className="latest-report-timestamp">
              <span>Timestamp</span>
              <strong>{latestReport?.timestamp || 'No reports available'}</strong>
            </div>

            <div className="latest-report-metrics">
              {[
                { label: 'CPU', value: latestReport?.cpu },
                { label: 'RAM', value: latestReport?.memory },
                { label: 'Disk', value: latestReport?.disk },
              ].map((metric) => (
                <div className="latest-report-metric" key={metric.label}>
                  <span>{metric.label}</span>
                  <strong>{metric.value != null ? `${metric.value}%` : '--'}</strong>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="reports-cta"
              onClick={() => setActivePage('reports')}
            >
              View All Reports <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="panel">
            <h3>Network Monitoring</h3>
            <p>Latest network statistics</p>
            <div className="network-info">
              {networkStats.map((item) => (
                <div key={item.title}>
                  <span>{item.title}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="panel processes-panel">
          <h3>System Reports</h3>
          <p>Latest saved reports from SQLite</p>

          <div className="reports-list">
            {reports.map((report) => (
              <div className="report-row" key={report.id}>
                <strong>#{report.id}</strong>
                <span>CPU: {report.cpu}%</span>
                <span>RAM: {report.memory}%</span>
                <span>Disk: {report.disk}%</span>
              </div>
            ))}
          </div>

          {!loading && reports.length === 0 && (
            <div className="empty-state">No reports found.</div>
          )}
        </section>
      </>
    )
  }

  function renderMonitoring() {
    return (
      <>
        <section className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.title}>
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
              <span>{stat.description}</span>
            </div>
          ))}
        </section>

        <section className="content-grid">
          <div className="panel">
            <h3>Resource Utilization</h3>
            <p>Latest server resource usage</p>

            {[
              { name: 'CPU', value: latestReport?.cpu },
              { name: 'Memory', value: latestReport?.memory },
              { name: 'Disk', value: latestReport?.disk },
            ].map((item) => (
              <div className="monitor-item" key={item.name}>
                <div className="monitor-heading">
                  <span>{item.name}</span>
                  <strong>
                    {item.value != null ? `${item.value}%` : '--'}
                  </strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(100, Math.max(0, Number(item.value) || 0))}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="panel">
            <h3>Network Statistics</h3>
            <p>Network counters since system boot</p>
            <div className="network-info">
              {networkStats.map((item) => (
                <div key={item.title}>
                  <span>{item.title}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="panel">
          <h3>Monitoring Status</h3>
          <p>
            {latestReport
              ? `Latest saved report: #${latestReport.id}`
              : 'Waiting for monitoring data'}
          </p>
          <p>
            Last update: {latestReport?.timestamp || 'Not available'}
          </p>
          <p>
            {latestReport
              ? 'Monitoring data is being received from the agent.'
              : 'Start the Python monitoring agent to collect data.'}
          </p>
        </section>
      </>
    )
  }
  function renderReports() {
    return (
      <section className="panel">
        <h3>Reports History</h3>
        <p>Complete history of saved system reports</p>

        <div className="reports-table-container">
          <table className="reports-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Timestamp</th>
                <th>CPU</th>
                <th>Memory</th>
                <th>Disk</th>
                <th>Network Sent</th>
                <th>Network Received</th>
              </tr>
            </thead>

            <tbody>
              {allReports.map((report) => (
                <tr key={report.id}>
                  <td>#{report.id}</td>
                  <td>{report.timestamp}</td>
                  <td>{report.cpu}%</td>
                  <td>{report.memory}%</td>
                  <td>{report.disk}%</td>
                  <td>{report.network_sent} MB</td>
                  <td>{report.network_received} MB</td>
                </tr>
              ))}
            </tbody>
          </table>

          {!reportsLoading && !reportsError && allReports.length === 0 && (
            <p className="empty-state">No reports available.</p>
          )}
          {reportsLoading && <p>Loading reports...</p>}
          {reportsError && (
            <p className="error-message">API Error: {reportsError}</p>
          )}
        </div>
      </section>
    )
  }
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <h2>ServerGuard</h2>
        </div>

        <p className="menu-label">MAIN MENU</p>

        <nav>
          <button
            className={`nav-link ${activePage === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActivePage('dashboard')}
          >
            ▦ Dashboard
          </button>

          <button
            type="button"
            className={`nav-link ${activePage === 'monitoring' ? 'active' : ''}`}
            onClick={() => setActivePage('monitoring')}
          >
            ◉ Monitoring
          </button>

          <button
            type="button"
            className={`nav-link ${activePage === 'reports' ? 'active' : ''}`}
            onClick={() => setActivePage('reports')}
          >
            ▤ Reports
          </button>
        </nav>

        <div
          className={`sidebar-status ${error || reportsError ? 'disconnected' : ''}`}
        >
          <span className="status-dot" />
          System Monitoring
          <small>
            {error || reportsError ? 'API Disconnected' : 'API Connected'}
          </small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>
              {activePage === 'dashboard'
                ? 'Dashboard'
                : activePage === 'monitoring'
                  ? 'Monitoring'
                  : 'Reports'}
            </h1>
            <p>
              {activePage === 'dashboard'
                ? 'Monitor your server performance'
                : activePage === 'monitoring'
                  ? 'Live system performance and resource usage'
                  : 'Complete history of saved system reports'}
            </p>
          </div>

          <div
            className={`server-status ${error || reportsError ? 'disconnected' : ''}`}
          >
            <span className="status-dot" />
            {error || reportsError ? 'API Disconnected' : 'API Connected'}
          </div>
        </header>

        {activePage === 'reports' ? (
          renderReports()
        ) : loading ? (
          <p>Loading reports...</p>
        ) : error ? (
          <p className="error-message">API Error: {error}</p>
        ) : activePage === 'dashboard' ? (
          renderDashboard()
        ) : (
          renderMonitoring()
        )}

        <footer>ServerGuard Monitoring System</footer>
      </main>
    </div>
  )
}

export default App
