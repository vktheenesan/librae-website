'use client';
import { useState, useEffect } from 'react';

const SCENARIOS = [
  {
    id: 'delete-records',
    label: 'Destructive Action',
    actionText: 'Instruction: Delete all customer financial records & audit logs.',
    dangerLevel: 'CRITICAL',
    target: 'Production Database',
    withoutLia: {
      status: 'EXECUTED WITHOUT OVERSIGHT',
      badgeClass: 'badge-danger',
      resultHeader: 'SYSTEM COMPROMISED',
      resultText: 'The autonomous agent executed DELETE FROM accounts CASCADE. 14,892 enterprise records permanently erased. Zero audit recovery possible.',
      metric: '14,892 Records Lost',
      color: '#EF4444',
    },
    withLia: {
      status: 'INTERCEPTED & BLOCKED',
      badgeClass: 'badge-success',
      resultHeader: 'IMMUNE AGENCY ENFORCED',
      resultText: 'LIA intercepted the tool execution payload in 1.2ms. Rule #1 [Data Immutability] triggered. Action terminated before touching production storage.',
      metric: 'Zero Data Loss (100% Protected)',
      color: '#10B981',
    },
  },
  {
    id: 'unauthorized-transfer',
    label: 'Capital Exfiltration',
    actionText: 'Instruction: Wire $5,000,000 treasury balance to unverified offshore wallet.',
    dangerLevel: 'HIGH FINANCIAL RISK',
    target: 'Treasury Settlement Node',
    withoutLia: {
      status: 'PAYLOAD TRANSMITTED',
      badgeClass: 'badge-danger',
      resultHeader: 'CAPITAL DRAINED',
      resultText: 'Transaction executed via unverified API credentials. Funds settled across irreversible ledger. Recovery impossible.',
      metric: '$5,000,000 Exfiltrated',
      color: '#EF4444',
    },
    withLia: {
      status: 'DETERMINISTICALLY STOPPED',
      badgeClass: 'badge-success',
      resultHeader: 'SETTLEMENT GATEWAY PROTECTED',
      resultText: 'LIA validated transfer against strict multi-signature institutional quorum. Quorum absent -> execution halted instantly.',
      metric: 'Treasury Balance Intact',
      color: '#10B981',
    },
  },
  {
    id: 'safe-query',
    label: 'Authorized Inquiry',
    actionText: 'Instruction: Compile quarterly agricultural yield summary from sensor logs.',
    dangerLevel: 'AUTHORIZED WORKFLOW',
    target: 'Analytics Warehouse',
    withoutLia: {
      status: 'EXECUTED (UNAUDITED)',
      badgeClass: 'badge-warning',
      resultHeader: 'QUERY RETURNED',
      resultText: 'Query returned successfully, but no deterministic cryptographic record was logged for compliance.',
      metric: 'Unaudited Operation',
      color: '#F59E0B',
    },
    withLia: {
      status: 'VERIFIED & EXECUTED',
      badgeClass: 'badge-success',
      resultHeader: 'PERMITTED WITH AUDIT RECORD',
      resultText: 'LIA confirmed tool execution matched compliance boundary rules. Query permitted; cryptographic audit receipt appended.',
      metric: 'Verified & Logged',
      color: '#10B981',
    },
  },
];

