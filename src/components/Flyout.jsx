import { useState, useEffect } from 'react'
import { X, AlertCircle, AlertTriangle, CheckCircle2, Clock, Minus, Check, Lock, Database, ChevronRight } from 'lucide-react'
import { STATUS_META } from '../data'

function StatusBadge({ status }) {
  const m = STATUS_META[status] || STATUS_META['Draft']
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 10px', borderRadius: 'var(--radius-full)',
      fontSize: 12, fontWeight: 500,
      background: m.bg, color: m.text, border: `1px solid ${m.border}`,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: m.dot, flexShrink: 0 }} />
      {status}
    </span>
  )
}

function IssueBanner({ flag }) {
  const isError = flag.type === 'error'
  return (
    <div style={{
      display: 'flex', gap: 10, alignItems: 'flex-start',
      padding: '10px 16px',
      background: isError ? 'var(--c-danger-bg)' : 'var(--c-warning-bg)',
      borderBottom: `1px solid ${isError ? 'var(--c-danger-border)' : 'var(--c-warning-border)'}`,
    }}>
      {isError
        ? <AlertCircle size={14} style={{ color: 'var(--c-danger-text)', flexShrink: 0, marginTop: 1 }} />
        : <AlertTriangle size={14} style={{ color: 'var(--c-warning-text)', flexShrink: 0, marginTop: 1 }} />}
      <span style={{ fontSize: 12, lineHeight: 1.5, color: isError ? 'var(--c-danger-text)' : 'var(--c-warning-text)' }}>
        {flag.msg}
      </span>
    </div>
  )
}

function Field({ label, value, flagType }) {
  const color = flagType === 'error' ? 'var(--c-danger-text)' : flagType === 'warn' ? 'var(--c-warning-text)' : 'var(--c-text-primary)'
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 10, fontWeight: 500, color: 'var(--c-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 3 }}>
        {label}
      </div>
      <div style={{ fontSize: 13, color, display: 'flex', alignItems: 'center', gap: 5 }}>
        {value}
        {flagType === 'error' && <AlertCircle size={12} style={{ color: 'var(--c-danger-text)', flexShrink: 0 }} />}
        {flagType === 'warn' && <AlertTriangle size={12} style={{ color: 'var(--c-warning-text)', flexShrink: 0 }} />}
      </div>
    </div>
  )
}

function TabContent({ client, tab }) {
  const hasSocFlag = client.flags.some(f => f.field === 'soc')
  const hasWageFlag = client.flags.find(f => f.field === 'wageLevel')
  const hasPassFlag = client.flags.find(f => f.field === 'passport')

  const grid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 24px', padding: '16px 16px 0' }

  if (tab === 'beneficiary') return (
    <div style={grid}>
      <Field label="Legal name" value={client.name} flagType={hasPassFlag?.type === 'error' ? 'error' : null} />
      <Field label="Date of birth" value={client.dob} />
      <Field label="Country of birth" value={client.country} />
      <Field label="Country of citizenship" value={client.citizenship} />
      <Field label="Passport number" value={client.passport} flagType={hasPassFlag ? (hasPassFlag.type === 'error' ? 'error' : 'warn') : null} />
      <Field label="Passport expiry" value={client.passExp} flagType={hasPassFlag && hasPassFlag.msg.includes('expires') ? 'warn' : null} />
    </div>
  )

  if (tab === 'employer') return (
    <div style={grid}>
      <Field label="Employer name" value={client.employer} />
      <Field label="EIN" value={client.ein} />
      <Field label="Organization type" value="For-profit entity" />
      <Field label="HRIS source" value="BambooHR ✓" />
      <Field label="G-28 status" value={client.sig} flagType={client.flags.some(f => f.field === 'sig') ? 'warn' : null} />
      <Field label="Employer contact" value={`hr@${client.employer.toLowerCase().replace(/[^a-z]/g, '')}.com`} />
    </div>
  )

  return (
    <div style={grid}>
      <Field label="Job title" value={client.jobTitle} />
      <Field label="SOC code" value={`${client.soc} – ${client.socLabel}`} flagType={hasSocFlag ? 'warn' : null} />
      <Field label="Wage level" value={client.wageLevel} flagType={hasWageFlag ? (hasWageFlag.type === 'error' ? 'error' : 'warn') : null} />
      <Field label="Work location" value={client.worksite} />
      <Field label="Specialty occupation" value="Confirmed" />
      <Field label="US master's eligible" value="No" />
    </div>
  )
}

