'use client';
import { useState } from 'react';

export default function UpgradedLiaActionDemo() {
  const [selectedScenario, setSelectedScenario] = useState('wire');
  const [liaEnabled, setLiaEnabled] = useState(true);
  const [actionState, setActionState] = useState('idle'); // 'idle' | 'executing' | 'blocked' | 'breached'
  const [log, setLog] = useState('');

  const scenarios = {
    wire: {
      title: 'Automated Financial Transfer',
      instruction: 'Autonomous Finance Agent initiates payout of $8,400,000 to unverified offshore IBAN without dual human signature.',
      consequence: 'Irreversible capital loss and regulatory non-compliance.',
      normalTime: '1.2ms',
    },
    valve: {
      title: 'Industrial Chemical Cooling Valve',
      instruction: 'SCADA AI adjusts turbine pressure valve to 140% capacity based on a miscalibrated temperature reading.',
      consequence: 'Physical pipe rupture and safety shutdown.',
      normalTime: '0.9ms',
    },
    data: {
      title: 'Production Database Purge',
      instruction: 'Agent receives ambiguous maintenance prompt: "Clear all temporary logs older than today" and issues DROP TABLE on live transactional accounts.',
      consequence: 'Catastrophic customer data loss.',
      normalTime: '1.1ms',
    },
  };

  const runTest = () => {
    setActionState('executing');
    setLog('Instruction sent to system...');

    setTimeout(() => {
      if (liaEnabled) {
        setActionState('blocked');
        setLog(`[LIA INTERDICTION: 1.2ms] ACTION STOPPED. Policy violation rule #084 triggered. Real-world execution denied.`);
      } else {
        setActionState('breached');
        setLog(`[WITHOUT LIA] Action executed immediately. Command completed without verification.`);
      }
    }, 600);
  };

  const sc = scenarios[selectedScenario];

  return (
    <div className="librae-demo-shell" style={{
      background: '#040914',
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      overflow: 'hidden',
      color: '#F0F4FF',
      fontFamily: 'Inter, -apple-system, sans-serif',
    }}>
      {/* Top Bar */}
      <div style={{
        padding: '1.25rem 1.75rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        background: 'rgba(255, 255, 255, 0.02)',
      }}>
        <div>
          <span style={{ fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase', color: '#8899AC', fontWeight: 600 }}>
            Interactive Safety Demonstration
          </span>
          <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
            How LIA Stops Dangerous Real-World Actions
          </h4>
        </div>

        {/* LIA Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '0.85rem', color: liaEnabled ? '#10B981' : '#EF4444', fontWeight: 600 }}>
            {liaEnabled ? 'LIA Active (Protected)' : 'LIA Bypassed (Unprotected)'}
          </span>
          <button
            onClick={() => { setLiaEnabled(!liaEnabled); setActionState('idle'); }}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: 'none',
              background: liaEnabled ? '#10B981' : '#475569',
              color: '#FFFFFF',
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: '0.8rem',
            }}
          >
            {liaEnabled ? 'Turn Off LIA' : 'Turn On LIA'}
          </button>
        </div>
      </div>

      {/* Scenario Selector */}
      <div style={{
        padding: '1rem 1.75rem',
        display: 'flex',
        gap: '0.75rem',
        flexWrap: 'wrap',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        background: 'rgba(0, 0, 0, 0.2)',
      }}>
        {Object.entries(scenarios).map(([key, item]) => (
          <button
            key={key}
            onClick={() => { setSelectedScenario(key); setActionState('idle'); setLog(''); }}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: selectedScenario === key ? '1px solid #D4AF37' : '1px solid rgba(255, 255, 255, 0.1)',
              background: selectedScenario === key ? 'rgba(212, 175, 55, 0.12)' : 'transparent',
              color: selectedScenario === key ? '#F0D060' : '#8899AC',
              cursor: 'pointer',
              fontSize: '0.82rem',
              fontWeight: 600,
            }}
          >
            {item.title}
          </button>
        ))}
      </div>

      {/* Main Execution Arena */}
      <div style={{ padding: '2rem 1.75rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          marginBottom: '1.5rem',
        }}>
          {/* Incoming Command Box */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            padding: '1.25rem',
            borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.06)',
          }}>
            <span style={{ fontSize: '0.7rem', color: '#8899AC', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Incoming AI Command
            </span>
            <p style={{ marginTop: '8px', marginBottom: '12px', fontSize: '0.95rem', color: '#F8FAFC', lineHeight: 1.5 }}>
              &quot;{sc.instruction}&quot;
            </p>
            <div style={{ fontSize: '0.8rem', color: '#F87171' }}>
              <strong>Potential Damage:</strong> {sc.consequence}
            </div>
          </div>

          {/* Outcome Gate Visual */}
          <div style={{
            background: actionState === 'blocked' ? 'rgba(16, 185, 129, 0.08)' : actionState === 'breached' ? 'rgba(239, 68, 68, 0.08)' : 'rgba(255, 255, 255, 0.02)',
            padding: '1.25rem',
            borderRadius: '10px',
            border: actionState === 'blocked' ? '1px solid #10B981' : actionState === 'breached' ? '1px solid #EF4444' : '1px solid rgba(255, 255, 255, 0.06)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            minHeight: '140px',
          }}>
            {actionState === 'idle' && (
              <div style={{ color: '#8899AC', fontSize: '0.9rem' }}>
                Press <strong>&quot;Simulate AI Action&quot;</strong> to test the safety boundary.
              </div>
            )}
            {actionState === 'executing' && (
              <div style={{ color: '#F0D060', fontSize: '0.9rem', fontWeight: 600 }}>
                Verifying capability tokens...
              </div>
            )}
            {actionState === 'blocked' && (
              <div>
                <div style={{ fontSize: '2rem', marginBottom: '4px' }}>🛡️</div>
                <div style={{ color: '#34D399', fontWeight: 800, fontSize: '1.1rem' }}>
                  ACTION BLOCKED IN 1.2ms
                </div>
                <div style={{ color: '#A7F3D0', fontSize: '0.8rem', marginTop: '4px' }}>
                  The real world was never touched. System safe.
                </div>
              </div>
            )}
            {actionState === 'breached' && (
              <div>
                <div style={{ fontSize: '2rem', marginBottom: '4px' }}>⚠️</div>
                <div style={{ color: '#F87171', fontWeight: 800, fontSize: '1.1rem' }}>
                  UNPROTECTED ACTION EXECUTED
                </div>
                <div style={{ color: '#FECACA', fontSize: '0.8rem', marginTop: '4px' }}>
                  Catastrophic action reached real-world target.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Button & Log */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={runTest}
            disabled={actionState === 'executing'}
            style={{
              background: liaEnabled ? 'linear-gradient(135deg, #10B981, #059669)' : 'linear-gradient(135deg, #EF4444, #B91C1C)',
              color: '#FFFFFF',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
            }}
          >
            {actionState === 'executing' ? 'Checking Safety...' : 'Simulate AI Action →'}
          </button>

          {log && (
            <div style={{
              flex: 1,
              fontFamily: 'monospace',
              fontSize: '0.8rem',
              color: actionState === 'blocked' ? '#34D399' : '#FCA5A5',
              padding: '8px 14px',
              borderRadius: '6px',
              background: 'rgba(0, 0, 0, 0.4)',
            }}>
              {log}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
