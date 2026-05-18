import { useState, useMemo, useEffect, useRef } from 'react'
import { AlertTriangle, CheckCircle2, Clock, Minus, ChevronRight, Sparkles, ChevronLeft } from 'lucide-react'
import { CLIENTS_SEED, STATUS_META } from './data'
import Flyout from './components/Flyout'

const FILTERS = ['All', 'Ready', 'Needs Review', 'Submitted', 'Draft']
const PAGE_SIZE = 50
const BATCH_LIMIT = 250

function StatusBadge({ status }) {
  const m = STATUS_META[status] || STATUS_META['Draft']
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '2px 9px', borderRadius: 'var(--radius-full)',
      fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap',
      background: m.bg, color: m.text, border: `1px solid ${m.border}`,
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: m.dot, flexShrink: 0 }} />
      {status}
    </span>
  )
}

function SigCell({ sig }) {
  if (sig === 'Signed') return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--c-success-text)' }}>
      <CheckCircle2 size={12} /> Signed
    </span>
  )
  if (sig === 'Pending') return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--c-warning-text)' }}>
      <Clock size={12} /> Pending
    </span>
  )
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--c-text-tertiary)' }}>
      <Minus size={12} /> Not sent
    </span>
  )
}

function ProgressBar({ pct }) {
  const color = pct === 100 ? 'var(--c-success)' : pct >= 80 ? 'var(--c-warning)' : 'var(--c-danger)'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height: 3, background: 'var(--c-border)', borderRadius: 2, minWidth: 60 }}>
        <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 2, transition: 'width 0.3s' }} />
      </div>
      <span style={{ fontSize: 11, color: 'var(--c-text-tertiary)', minWidth: 28 }}>{pct}%</span>
    </div>
  )
}

function StatCard({ label, count, color, active, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: active ? 'var(--c-bg)' : 'var(--c-bg-secondary)',
        border: `1px solid ${active ? 'var(--c-border-strong)' : 'var(--c-border)'}`,
        borderRadius: 'var(--radius-lg)', padding: '14px 16px',
        cursor: 'pointer', transition: 'all 0.12s',
        boxShadow: active ? '0 1px 4px rgba(15,23,42,0.06)' : 'none',
      }}
    >
      <div style={{ fontSize: 11, color: 'var(--c-text-tertiary)', fontWeight: 500, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 600, color }}>{count}</div>
    </div>
  )
}

function Pagination({ currentPage, totalPages, onPage }) {
  const pages = []
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1) {
      pages.push(p)
    }
  }

  const items = []
  for (let i = 0; i < pages.length; i++) {
    if (i > 0 && pages[i] - pages[i - 1] > 1) {
      items.push('…')
    }
    items.push(pages[i])
  }

  const btnStyle = (active) => ({
    minWidth: 28, height: 28, padding: '0 6px',
    fontSize: 12, borderRadius: 'var(--radius-sm)',
    fontWeight: active ? 600 : 400,
    background: active ? 'var(--c-bg-tertiary)' : 'var(--c-bg)',
    color: active ? 'var(--c-text-primary)' : 'var(--c-text-secondary)',
    border: `1px solid ${active ? 'var(--c-border-strong)' : 'var(--c-border)'}`,
  })

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
      <button
        disabled={currentPage === 1}
        onClick={() => onPage(currentPage - 1)}
        style={btnStyle(false)}
      >
        <ChevronLeft size={12} />
      </button>
      {items.map((item, i) =>
        item === '…' ? (
          <span key={`ellipsis-${i}`} style={{ fontSize: 12, color: 'var(--c-text-tertiary)', padding: '0 4px' }}>…</span>
        ) : (
          <button
            key={item}
            onClick={() => onPage(item)}
            style={btnStyle(item === currentPage)}
          >
            {item}
          </button>
        )
      )}
      <button
        disabled={currentPage === totalPages}
        onClick={() => onPage(currentPage + 1)}
        style={btnStyle(false)}
      >
        <ChevronRight size={12} />
      </button>
    </div>
  )
}

