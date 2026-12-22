import React from 'react';
import {
  Baby,
  UserCheck,
  ShieldAlert,
  CheckCircle2,
  AlertOctagon,
  ArrowRight,
  TrendingUp,
  Clock,
  Zap,
  Shield,
  Users,
} from 'lucide-react';
import { OverviewStats, CallLog } from '../types.js';

interface OverviewTabProps {
  stats: OverviewStats | null;
  onNavigateToSimulator: () => void;
  onNavigateToLogs: () => void;
}

const CATEGORY_PALETTE = [
  '#f43f5e',
  '#f59e0b',
  '#2563eb',
  '#8b5cf6',
  '#0ea5e9',
  '#ec4899',
  '#14b8a6',
];

function getCategoryColor(category: string, index: number): string {
  if ((category || '').toLowerCase() === 'legitimate') {
    return '#10b981';
  }
  return CATEGORY_PALETTE[index % CATEGORY_PALETTE.length];
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  stats,
  onNavigateToLogs,
}) => {
  if (!stats) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
        Loading overview metrics from Excel workbook...
      </div>
    );
  }

  const kpis = [
    {
      label: 'Registered Children',
      value: stats.registeredChildren,
      icon: <Baby size={22} color="#0284c7" />,
      bg: 'linear-gradient(135deg, #f4f9ff 0%, #eaf4ff 100%)',
      border: '#d6e9ff',
      iconBg: '#dff0ff',
      waveColor: '#93c5fd',
      subtext: 'Active minor lines protected',
    },
    {
      label: 'Registered Parents',
      value: stats.registeredParents,
      icon: <UserCheck size={22} color="#7c3aed" />,
      bg: 'linear-gradient(135deg, #faf7ff 0%, #f1ebff 100%)',
      border: '#e5d9ff',
      iconBg: '#ece4ff',
      waveColor: '#c4b5fd',
      subtext: 'Linked authorized guardians',
    },
    {
      label: 'Probable Spam Calls Simulated',
      value: stats.spamCallsSimulated,
      icon: <ShieldAlert size={22} color="#e11d48" />,
      bg: 'linear-gradient(135deg, #fff7f8 0%, #ffedf0 100%)',
      border: '#ffd6de',
      iconBg: '#ffe2e8',
      waveColor: '#fda4af',
      subtext: 'Suspected threats flagged by engine',
    },
    {
      label: 'Accepted by SMTP',
      value: stats.emailsAcceptedBySmtp,
      icon: <CheckCircle2 size={22} color="#16a34a" />,
      bg: 'linear-gradient(135deg, #f3fcf6 0%, #e6f9ed 100%)',
      border: '#ccf0d8',
      iconBg: '#dcfce7',
      waveColor: '#86efac',
      subtext: 'Confirmed mail gateway receipts',
    },
    {
      label: 'Failed / Unconfigured',
      value: stats.failedNotifications + stats.unconfiguredNotifications,
      icon: <AlertOctagon size={22} color="#d97706" />,
      bg: 'linear-gradient(135deg, #fffdf3 0%, #fef7dc 100%)',
      border: '#fdeab0',
      iconBg: '#fef3c7',
      waveColor: '#fcd34d',
      subtext:
        stats.unconfiguredNotifications > 0
          ? `${stats.unconfiguredNotifications} safe mode / pending SMTP`
          : 'Requires retry',
    },
  ];

  // Threat Breakdown calculations (fully dynamic)
  const totalCalls = stats.categoryDistribution.reduce((acc, curr) => acc + curr.count, 0);
  const categories = stats.categoryDistribution.map((cat, idx) => ({
    ...cat,
    pct: totalCalls > 0 ? Math.round((cat.count / totalCalls) * 100) : 0,
    color: getCategoryColor(cat.category, idx),
  }));

  // Donut SVG geometry
  const donutSize = 122;
  const strokeWidth = 17;
  const radius = (donutSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let runningOffset = 0;

  return (
    <div className="overview-page">
      {/* 1. COMPACT FULL-WIDTH HERO BANNER */}
      <section className="overview-hero">
        {/* Subtle curved wave & dotted background */}
        <svg
          className="overview-hero-bg"
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="heroDotPattern"
              x="0"
              y="0"
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.2" fill="#3b82f6" fillOpacity="0.18" />
            </pattern>
            <linearGradient id="heroWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.05" />
              <stop offset="50%" stopColor="#bfdbfe" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <path
            d="M280,180 C430,85 590,72 745,126 C875,170 1000,72 1200,115 L1200,180 Z"
            fill="url(#heroWaveGrad)"
          />
          <path
            d="M320,180 C475,92 615,82 775,134 C895,172 1030,96 1200,132 L1200,180 Z"
            fill="url(#heroDotPattern)"
          />
        </svg>

        {/* Left: Copy */}
        <div className="overview-hero-left">
          <div className="overview-hero-eyebrow">Call &amp; Spam Intelligence</div>
          <h2 className="overview-hero-title">
            Protect People from
            <br />
            Spam &amp; Fraud Calls
          </h2>
          <p className="overview-hero-desc">
            Real-time interception, threat analysis, and parent alerts for a safer communication network.
          </p>
        </div>

        {/* Center: Minimal Blue Shield + Telephone Illustration */}
        <div className="overview-hero-center" aria-hidden="true">
          <svg width="210" height="136" viewBox="0 0 210 136" fill="none">
            <defs>
              <linearGradient id="shieldOuter" x1="72" y1="16" x2="146" y2="118" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="48%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
              <linearGradient id="shieldInner" x1="80" y1="26" x2="136" y2="108" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.85" />
                <stop offset="55%" stopColor="#3b82f6" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#1e40af" />
              </linearGradient>
              <filter id="shieldSoftShadow" x="35" y="6" width="142" height="130" filterUnits="userSpaceOnUse">
                <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#2563eb" floodOpacity="0.22" />
              </filter>
            </defs>

            {/* Subtle background orbit rings */}
            <ellipse
              cx="105"
              cy="76"
              rx="82"
              ry="22"
              transform="rotate(-14 105 76)"
              stroke="#60a5fa"
              strokeOpacity="0.45"
              strokeWidth="1.25"
            />
            <ellipse
              cx="105"
              cy="76"
              rx="64"
              ry="16"
              transform="rotate(-14 105 76)"
              stroke="#93c5fd"
              strokeOpacity="0.55"
              strokeWidth="1"
              strokeDasharray="3 4"
            />

            {/* Shield body */}
            <g filter="url(#shieldSoftShadow)">
              <path
                d="M105 14L147 30.5V65.5C147 91.5 129.4 111.3 105 120C80.6 111.3 63 91.5 63 65.5V30.5L105 14Z"
                fill="url(#shieldOuter)"
              />
              <path
                d="M105 23L139 36.2V64.8C139 86.2 124.8 102.6 105 110.2C85.2 102.6 71 86.2 71 64.8V36.2L105 23Z"
                fill="url(#shieldInner)"
                stroke="#bfdbfe"
                strokeOpacity="0.7"
                strokeWidth="1"
              />
              {/* Soft highlight */}
              <path
                d="M105 23L71 36.2V64.8C71 78.2 76.7 90.2 86.5 98.8C86 73 91.5 48 105 23Z"
                fill="#ffffff"
                fillOpacity="0.14"
              />
              {/* Telephone handset icon */}
              <path
                d="M94.5 51.2C95.4 50.3 96.8 50.2 97.9 50.9L102.3 53.9C103.4 54.6 103.8 56 103.3 57.2L101.4 61.5C101 62.5 101.2 63.7 102 64.4L109.6 72C110.3 72.8 111.5 73 112.5 72.6L116.8 70.7C118 70.2 119.4 70.6 120.1 71.7L123.1 76.1C123.8 77.2 123.7 78.6 122.8 79.5L119.6 82.7C116.9 85.4 112.8 86 109.3 84.4C100.7 80.5 93.5 73.3 89.6 64.7C88 61.2 88.6 57.1 91.3 54.4L94.5 51.2Z"
                fill="#ffffff"
              />
            </g>

            {/* Small accent dots */}
            <circle cx="38" cy="90" r="2.5" fill="#60a5fa" fillOpacity="0.7" />
            <circle cx="174" cy="56" r="2.5" fill="#3b82f6" fillOpacity="0.65" />
          </svg>
        </div>

        {/* Right: Feature Tiles */}
        <div className="overview-hero-features">
          <div className="overview-feature-tile">
            <span className="overview-feature-icon">
              <Zap size={13} />
            </span>
            <span>Real-time Detection</span>
          </div>
          <div className="overview-feature-tile">
            <span className="overview-feature-icon">
              <Shield size={13} />
            </span>
            <span>Threat Protection</span>
          </div>
          <div className="overview-feature-tile">
            <span className="overview-feature-icon">
              <Users size={13} />
            </span>
            <span>Family Safety</span>
          </div>
        </div>
      </section>

      {/* 2. FIVE PASTEL KPI CARDS IN ONE ROW */}
      <div className="overview-kpi-grid">
        {kpis.map((kpi, idx) => (
          <div
            key={idx}
            className="overview-kpi-card"
            style={{ background: kpi.bg, borderColor: kpi.border }}
          >
            {/* Subtle bottom-right curved wave */}
            <svg
              className="overview-kpi-wave"
              viewBox="0 0 260 48"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M70,48 C130,38 175,18 260,8 L260,48 Z"
                fill={kpi.waveColor}
                fillOpacity="0.24"
              />
              <path
                d="M115,48 C165,42 210,28 260,22 L260,48 Z"
                fill={kpi.waveColor}
                fillOpacity="0.18"
              />
            </svg>

            <div className="overview-kpi-icon" style={{ background: kpi.iconBg }}>
              {kpi.icon}
            </div>
            <div className="overview-kpi-body">
              <div className="overview-kpi-val">{kpi.value}</div>
              <div className="overview-kpi-label">{kpi.label}</div>
              <div className="overview-kpi-subtext">{kpi.subtext}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. BOTTOM SPLIT: RECENT INTERCEPTED EVENTS (65%) + THREAT BREAKDOWN (35%) */}
      <div className="overview-bottom-grid">
        {/* Left: Recent Intercepted Events */}
        <section className="overview-panel">
          <div className="overview-panel-header">
            <div className="overview-panel-title-wrap">
              <span className="overview-panel-icon">
                <Clock size={18} />
              </span>
              <div>
                <h3 className="overview-panel-title">Recent Intercepted Events</h3>
                <p className="overview-panel-subtitle">Real-time log derived from Excel workbook</p>
              </div>
            </div>
            <button onClick={onNavigateToLogs} className="overview-view-logs-btn">
              <span>View All Logs</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="overview-table-wrap">
            <table className="overview-table">
              <thead>
                <tr>
                  <th style={{ width: '19%' }}>Event ID</th>
                  <th style={{ width: '21%' }}>Caller</th>
                  <th style={{ width: '13%' }}>Classification</th>
                  <th style={{ width: '14%' }}>Receiver</th>
                  <th style={{ width: '18%' }}>Decision</th>
                  <th style={{ width: '15%' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentLogs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '32px 16px' }}
                    >
                      No call events logged yet. Try triggering a simulation!
                    </td>
                  </tr>
                ) : (
                  stats.recentLogs.map((log: CallLog) => {
                    const isSpam = (log.caller_classification || '').toUpperCase().includes('SPAM');
                    return (
                      <tr key={log.event_id}>
                        <td
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10.5px',
                            fontWeight: 600,
                            color: '#1e293b',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {log.event_id}
                        </td>
                        <td>
                          <div
                            style={{
                              fontWeight: 700,
                              fontSize: '11.5px',
                              color: '#0f172a',
                              lineHeight: 1.25,
                            }}
                          >
                            {log.caller_name || 'Caller'}
                          </div>
                          <div
                            style={{
                              fontSize: '10.5px',
                              color: '#64748b',
                              fontFamily: 'var(--font-mono)',
                              marginTop: '1px',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {log.caller_number}
                          </div>
                        </td>
                        <td>
                          <span
                            className={`chip ${isSpam ? 'chip-spam' : 'chip-legit'}`}
                            style={{
                              fontSize: '10px',
                              padding: '2px 8px',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {log.caller_classification}
                          </span>
                        </td>
                        <td>
                          <div
                            style={{
                              fontWeight: 700,
                              fontSize: '11.5px',
                              color: '#0f172a',
                              lineHeight: 1.25,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {log.receiver_name}
                          </div>
                          <span
                            className={`chip ${
                              log.receiver_type === 'CHILD' ? 'chip-child' : 'chip-parent'
                            }`}
                            style={{
                              fontSize: '9.5px',
                              padding: '1px 6px',
                              marginTop: '2px',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {log.receiver_type}
                          </span>
                        </td>
                        <td
                          title={log.decision}
                          style={{
                            fontSize: '11px',
                            fontWeight: 600,
                            color: '#334155',
                            maxWidth: '150px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {log.decision}
                        </td>
                        <td>
                          <span
                            className={`chip ${
                              log.email_status === 'ACCEPTED_BY_SMTP'
                                ? 'chip-email-accepted'
                                : log.email_status === 'SKIPPED'
                                ? 'chip-email-skipped'
                                : log.email_status === 'NOT_CONFIGURED'
                                ? 'chip-email-notconfig'
                                : 'chip-email-failed'
                            }`}
                            style={{
                              fontSize: '9.5px',
                              padding: '2px 7px',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {log.email_status}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right: Threat Breakdown (Donut + Legend + Progress Bars) */}
        <section className="overview-panel">
          <div className="overview-panel-header">
            <div className="overview-panel-title-wrap">
              <span className="overview-panel-icon">
                <TrendingUp size={18} />
              </span>
              <div>
                <h3 className="overview-panel-title">Threat Breakdown</h3>
                <p className="overview-panel-subtitle">Volume by intercepted caller category</p>
              </div>
            </div>
          </div>

          {categories.length === 0 ? (
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
                fontSize: '13px',
                padding: '24px',
              }}
            >
              No category telemetry available yet.
            </div>
          ) : (
            <>
              {/* Donut Chart + Legend */}
              <div className="overview-donut-row">
                <div className="overview-donut-box">
                  <svg
                    width={donutSize}
                    height={donutSize}
                    viewBox={`0 0 ${donutSize} ${donutSize}`}
                    style={{ transform: 'rotate(-90deg)' }}
                    aria-label={`Total calls: ${totalCalls}`}
                  >
                    <circle
                      cx={donutSize / 2}
                      cy={donutSize / 2}
                      r={radius}
                      fill="none"
                      stroke="#f1f5f9"
                      strokeWidth={strokeWidth}
                    />
                    {categories.map((cat, idx) => {
                      const fraction = totalCalls > 0 ? cat.count / totalCalls : 0;
                      const dashLength = fraction * circumference;
                      const dashOffset = -runningOffset;
                      runningOffset += dashLength;
                      return (
                        <circle
                          key={idx}
                          cx={donutSize / 2}
                          cy={donutSize / 2}
                          r={radius}
                          fill="none"
                          stroke={cat.color}
                          strokeWidth={strokeWidth}
                          strokeDasharray={`${Math.max(
                            categories.length > 1 ? dashLength - 1.5 : dashLength,
                            0
                          )} ${circumference}`}
                          strokeDashoffset={dashOffset}
                          strokeLinecap="butt"
                        >
                          <title>{`${cat.category}: ${cat.count} calls (${cat.pct}%)`}</title>
                        </circle>
                      );
                    })}
                  </svg>
                  <div className="overview-donut-center">
                    <span className="overview-donut-total">{totalCalls}</span>
                    <span className="overview-donut-caption">Total Calls</span>
                  </div>
                </div>

                <div className="overview-legend-list">
                  {categories.map((cat, idx) => (
                    <div key={idx} className="overview-legend-item" title={`${cat.category}: ${cat.count} calls (${cat.pct}%)`}>
                      <div className="overview-legend-left">
                        <span
                          className="overview-legend-dot"
                          style={{ background: cat.color }}
                        />
                        <span className="overview-legend-name">{cat.category}</span>
                      </div>
                      <span className="overview-legend-stat">
                        {cat.count} calls ({cat.pct}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Horizontal Progress Bars (matching exact category colors) */}
              <div className="overview-bars-list">
                {categories.map((cat, idx) => (
                  <div key={idx}>
                    <div className="overview-bar-meta">
                      <span
                        style={{
                          color: '#1e293b',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                        title={cat.category}
                      >
                        {cat.category}
                      </span>
                      <span style={{ color: '#475569', whiteSpace: 'nowrap', flexShrink: 0 }}>
                        {cat.count} calls ({cat.pct}%)
                      </span>
                    </div>
                    <div className="overview-bar-track">
                      <div
                        className="overview-bar-fill"
                        style={{
                          width: `${cat.pct}%`,
                          background: cat.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};