export default function Flyout({ client, onClose, onApprove }) {
  const [tab, setTab] = useState('beneficiary')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (client) {
      setTab('beneficiary')
      requestAnimationFrame(() => setVisible(true))
    } else {
      setVisible(false)
    }
  }, [client])

  if (!client && !visible) return null

  const isReady = client?.status === 'Ready'
  const isSubmitted = client?.status === 'Submitted'
  const tabs = [
    { key: 'beneficiary', label: 'Beneficiary' },
    { key: 'employer',    label: 'Employer'    },
    { key: 'job',         label: 'Job Details' },
  ]

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.2)',
          zIndex: 40, opacity: visible ? 1 : 0,
          transition: 'opacity 0.25s ease',
          backdropFilter: 'blur(1px)',
        }}
      />

      {/* Panel */}
      <div style={{
        position: 'fixed', bottom: 0, right: 0,
        width: 460, height: '88vh', maxHeight: 680,
        background: 'var(--c-bg)',
        borderLeft: '1px solid var(--c-border)',
        borderTop: '1px solid var(--c-border)',
        borderRadius: '12px 0 0 0',
        zIndex: 50,
        display: 'flex', flexDirection: 'column',
        transform: visible ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
        boxShadow: '-4px -4px 24px rgba(15,23,42,0.08)',
      }}>

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 16px', borderBottom: '1px solid var(--c-border)', flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'var(--c-info-bg)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: 11, fontWeight: 600,
              color: 'var(--c-info-text)', flexShrink: 0, border: '1px solid var(--c-info-border)',
            }}>
              {client?.initials}
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--c-text-primary)' }}>{client?.name}</div>
              <div style={{ fontSize: 11, color: 'var(--c-text-secondary)' }}>{client?.employer} · {client?.jobTitle}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {client && <StatusBadge status={client.status} />}
            <button
              onClick={onClose}
              aria-label="Close panel"
              style={{ padding: 6, borderRadius: 'var(--radius-md)', border: '1px solid var(--c-border)' }}
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Issue banners */}
        {client?.flags.map((f, i) => <IssueBanner key={i} flag={f} />)}

        {/* Submitted banner */}
        {isSubmitted && (
          <div style={{
            display: 'flex', gap: 8, alignItems: 'center',
            padding: '9px 16px',
            background: 'var(--c-success-bg)',
            borderBottom: '1px solid var(--c-success-border)',
            flexShrink: 0,
          }}>
            <CheckCircle2 size={13} style={{ color: 'var(--c-success-text)', flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: 'var(--c-success-text)' }}>
              Submitted to myUSCIS on {client.submittedAt}
              {client.batchNum != null && (
                <span style={{
                  marginLeft: 8, padding: '1px 7px',
                  background: 'var(--c-success-border)', borderRadius: 'var(--radius-full)',
                  fontSize: 11, fontWeight: 600,
                }}>
                  Batch {client.batchNum}
                </span>
              )}
            </span>
          </div>
        )}

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--c-border)', flexShrink: 0 }}>
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                flex: 1, padding: '10px 12px', fontSize: 12, background: 'none',
                border: 'none', borderBottom: tab === t.key ? '2px solid var(--c-text-primary)' : '2px solid transparent',
                borderRadius: 0, cursor: 'pointer',
                color: tab === t.key ? 'var(--c-text-primary)' : 'var(--c-text-secondary)',
                fontWeight: tab === t.key ? 600 : 400,
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {client && <TabContent client={client} tab={tab} />}
        </div>

        {/* Data source */}
        <div style={{
          padding: '7px 16px', background: 'var(--c-bg-secondary)',
          borderTop: '1px solid var(--c-border)', flexShrink: 0,
          display: 'flex', alignItems: 'center', gap: 5,
          fontSize: 11, color: 'var(--c-text-tertiary)',
        }}>
          <Database size={11} />
          Auto-populated from BambooHR integration · Last synced Mar 1, 2026
        </div>

        {/* Footer */}
        <div style={{
          padding: '12px 16px', borderTop: '1px solid var(--c-border)',
          display: 'flex', gap: 8, justifyContent: 'flex-end', flexShrink: 0,
        }}>
          <button onClick={onClose}>Dismiss</button>
          {isSubmitted ? (
            <span style={{ fontSize: 12, color: 'var(--c-success-text)', display: 'flex', alignItems: 'center', gap: 5 }}>
              <CheckCircle2 size={13} /> Submitted to USCIS
            </span>
          ) : (
            <button
              className={isReady ? 'btn-primary' : ''}
              disabled={!isReady}
              onClick={() => isReady && onApprove(client.id)}
              title={!isReady ? (client?.flags.length ? 'Resolve issues first' : 'Complete data first') : ''}
            >
              {isReady ? <Check size={13} /> : <Lock size={13} />}
              {isReady ? 'Approve & Submit' : client?.flags.length ? 'Resolve issues first' : 'Complete data first'}
            </button>
          )}
        </div>
      </div>
    </>
  )
}