export default function App() {
  const [clients, setClients] = useState(CLIENTS_SEED.map(c => ({ ...c })))
  const [filter, setFilter] = useState('All')
  const [selectedId, setSelectedId] = useState(null)
  const [hoveredId, setHoveredId] = useState(null)
  const [selectedIds, setSelectedIds] = useState(new Set())
  const [currentPage, setCurrentPage] = useState(1)
  const [nextBatchNum, setNextBatchNum] = useState(2)

  const headerCheckRef = useRef(null)

  useEffect(() => { setCurrentPage(1) }, [filter])

  const counts = useMemo(() => ({
    All:           clients.length,
    Ready:         clients.filter(c => c.status === 'Ready').length,
    'Needs Review':clients.filter(c => c.status === 'Needs Review').length,
    Submitted:     clients.filter(c => c.status === 'Submitted').length,
    Draft:         clients.filter(c => c.status === 'Draft').length,
  }), [clients])

  const filtered = useMemo(() =>
    filter === 'All' ? clients : clients.filter(c => c.status === filter),
    [clients, filter]
  )

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)

  const paginated = useMemo(() => {
    const page = Math.min(currentPage, Math.max(1, totalPages))
    return filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  }, [filtered, currentPage, totalPages])

  const readyIdsOnPage = useMemo(
    () => paginated.filter(c => c.status === 'Ready').map(c => c.id),
    [paginated]
  )

  const selectedOnPage = readyIdsOnPage.filter(id => selectedIds.has(id))
  const pageCheckState =
    selectedOnPage.length === 0 ? 'none'
    : selectedOnPage.length === readyIdsOnPage.length ? 'all'
    : 'some'

  useEffect(() => {
    if (headerCheckRef.current) {
      headerCheckRef.current.indeterminate = pageCheckState === 'some'
    }
  }, [pageCheckState])

  function toggleId(id) {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else if (next.size < BATCH_LIMIT) next.add(id)
      return next
    })
  }

  function togglePage() {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (pageCheckState === 'all') {
        readyIdsOnPage.forEach(id => next.delete(id))
      } else {
        for (const id of readyIdsOnPage) {
          if (next.size >= BATCH_LIMIT) break
          next.add(id)
        }
      }
      return next
    })
  }

  const selectedClient = clients.find(c => c.id === selectedId) ?? null

  function timestamp() {
    const now = new Date()
    const hr = now.getHours(), mn = String(now.getMinutes()).padStart(2, '0')
    const ampm = hr >= 12 ? 'PM' : 'AM'
    const hr12 = hr > 12 ? hr - 12 : hr || 12
    return `Mar 3, 2026 · ${hr12}:${mn} ${ampm}`
  }

  function handleApprove(id) {
    setClients(prev => prev.map(c => c.id === id
      ? { ...c, status: 'Submitted', submittedAt: timestamp(), batchNum: nextBatchNum }
      : c
    ))
    setSelectedIds(prev => { const next = new Set(prev); next.delete(id); return next })
    setNextBatchNum(n => n + 1)
  }

  function handleSubmitBatch() {
    const count = selectedIds.size
    if (!count) return
    if (window.confirm(`Submit ${count} selected registration${count !== 1 ? 's' : ''} to myUSCIS?`)) {
      const ts = timestamp()
      const batchNum = nextBatchNum
      setClients(prev => prev.map(c =>
        selectedIds.has(c.id)
          ? { ...c, status: 'Submitted', submittedAt: ts, batchNum }
          : c
      ))
      setSelectedIds(new Set())
      setNextBatchNum(n => n + 1)
    }
  }

  const STAT_DEFS = [
    { key: 'All',           label: 'Total',        color: 'var(--c-text-primary)'   },
    { key: 'Ready',         label: 'Ready',        color: 'var(--c-success-text)'   },
    { key: 'Submitted',     label: 'Submitted',    color: 'var(--c-info-text)'      },
    { key: 'Needs Review',  label: 'Needs Review', color: 'var(--c-warning-text)'   },
    { key: 'Draft',         label: 'Draft',        color: 'var(--c-text-secondary)' },
  ]

  const completionPct = Math.round((counts.Submitted / clients.length) * 100)
  const safePage = Math.min(currentPage, Math.max(1, totalPages))
  const rangeStart = (safePage - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(safePage * PAGE_SIZE, filtered.length)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--c-bg-secondary)' }}>

      {/* Top bar */}
      <div style={{
        background: 'var(--c-bg)', borderBottom: '1px solid var(--c-border)',
        padding: '0 32px', position: 'sticky', top: 0, zIndex: 30,
      }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: 56,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 'var(--radius-md)',
                background: 'var(--c-text-primary)', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#fff', letterSpacing: '-0.03em' }}>A</span>
              </div>
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--c-text-primary)' }}>Alma</span>
            </div>
            <span style={{ color: 'var(--c-border)', fontSize: 18 }}>·</span>
            <span style={{ fontSize: 13, color: 'var(--c-text-secondary)' }}>H-1B Registration 2026</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 12, color: 'var(--c-warning-text)', fontWeight: 500, background: 'var(--c-warning-bg)', border: '1px solid var(--c-warning-border)', padding: '3px 10px', borderRadius: 'var(--radius-full)' }}>
              8 days remaining
            </span>
            <button style={{ fontSize: 12 }}>Sarah Chen, Esq.</button>
          </div>
        </div>
      </div>

      {/* Batch selection banner */}
      {selectedIds.size > 0 && (
        <div style={{
          position: 'sticky', top: 56, zIndex: 25,
          background: 'var(--c-info-bg)', borderBottom: '1px solid var(--c-info-border)',
          padding: '10px 32px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span style={{ fontSize: 13, color: 'var(--c-info-text)', fontWeight: 500 }}>
            {selectedIds.size} registration{selectedIds.size !== 1 ? 's' : ''} selected
            {selectedIds.size < BATCH_LIMIT
              ? <> &nbsp;·&nbsp; <span style={{ fontWeight: 400 }}>{BATCH_LIMIT - selectedIds.size} slots remaining</span></>
              : <> &nbsp;·&nbsp; <span style={{ fontWeight: 600 }}>Batch limit reached</span></>
            }
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setSelectedIds(new Set())} style={{ fontSize: 12 }}>
              Clear selection
            </button>
            <button className="btn-primary" onClick={handleSubmitBatch} style={{ fontSize: 12 }}>
              Submit batch ({selectedIds.size})
            </button>
          </div>
        </div>
      )}

      {/* Main content */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 32px' }}>

        {/* Page header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 600, color: 'var(--c-text-primary)', marginBottom: 4 }}>
              Registration Dashboard
            </h1>
            <p style={{ fontSize: 13, color: 'var(--c-text-secondary)' }}>
              Window: Mar 1–14, 2026 &nbsp;·&nbsp; $215 / registration &nbsp;·&nbsp;
              <span style={{ color: completionPct === 100 ? 'var(--c-success-text)' : 'var(--c-text-secondary)' }}>
                {counts.Submitted} of {clients.length} submitted ({completionPct}%)
              </span>
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => window.alert('AI prioritization would surface here — connected to your AI copilot.')}
              style={{ fontSize: 12 }}
            >
              <Sparkles size={13} /> Ask AI
            </button>
            <button
              className="btn-primary"
              onClick={() => {
                setSelectedIds(prev => {
                  const next = new Set(prev)
                  for (const c of clients.filter(c => c.status === 'Ready')) {
                    if (next.size >= BATCH_LIMIT) break
                    next.add(c.id)
                  }
                  return next
                })
              }}
              style={{ fontSize: 12 }}
              title={counts.Ready > BATCH_LIMIT ? `Selects first ${BATCH_LIMIT} of ${counts.Ready} Ready` : undefined}
            >
              Select all Ready ({counts.Ready})
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 11, color: 'var(--c-text-tertiary)' }}>
            <span>Season progress</span>
            <span>{counts.Submitted}/{clients.length} submitted</span>
          </div>
          <div style={{ height: 4, background: 'var(--c-border)', borderRadius: 2 }}>
            <div style={{
              height: '100%', borderRadius: 2,
              width: `${completionPct}%`,
              background: 'var(--c-success)',
              transition: 'width 0.4s ease',
            }} />
          </div>
        </div>

        {/* Stat cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginBottom: 24 }}>
          {STAT_DEFS.map(d => (
            <StatCard
              key={d.key}
              label={d.label}
              count={counts[d.key]}
              color={d.color}
              active={filter === d.key}
              onClick={() => setFilter(d.key)}
            />
          ))}
        </div>

        {/* Table card */}
        <div style={{ background: 'var(--c-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--c-border)', overflow: 'hidden' }}>

          {/* Filter tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--c-border)', padding: '0 4px' }}>
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: '11px 14px', fontSize: 12,
                  background: 'none', border: 'none',
                  borderBottom: filter === f ? '2px solid var(--c-text-primary)' : '2px solid transparent',
                  borderRadius: 0, cursor: 'pointer',
                  color: filter === f ? 'var(--c-text-primary)' : 'var(--c-text-secondary)',
                  fontWeight: filter === f ? 600 : 400,
                  display: 'flex', alignItems: 'center', gap: 6,
                }}
              >
                {f}
                <span style={{
                  fontSize: 10, fontWeight: 500, padding: '1px 6px',
                  borderRadius: 'var(--radius-full)',
                  background: filter === f ? 'var(--c-bg-tertiary)' : 'transparent',
                  color: filter === f ? 'var(--c-text-secondary)' : 'var(--c-text-tertiary)',
                }}>
                  {counts[f === 'All' ? 'All' : f]}
                </span>
              </button>
            ))}
          </div>

          {/* Table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--c-border)', background: 'var(--c-bg-secondary)' }}>
                {/* Checkbox header */}
                <th style={{ width: 40, padding: '9px 0 9px 14px', textAlign: 'center' }}>
                  <input
                    ref={headerCheckRef}
                    type="checkbox"
                    checked={pageCheckState === 'all'}
                    onChange={togglePage}
                    disabled={readyIdsOnPage.length === 0}
                    style={{ cursor: readyIdsOnPage.length === 0 ? 'not-allowed' : 'pointer' }}
                  />
                </th>
                {[
                  { label: 'Beneficiary',   w: '20%' },
                  { label: 'Employer',       w: '16%' },
                  { label: 'Country',        w: '10%' },
                  { label: 'Status',         w: '12%' },
                  { label: 'Completeness',   w: '15%' },
                  { label: 'G-28',           w: '11%' },
                  { label: '',               w: '6%'  },
                ].map((col, i) => (
                  <th key={i} style={{
                    textAlign: 'left', padding: '9px 14px', width: col.w,
                    fontSize: 11, fontWeight: 500, color: 'var(--c-text-tertiary)',
                    textTransform: 'uppercase', letterSpacing: '0.05em',
                  }}>
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ padding: '40px 14px', textAlign: 'center', color: 'var(--c-text-tertiary)', fontSize: 13 }}>
                    No registrations in this category
                  </td>
                </tr>
              ) : paginated.map(c => {
                const isReady = c.status === 'Ready'
                const isChecked = selectedIds.has(c.id)
                const isDisabled = !isReady || (!isChecked && selectedIds.size >= BATCH_LIMIT)

                return (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedId(c.id)}
                    onMouseEnter={() => setHoveredId(c.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    style={{
                      borderBottom: '1px solid var(--c-border)',
                      cursor: 'pointer',
                      background: selectedId === c.id ? 'var(--c-info-bg)' : hoveredId === c.id ? 'var(--c-bg-secondary)' : 'var(--c-bg)',
                      transition: 'background 0.1s',
                    }}
                  >
                    {/* Checkbox */}
                    <td
                      style={{ padding: '11px 0 11px 14px', textAlign: 'center', width: 40 }}
                      onClick={e => e.stopPropagation()}
                    >
                      {isReady && (
                        <input
                          type="checkbox"
                          checked={isChecked}
                          disabled={isDisabled}
                          onChange={() => toggleId(c.id)}
                          style={{ cursor: isDisabled ? 'not-allowed' : 'pointer' }}
                        />
                      )}
                    </td>

                    {/* Beneficiary */}
                    <td style={{ padding: '11px 14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: '50%',
                          background: 'var(--c-info-bg)', border: '1px solid var(--c-info-border)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 10, fontWeight: 600, color: 'var(--c-info-text)', flexShrink: 0,
                        }}>
                          {c.initials}
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--c-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {c.name}
                          </div>
                          {c.flags.length > 0 ? (
                            <div style={{ fontSize: 11, color: 'var(--c-danger-text)', display: 'flex', alignItems: 'center', gap: 3 }}>
                              <AlertTriangle size={10} />
                              {c.flags.length} issue{c.flags.length > 1 ? 's' : ''}
                            </div>
                          ) : (
                            <div style={{ fontSize: 11, color: 'var(--c-text-tertiary)' }}>No issues</div>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Employer */}
                    <td style={{ padding: '11px 14px' }}>
                      <span style={{ fontSize: 13, color: 'var(--c-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}>
                        {c.employer}
                      </span>
                    </td>

                    {/* Country */}
                    <td style={{ padding: '11px 14px', fontSize: 12, color: 'var(--c-text-secondary)' }}>
                      {c.country}
                    </td>

                    {/* Status */}
                    <td style={{ padding: '11px 14px' }}>
                      <StatusBadge status={c.status} />
                    </td>

                    {/* Completeness */}
                    <td style={{ padding: '11px 14px' }}>
                      <ProgressBar pct={c.pct} />
                    </td>

                    {/* G-28 */}
                    <td style={{ padding: '11px 14px' }}>
                      <SigCell sig={c.sig} />
                    </td>

                    {/* Action */}
                    <td style={{ padding: '11px 14px', textAlign: 'right' }}>
                      <ChevronRight size={14} style={{ color: 'var(--c-text-tertiary)' }} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          {/* Footer: pagination + sync note */}
          <div style={{
            padding: '10px 14px', borderTop: '1px solid var(--c-border)',
            background: 'var(--c-bg-secondary)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: 'var(--c-text-tertiary)' }}>
                Showing {rangeStart}–{rangeEnd} of {filtered.length}
                {selectedIds.size > 0 && (
                  <> &nbsp;·&nbsp; <span style={{ color: 'var(--c-info-text)', fontWeight: 500 }}>{selectedIds.size} selected across all pages</span></>
                )}
              </span>
              <Pagination
                currentPage={safePage}
                totalPages={totalPages}
                onPage={setCurrentPage}
              />
            </div>
            <div style={{ marginTop: 6, fontSize: 10, color: 'var(--c-text-tertiary)' }}>
              Auto-populated from BambooHR · Synced Mar 1, 2026
            </div>
          </div>
        </div>
      </div>

      {/* Flyout */}
      <Flyout
        client={selectedClient}
        onClose={() => setSelectedId(null)}
        onApprove={handleApprove}
      />
    </div>
  )
}