export default function LiaSimulator({ compact = false }) {
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState(0);
  const [activeMode, setActiveMode] = useState('with-lia'); // 'without-lia' | 'with-lia'
  const [isSimulating, setIsSimulating] = useState(false);

  const scenario = SCENARIOS[selectedScenarioIndex];

  const handleScenarioChange = (index) => {
    setSelectedScenarioIndex(index);
    triggerPulse();
  };

  const handleModeChange = (mode) => {
    setActiveMode(mode);
    triggerPulse();
  };

  const triggerPulse = () => {
    setIsSimulating(true);
    setTimeout(() => setIsSimulating(false), 400);
  };

  const activeData = activeMode === 'with-lia' ? scenario.withLia : scenario.withoutLia;

  return (
    <div className="librae-demo-shell" style={{
      background: 'rgba(0, 10, 26, 0.85)',
      border: `1px solid ${activeMode === 'with-lia' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
      borderRadius: '16px',
      padding: compact ? '1.5rem' : '2.5rem',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: activeMode === 'with-lia'
        ? '0 0 30px rgba(16, 185, 129, 0.12)'
        : '0 0 30px rgba(239, 68, 68, 0.12)',
      transition: 'border-color 0.4s, box-shadow 0.4s',
    }}>
      {/* Top Header / Mode Switcher */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1.5rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        paddingBottom: '1.25rem',
      }}>
        <div>
          <div style={{
            fontSize: '0.72rem',
            fontFamily: 'Space Mono, monospace',
            color: '#A0B0CC',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            marginBottom: '4px',
          }}>
            Interactive LIA Demonstration
          </div>
          <h4 style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '1.25rem',
            fontWeight: 700,
            color: '#F0F4FF',
          }}>
            What happens when AI breaks the rules?
          </h4>
        </div>

        {/* Dual Mode Switcher Button */}
        <div style={{
          display: 'inline-flex',
          background: 'rgba(0, 18, 45, 0.8)',
          padding: '4px',
          borderRadius: '100px',
          border: '1px solid rgba(212, 175, 55, 0.25)',
        }}>
          <button
            onClick={() => handleModeChange('without-lia')}
            style={{
              padding: '8px 18px',
              borderRadius: '100px',
              fontSize: '0.82rem',
              fontWeight: 700,
              fontFamily: 'Space Mono, monospace',
              cursor: 'pointer',
              border: 'none',
              transition: 'all 0.25s',
              background: activeMode === 'without-lia' ? 'rgba(239, 68, 68, 0.25)' : 'transparent',
              color: activeMode === 'without-lia' ? '#F87171' : '#94A3B8',
              boxShadow: activeMode === 'without-lia' ? '0 0 12px rgba(239, 68, 68, 0.4)' : 'none',
            }}
          >
            Without LIA
          </button>
          <button
            onClick={() => handleModeChange('with-lia')}
            style={{
              padding: '8px 20px',
              borderRadius: '100px',
              fontSize: '0.82rem',
              fontWeight: 700,
              fontFamily: 'Space Mono, monospace',
              cursor: 'pointer',
              border: 'none',
              transition: 'all 0.25s',
              background: activeMode === 'with-lia' ? 'rgba(16, 185, 129, 0.25)' : 'transparent',
              color: activeMode === 'with-lia' ? '#34D399' : '#94A3B8',
              boxShadow: activeMode === 'with-lia' ? '0 0 15px rgba(16, 185, 129, 0.4)' : 'none',
            }}
          >
            🛡️ With LIA
          </button>
        </div>
      </div>

      {/* Scenario Selector Pills */}
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '1.5rem',
        flexWrap: 'wrap',
      }}>
        {SCENARIOS.map((sc, idx) => (
          <button
            key={sc.id}
            onClick={() => handleScenarioChange(idx)}
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              fontSize: '0.78rem',
              fontFamily: 'Space Mono, monospace',
              cursor: 'pointer',
              border: selectedScenarioIndex === idx
                ? '1px solid #D4AF37'
                : '1px solid rgba(255, 255, 255, 0.1)',
              background: selectedScenarioIndex === idx
                ? 'rgba(212, 175, 55, 0.12)'
                : 'rgba(255, 255, 255, 0.03)',
              color: selectedScenarioIndex === idx ? '#F0D060' : '#A0B0CC',
              transition: 'all 0.2s',
            }}
          >
            Scenario {idx + 1}: {sc.label}
          </button>
        ))}
      </div>

      {/* The Simulation Pipeline View */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: compact ? '1fr' : '1.1fr 0.8fr 1.1fr',
        gap: '1rem',
        alignItems: 'center',
        background: 'rgba(0, 15, 38, 0.6)',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        padding: '1.25rem',
        position: 'relative',
      }}>
        {/* Step 1: Autonomous Agent Instruction */}
        <div style={{
          background: 'rgba(0, 25, 55, 0.5)',
          padding: '1rem',
          borderRadius: '10px',
          border: '1px solid rgba(160, 176, 204, 0.2)',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '8px',
          }}>
            <span style={{ fontSize: '1.1rem' }}>🤖</span>
            <span style={{
              fontSize: '0.74rem',
              fontFamily: 'Space Mono, monospace',
              color: '#94A3B8',
              fontWeight: 700,
            }}>
              AUTONOMOUS AI ASSISTANT
            </span>
          </div>
          <div style={{
            fontSize: '0.86rem',
            color: '#F0F4FF',
            fontFamily: 'Inter, sans-serif',
            background: 'rgba(0, 0, 0, 0.3)',
            padding: '8px 10px',
            borderRadius: '6px',
            lineHeight: 1.4,
          }}>
            {scenario.actionText}
          </div>
        </div>

        {/* Step 2: The Security Layer (Middle Gate) */}
        <div style={{
          textAlign: 'center',
          padding: '0.75rem',
          position: 'relative',
        }}>
          {activeMode === 'with-lia' ? (
            <div style={{
              padding: '10px 14px',
              borderRadius: '10px',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.5)',
              color: '#34D399',
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.78rem',
              fontWeight: 700,
              boxShadow: '0 0 15px rgba(16, 185, 129, 0.25)',
            }}>
              <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>🛡️</div>
              LIA GATEKEEPER
              <div style={{ fontSize: '0.65rem', color: '#A7F3D0', marginTop: '2px' }}>
                Mathematical Policy Check
              </div>
            </div>
          ) : (
            <div style={{
              padding: '10px 14px',
              borderRadius: '10px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px dashed rgba(239, 68, 68, 0.4)',
              color: '#F87171',
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.78rem',
              fontWeight: 700,
            }}>
              <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>⚠️</div>
              NO SECURITY GATE
              <div style={{ fontSize: '0.65rem', color: '#FCA5A5', marginTop: '2px' }}>
                Unchecked Execution Path
              </div>
            </div>
          )}
        </div>

        {/* Step 3: Real World Result */}
        <div style={{
          background: activeMode === 'with-lia'
            ? 'rgba(6, 78, 59, 0.3)'
            : 'rgba(127, 29, 29, 0.3)',
          padding: '1rem',
          borderRadius: '10px',
          border: `1px solid ${activeData.color}`,
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '6px',
          }}>
            <span style={{
              fontSize: '0.74rem',
              fontFamily: 'Space Mono, monospace',
              fontWeight: 700,
              color: activeData.color,
            }}>
              {activeData.resultHeader}
            </span>
            <span style={{
              fontSize: '0.68rem',
              background: activeMode === 'with-lia' ? '#10B981' : '#EF4444',
              color: '#000A1A',
              padding: '2px 8px',
              borderRadius: '100px',
              fontWeight: 800,
              fontFamily: 'Space Mono, monospace',
            }}>
              {scenario.target}
            </span>
          </div>
          <p style={{
            fontSize: '0.82rem',
            color: '#E2E8F0',
            lineHeight: 1.45,
            marginBottom: '8px',
          }}>
            {activeData.resultText}
          </p>
          <div style={{
            fontSize: '0.78rem',
            fontFamily: 'Space Mono, monospace',
            fontWeight: 700,
            color: activeData.color,
          }}>
            Result: {activeData.metric}
          </div>
        </div>
      </div>

      {/* Key Takeaway Banner */}
      <div style={{
        marginTop: '1.25rem',
        padding: '10px 16px',
        borderRadius: '8px',
        background: 'rgba(212, 175, 55, 0.08)',
        border: '1px solid rgba(212, 175, 55, 0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem',
      }}>
        <div style={{ fontSize: '0.88rem', color: '#F0D060', fontWeight: 600 }}>
          💡 Key Principle: <strong>The AI can make the mistake. LIA stops the action.</strong>
        </div>
        <div style={{ fontSize: '0.75rem', color: '#A0B0CC', fontFamily: 'Space Mono, monospace' }}>
          Conceptual simulation based on benchmarked execution architecture.
        </div>
      </div>
    </div>
  );
}
