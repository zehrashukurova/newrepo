/**
 * Badam Holiday Homes — Dashboard
 * Vanilla JavaScript
 */

'use strict';

/* ============================================
   Data
   ============================================ */
const OPERATIONS_DATA = [
  { property: 'Villa Marina #1', guest: 'James Thornton', checkIn: 'Jun 05', checkOut: 'Jun 10', status: 'confirmed', amount: 'AED 3,200' },
  { property: 'Palm Suite #3', guest: 'Sarah Al-Khalid', checkIn: 'Jun 08', checkOut: 'Jun 12', status: 'pending', amount: 'AED 1,650' },
  { property: 'Downtown Loft', guest: 'Marco Ferretti', checkIn: 'Jun 14', checkOut: 'Jun 18', status: 'cancelled', amount: 'AED 2,400' },
  { property: 'Villa Marina #2', guest: 'Aisha Rahman', checkIn: 'Jun 20', checkOut: 'Jun 25', status: 'confirmed', amount: 'AED 4,100' },
];

const ACTIVITY_DATA = [
  {
    type: 'check-in',
    title: 'New check-in',
    description: 'Guest John Doe checked in',
    time: '2h ago',
    iconClass: 'activity-icon--green',
    icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>',
  },
  {
    type: 'check-out',
    title: 'New check-out',
    description: 'Guest Jane Smith checked out',
    time: '5h ago',
    iconClass: 'activity-icon--red',
    icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  },
  {
    type: 'booking',
    title: 'New booking',
    description: 'Booking #12345 confirmed',
    time: '1d ago',
    iconClass: 'activity-icon--purple',
    icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  },
  {
    type: 'payment',
    title: 'Payment received',
    description: 'Payment received',
    time: '2d ago',
    iconClass: 'activity-icon--orange',
    icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',
  },
  {
    type: 'update',
    title: 'Property updated',
    description: 'Property Beach House updated',
    time: '3d ago',
    iconClass: 'activity-icon--blue',
    icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  },
];

const TRENDS_DATA = {
  revenue: {
    label: 'Revenue',
    data: [0, 0, 0, 0, 0, 0, 0],
    color: '#22C55E',
    yMax: 4,
    stepSize: 1,
    formatTick(value) {
      return `$${value}`;
    },
    formatTooltip(value) {
      return `$${value}`;
    },
  },
  occupancy: {
    label: 'Occupancy',
    data: [0, 18, 32, 28, 45, 38, 52],
    color: '#3B82F6',
    yMax: 100,
    stepSize: 25,
    formatTick(value) {
      return `${value}%`;
    },
    formatTooltip(value) {
      return `${value}%`;
    },
  },
  tasks: {
    label: 'Tasks Completed',
    data: [2, 4, 1, 6, 3, 5, 2],
    color: '#F97316',
    yMax: 8,
    stepSize: 2,
    formatTick(value) {
      return value;
    },
    formatTooltip(value) {
      return `${value} tasks`;
    },
  },
};

const TREND_LABELS = ['May 30', 'May 31', 'Jun 01', 'Jun 02', 'Jun 03', 'Jun 04', 'Jun 05'];

const CHANNEL_DATA = {
  labels: ['Direct', 'Airbnb', 'Booking', 'Other'],
  values: [1, 1, 1, 1],
  colors: ['#22C55E', '#EF4444', '#3B82F6', '#8B5CF6'],
};

/* ============================================
   Properties Data
   ============================================ */
const PROPERTIES_DATA = [
  {
    id: 'BHH-001',
    name: 'Villa Marina #1',
    location: 'Marina Walk, Dubai',
    thumbColor: '#3B82F6',
    type: 'Villa',
    area: 'Marina',
    beds: 5, baths: 4, guests: 10, size: '480 sqm',
    owner: { name: 'Khalid Al-Mansouri', phone: '+971 50 123 4567', initials: 'KA', color: '#22C55E' },
    occupancy: 78, revenue: 12400, status: 'active',
    rentalPeriod: 'Jun – Aug 2026', publishedDate: 'Jan 10, 2026',
  },
  {
    id: 'BHH-002',
    name: 'Palm Suite #3',
    location: 'Palm Jumeirah, Dubai',
    thumbColor: '#22C55E',
    type: 'Apartment',
    area: 'Palm Jumeirah',
    beds: 2, baths: 2, guests: 4, size: '165 sqm',
    owner: { name: 'Sarah Al-Khalid', phone: '+971 55 987 6543', initials: 'SK', color: '#3B82F6' },
    occupancy: 45, revenue: 4800, status: 'active',
    rentalPeriod: 'Jun – Dec 2026', publishedDate: 'Feb 03, 2026',
  },
  {
    id: 'BHH-003',
    name: 'Downtown Loft',
    location: 'Sheikh Mohammed Blvd, Dubai',
    thumbColor: '#F97316',
    type: 'Apartment',
    area: 'Downtown Dubai',
    beds: 1, baths: 1, guests: 2, size: '90 sqm',
    owner: { name: 'Ahmed Hassan', phone: '+971 52 456 7890', initials: 'AH', color: '#F97316' },
    occupancy: 62, revenue: 3200, status: 'maintenance',
    rentalPeriod: 'Jul – Sep 2026', publishedDate: 'Mar 15, 2026',
  },
  {
    id: 'BHH-004',
    name: 'Beach House #2',
    location: 'JBR Walk, Dubai',
    thumbColor: '#8B5CF6',
    type: 'Villa',
    area: 'JBR',
    beds: 4, baths: 3, guests: 8, size: '320 sqm',
    owner: { name: 'Fatima Al-Rashid', phone: '+971 54 321 0987', initials: 'FR', color: '#8B5CF6' },
    occupancy: 91, revenue: 18600, status: 'active',
    rentalPeriod: 'May – Oct 2026', publishedDate: 'Dec 20, 2025',
  },
  {
    id: 'BHH-005',
    name: 'Studio 404',
    location: 'Business Bay, Dubai',
    thumbColor: '#EC4899',
    type: 'Studio',
    area: 'Business Bay',
    beds: 0, baths: 1, guests: 2, size: '48 sqm',
    owner: { name: 'Marco Ferretti', phone: '+971 58 765 4321', initials: 'MF', color: '#EC4899' },
    occupancy: 30, revenue: 1900, status: 'inactive',
    rentalPeriod: 'Jun – Jul 2026', publishedDate: 'Apr 01, 2026',
  },
  {
    id: 'BHH-006',
    name: 'The Penthouse',
    location: 'DIFC Gate, Dubai',
    thumbColor: '#14B8A6',
    type: 'Penthouse',
    area: 'DIFC',
    beds: 3, baths: 3, guests: 6, size: '280 sqm',
    owner: { name: 'Aisha Rahman', phone: '+971 50 234 5678', initials: 'AR', color: '#14B8A6' },
    occupancy: 85, revenue: 22100, status: 'active',
    rentalPeriod: 'Jun – Dec 2026', publishedDate: 'Nov 05, 2025',
  },
];

let propFilters = { status: '', type: '', area: '', minBeds: '', minGuests: '', sortBy: 'name' };
let currentPropView = 'list';

const PROP_PHOTOS = [
  'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/30/b0/23/2b/caption.jpg?w=1200&h=-1&s=1',
  'https://cf.bstatic.com/xdata/images/hotel/max1024x768/562018261.jpg?k=6b29082e9d250c0bc93cad9143eed2cb514fdbdd449e6b0bef36fa2fac7152c1&o=',
  'https://cf.bstatic.com/xdata/images/hotel/max1024x768/184163781.jpg?k=4a521dddb42c1ac6e2a73419a02312831aced54443a91059c2484fb2a38fbb50&o=',
  'https://hredevelopment.com/wp-content/uploads/2025/05/Luxury-Apartments-in-Dubai.jpg',
];

/* ============================================
   Chart Instances
   ============================================ */
let trendsChart = null;
let channelChart = null;
let currentTrendKey = 'revenue';

const GAUGE_CONFIG = {
  cx: 110,
  cy: 100,
  radius: 82,
  strokeWidth: 7,
};

const AXIS_TICK_COLOR = '#6B7280';

/* ============================================
   Utility Functions
   ============================================ */
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function createBadge(status) {
  const label = status === 'cancelled' ? 'Canceled' : capitalize(status);
  return `<span class="badge badge--${status}">${label}</span>`;
}

/* ============================================
   Render Functions
   ============================================ */
function renderOperationsTable() {
  const tbody = document.getElementById('operationsBody');
  if (!tbody) return;

  tbody.innerHTML = OPERATIONS_DATA.map((row) => `
    <tr>
      <td>${row.property}</td>
      <td>${row.guest}</td>
      <td>${row.checkIn}</td>
      <td>${row.checkOut}</td>
      <td>${createBadge(row.status)}</td>
      <td>${row.amount}</td>
    </tr>
  `).join('');
}

function renderActivityTimeline() {
  const timeline = document.getElementById('activityTimeline');
  if (!timeline) return;

  timeline.innerHTML = ACTIVITY_DATA.map((item) => `
    <li class="activity-item">
      <div class="activity-icon ${item.iconClass}">${item.icon}</div>
      <div class="activity-body">
        <div class="activity-title">${item.title}</div>
        <div class="activity-desc">${item.description}</div>
      </div>
      <span class="activity-time">${item.time}</span>
    </li>
  `).join('');
}

/* ============================================
   Chart Functions
   ============================================ */
function gaugePolarPoint(cx, cy, radius, degrees) {
  const radians = (degrees * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(radians),
    y: cy - radius * Math.sin(radians),
  };
}

function buildGaugeArcPath(cx, cy, radius, percent) {
  const start = gaugePolarPoint(cx, cy, radius, 180);
  const endAngle = 180 - (180 * (percent / 100));
  const end = gaugePolarPoint(cx, cy, radius, endAngle);

  if (percent <= 0) {
    return '';
  }

  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

function buildGaugeTrackPath(cx, cy, radius) {
  const start = gaugePolarPoint(cx, cy, radius, 180);
  const end = gaugePolarPoint(cx, cy, radius, 0);
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

function renderOccupancyGauge(percent = 0, occupied = 4, total = 0) {
  const { cx, cy, radius } = GAUGE_CONFIG;
  const track = document.getElementById('gaugeTrack');
  const value = document.getElementById('gaugeValue');
  const dot = document.getElementById('gaugeDot');
  const percentEl = document.getElementById('gaugePercent');
  const fractionEl = document.getElementById('gaugeFraction');

  if (!track || !value || !dot) return;

  const startPoint = gaugePolarPoint(cx, cy, radius, 180);

  track.setAttribute('d', buildGaugeTrackPath(cx, cy, radius));
  value.setAttribute('d', buildGaugeArcPath(cx, cy, radius, percent));
  dot.setAttribute('cx', startPoint.x.toFixed(2));
  dot.setAttribute('cy', startPoint.y.toFixed(2));
  dot.setAttribute('r', '5');

  if (percentEl) {
    percentEl.textContent = `${percent}%`;
  }

  if (fractionEl) {
    fractionEl.textContent = `${occupied} / ${total}`;
  }
}

function buildTrendChartOptions(trendKey) {
  const trend = TRENDS_DATA[trendKey];
  const isDark = document.body.classList.contains('dark');

  return {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: { left: 4, right: 8, top: 4, bottom: 0 },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#111827',
        titleFont: { family: 'Inter', size: 13, weight: '600' },
        bodyFont: { family: 'Inter', size: 12, weight: '500' },
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label(context) {
            return trend.formatTooltip(context.parsed.y);
          },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: {
          font: { family: 'Inter', size: 12, weight: '500' },
          color: AXIS_TICK_COLOR,
        },
      },
      y: {
        beginAtZero: true,
        max: trend.yMax,
        ticks: {
          stepSize: trend.stepSize,
          padding: 8,
          font: { family: 'Inter', size: 12, weight: '600' },
          color: AXIS_TICK_COLOR,
          callback(value) {
            return trend.formatTick(value);
          },
        },
        grid: {
          color: isDark ? '#374151' : '#E5E7EB',
        },
        border: { display: false },
      },
    },
  };
}

function buildTrendDataset(trendKey) {
  const trend = TRENDS_DATA[trendKey];

  return {
    label: trend.label,
    data: [...trend.data],
    borderColor: trend.color,
    backgroundColor: `${trend.color}1A`,
    borderWidth: 2.5,
    pointRadius: 4,
    pointBackgroundColor: trend.color,
    pointBorderColor: '#fff',
    pointBorderWidth: 2,
    pointHoverRadius: 6,
    fill: true,
    tension: 0.35,
  };
}

function initTrendsChart(trendKey = 'revenue') {
  const canvas = document.getElementById('trendsChart');
  if (!canvas) return;

  currentTrendKey = trendKey;

  if (trendsChart) {
    trendsChart.destroy();
  }

  trendsChart = new Chart(canvas, {
    type: 'line',
    data: {
      labels: TREND_LABELS,
      datasets: [buildTrendDataset(trendKey)],
    },
    options: buildTrendChartOptions(trendKey),
  });
}

function updateTrendsChart(trendKey) {
  const trend = TRENDS_DATA[trendKey];
  if (!trend) return;

  currentTrendKey = trendKey;

  if (!trendsChart) {
    initTrendsChart(trendKey);
    return;
  }

  trendsChart.data.datasets[0] = buildTrendDataset(trendKey);
  trendsChart.options = buildTrendChartOptions(trendKey);
  trendsChart.update();
}

function initChannelChart() {
  const canvas = document.getElementById('channelChart');
  if (!canvas) return;

  channelChart = new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: CHANNEL_DATA.labels,
      datasets: [{
        data: CHANNEL_DATA.values,
        backgroundColor: CHANNEL_DATA.colors,
        borderWidth: 3,
        borderColor: '#FFFFFF',
        hoverOffset: 6,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      cutout: '62%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#111827',
          titleFont: { family: 'Inter', size: 13 },
          bodyFont: { family: 'Inter', size: 12 },
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label(ctx) {
              return ` ${ctx.label}: 0.00 د.إ`;
            },
          },
        },
      },
    },
  });
}

function switchTrend(trendKey) {
  const tabs = document.querySelectorAll('.trend-tab');
  tabs.forEach((tab) => {
    const isActive = tab.dataset.trend === trendKey;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', isActive);
  });
  updateTrendsChart(trendKey);
}

/* ============================================
   Properties Page
   ============================================ */
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function occColor(pct) {
  if (pct >= 75) return '#22C55E';
  if (pct >= 50) return '#3B82F6';
  if (pct >= 25) return '#F97316';
  return '#EF4444';
}

function formatRevenue(amount) {
  return `AED ${amount.toLocaleString()}`;
}

const PROP_HOUSE_ICON = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;
const PROP_PIN_ICON = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;
const PROP_DOT_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="5" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="19" r="1.5" fill="currentColor"/></svg>`;
const PROP_BED_ICON  = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`;
const PROP_BATH_ICON = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="10" y1="5" x2="8" y2="7"/><line x1="2" y1="12" x2="22" y2="12"/></svg>`;
const PROP_AREA_ICON   = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>`;
const PROP_PERSON_ICON = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>`;
const PROP_CLOCK_ICON  = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>`;

function renderPropertiesTable(data) {
  const tbody = document.getElementById('propertiesBody');
  if (!tbody) return;

  if (!data || data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;padding:48px 16px;color:var(--color-text-muted);font-size:0.9rem;font-weight:500;">No properties match your filters.</td></tr>`;
    return;
  }

  tbody.innerHTML = data.map((p, i) => {
    const ownerBg = hexToRgba(p.owner.color, 0.12);
    const photoSrc = PROP_PHOTOS[i % PROP_PHOTOS.length];
    const bedsText = p.beds === 0 ? 'Studio' : `${p.beds} bd`;
    return `
      <tr class="prop-row">
        <td class="col-check"><input type="checkbox" class="prop-checkbox" aria-label="Select ${p.name}"></td>
        <td class="col-property">
          <div class="prop-cell">
            <div class="prop-thumb">
              <span class="prop-status prop-status--${p.status} prop-img-badge">${capitalize(p.status)}</span>
              <img src="${photoSrc}" alt="${p.name}" class="prop-thumb-img" loading="lazy">
            </div>
            <div class="prop-info">
              <span class="prop-name">${p.name}</span>
              <span class="prop-loc">${PROP_PIN_ICON}${p.location}</span>
              <div class="prop-specs">
                <span class="prop-spec">${PROP_BED_ICON}${bedsText}</span>
                <span class="prop-spec">${PROP_BATH_ICON}${p.baths} ba</span>
                <span class="prop-spec">${PROP_AREA_ICON}${p.size}</span>
                <span class="prop-spec">${PROP_PERSON_ICON}${p.owner.name}</span>
                <span class="prop-spec">${PROP_CLOCK_ICON}${p.publishedDate}</span>
              </div>
            </div>
          </div>
        </td>
        <td class="col-actions"><button class="prop-dot-btn" data-prop-id="${p.id}" aria-label="Actions for ${p.name}" aria-haspopup="menu" aria-expanded="false">${PROP_DOT_ICON}</button></td>
      </tr>`;
  }).join('');
}

function renderPropertiesGrid(data) {
  const grid = document.getElementById('propGridView');
  if (!grid) return;

  if (!data || data.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px 16px;color:var(--color-text-muted);font-size:0.9rem;font-weight:500;">No properties match your filters.</div>`;
    return;
  }

  grid.innerHTML = data.map((p, i) => {
    const color = occColor(p.occupancy);
    const bedsLabel = p.beds === 0 ? 'Studio' : `${p.beds} bed${p.beds > 1 ? 's' : ''}`;
    const ownerBg = hexToRgba(p.owner.color, 0.12);
    const photoSrc = PROP_PHOTOS[i % PROP_PHOTOS.length];
    return `
      <div class="prop-card">
        <div class="prop-card__thumb">
          <img src="${photoSrc}" alt="${p.name}" class="prop-card-thumb-img" loading="lazy">
        </div>
        <div class="prop-card__body">
          <div class="prop-card__top">
            <span class="prop-status prop-status--${p.status}">${capitalize(p.status)}</span>
            <button class="prop-dot-btn" aria-label="Actions for ${p.name}">${PROP_DOT_ICON}</button>
          </div>
          <h3 class="prop-card__name">${p.name}</h3>
          <p class="prop-card__subloc">${PROP_PIN_ICON}${p.location}</p>
          <div class="prop-card__pills">
            <span class="type-pill">${p.type}</span>
            <span class="type-pill">${p.area}</span>
            <span class="type-pill">${bedsLabel} · ${p.guests} guests</span>
          </div>
          <div class="prop-card__divider"></div>
          <div class="prop-card__stats">
            <div class="prop-card__stat">
              <span class="stat-label">Occupancy</span>
              <span class="stat-val" style="color:${color}">${p.occupancy}%</span>
              <div class="occ-bar-track"><div class="occ-bar-fill" style="width:${p.occupancy}%;background:${color}"></div></div>
            </div>
            <div class="prop-card__stat" style="text-align:right">
              <span class="stat-label">Revenue</span>
              <span class="stat-val">${formatRevenue(p.revenue)}</span>
            </div>
          </div>
          <div class="prop-card__owner">
            <div class="owner-av" style="background:${ownerBg};color:${p.owner.color}">${p.owner.initials}</div>
            <div class="owner-info">
              <span class="owner-name">${p.owner.name}</span>
              <span class="owner-phone">${p.owner.phone}</span>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}

function renderProperties(data) {
  const tableView = document.getElementById('propTableView');
  const gridView = document.getElementById('propGridView');
  if (currentPropView === 'grid') {
    if (tableView) tableView.style.display = 'none';
    if (gridView) { gridView.style.display = ''; gridView.classList.add('active'); }
    renderPropertiesGrid(data);
  } else {
    if (tableView) tableView.style.display = '';
    if (gridView) { gridView.style.display = 'none'; gridView.classList.remove('active'); }
    renderPropertiesTable(data);
  }
}

function applyPropFilters() {
  let data = [...PROPERTIES_DATA];
  const searchVal = (document.getElementById('propSearchInput')?.value || '').toLowerCase().trim();

  if (searchVal) {
    data = data.filter((p) =>
      p.name.toLowerCase().includes(searchVal) ||
      p.id.toLowerCase().includes(searchVal) ||
      p.location.toLowerCase().includes(searchVal)
    );
  }

  if (propFilters.status) data = data.filter((p) => p.status === propFilters.status);
  if (propFilters.type) data = data.filter((p) => p.type === propFilters.type);
  if (propFilters.area) data = data.filter((p) => p.area === propFilters.area);
  if (propFilters.minBeds) data = data.filter((p) => p.beds >= parseInt(propFilters.minBeds, 10));
  if (propFilters.minGuests) data = data.filter((p) => p.guests >= parseInt(propFilters.minGuests, 10));

  if (propFilters.sortBy === 'name') data.sort((a, b) => a.name.localeCompare(b.name));
  else if (propFilters.sortBy === 'revenue-desc') data.sort((a, b) => b.revenue - a.revenue);
  else if (propFilters.sortBy === 'revenue-asc') data.sort((a, b) => a.revenue - b.revenue);
  else if (propFilters.sortBy === 'occ-desc') data.sort((a, b) => b.occupancy - a.occupancy);
  else if (propFilters.sortBy === 'occ-asc') data.sort((a, b) => a.occupancy - b.occupancy);

  renderProperties(data);
}

function initPropertiesPage() {
  const searchToggle = document.getElementById('propSearchToggle');
  const searchBar = document.getElementById('propSearchBar');
  const searchInput = document.getElementById('propSearchInput');

  if (searchToggle && searchBar) {
    searchToggle.addEventListener('click', () => {
      const isOpen = searchBar.classList.toggle('open');
      if (isOpen && searchInput) searchInput.focus();
      else if (!isOpen && searchInput) searchInput.value = '';
      if (!isOpen) applyPropFilters();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyPropFilters);
  }

  const filterBtn = document.getElementById('propFilterBtn');
  const filterOverlay = document.getElementById('filterOverlay');
  const filterClose = document.getElementById('filterModalClose');
  const filterCancel = document.getElementById('filterCancel');
  const filterApply = document.getElementById('filterApply');
  const filterClear = document.getElementById('filterClear');

  function openFilter() { filterOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeFilter() { filterOverlay.classList.remove('open'); document.body.style.overflow = ''; }

  if (filterBtn) filterBtn.addEventListener('click', openFilter);
  if (filterClose) filterClose.addEventListener('click', closeFilter);
  if (filterCancel) filterCancel.addEventListener('click', closeFilter);
  if (filterOverlay) {
    filterOverlay.addEventListener('click', (e) => { if (e.target === filterOverlay) closeFilter(); });
  }

  if (filterApply) {
    filterApply.addEventListener('click', () => {
      propFilters.status = document.getElementById('filterStatus')?.value || '';
      propFilters.type = document.getElementById('filterType')?.value || '';
      propFilters.area = document.getElementById('filterArea')?.value || '';
      propFilters.minBeds = document.getElementById('filterMinBeds')?.value || '';
      propFilters.minGuests = document.getElementById('filterMinGuests')?.value || '';
      propFilters.sortBy = document.getElementById('filterSortBy')?.value || 'name';
      closeFilter();
      applyPropFilters();
    });
  }

  if (filterClear) {
    filterClear.addEventListener('click', () => {
      propFilters = { status: '', type: '', area: '', minBeds: '', minGuests: '', sortBy: 'name' };
      ['filterStatus', 'filterType', 'filterArea', 'filterMinBeds', 'filterMinGuests'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      const sortEl = document.getElementById('filterSortBy');
      if (sortEl) sortEl.value = 'name';
    });
  }

  const viewToggle = document.getElementById('viewToggle');
  if (viewToggle) {
    viewToggle.addEventListener('click', (e) => {
      const btn = e.target.closest('.view-toggle-btn');
      if (!btn) return;
      viewToggle.querySelectorAll('.view-toggle-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      currentPropView = btn.dataset.view;
      applyPropFilters();
    });
  }

  const selectAll = document.getElementById('selectAllProps');
  const tbody = document.getElementById('propertiesBody');
  if (selectAll && tbody) {
    selectAll.addEventListener('change', () => {
      tbody.querySelectorAll('.prop-checkbox').forEach((cb) => { cb.checked = selectAll.checked; });
    });
    tbody.addEventListener('change', (e) => {
      if (!e.target.classList.contains('prop-checkbox')) return;
      const all = tbody.querySelectorAll('.prop-checkbox');
      const checked = tbody.querySelectorAll('.prop-checkbox:checked');
      selectAll.indeterminate = checked.length > 0 && checked.length < all.length;
      selectAll.checked = checked.length === all.length;
    });
  }

  // 3-dot dropdown (portal to body so it escapes table overflow)
  const DD_WIDTH = 188;
  const ddMenu = document.createElement('div');
  ddMenu.className = 'prop-dropdown';
  ddMenu.setAttribute('role', 'menu');
  ddMenu.innerHTML = `
    <button class="prop-dd-item" role="menuitem" data-action="view">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
      View Details
    </button>
    <button class="prop-dd-item" role="menuitem" data-action="edit">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      Edit
    </button>
    <button class="prop-dd-item" role="menuitem" data-action="media">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
      Manage Media
    </button>
    <div class="prop-dd-sep" role="separator"></div>
    <button class="prop-dd-item" role="menuitem" data-action="archive">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>
      Archive
    </button>
    <button class="prop-dd-item prop-dd-item--danger" role="menuitem" data-action="delete">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
      Delete
    </button>`;
  document.body.appendChild(ddMenu);

  let ddActiveBtn = null;

  function openPropDd(btn) {
    const rect = btn.getBoundingClientRect();
    ddMenu.style.top = `${rect.bottom + 5}px`;
    ddMenu.style.left = `${Math.max(8, rect.right - DD_WIDTH)}px`;
    ddMenu.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    ddActiveBtn = btn;
  }

  function closePropDd() {
    if (!ddMenu.classList.contains('open')) return;
    ddMenu.classList.remove('open');
    if (ddActiveBtn) { ddActiveBtn.setAttribute('aria-expanded', 'false'); ddActiveBtn = null; }
  }

  const propTbody = document.getElementById('propertiesBody');
  if (propTbody) {
    propTbody.addEventListener('click', (e) => {
      const btn = e.target.closest('.prop-dot-btn');
      if (!btn) return;
      e.stopPropagation();
      if (ddActiveBtn === btn && ddMenu.classList.contains('open')) {
        closePropDd();
      } else {
        closePropDd();
        openPropDd(btn);
      }
    });
  }

  ddMenu.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = e.target.closest('[data-action]');
    if (!item) return;
    const action = item.dataset.action;
    const propId = ddActiveBtn ? ddActiveBtn.dataset.propId : null;
    closePropDd();
    if (action === 'view' && propId) {
      window.location.href = `property-details.html?id=${propId}`;
    }
  });
  document.addEventListener('click', closePropDd);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePropDd(); });
  document.addEventListener('scroll', closePropDd, true);
}

/* ============================================
   Navigation
   ============================================ */
function initPageNav() {
  const navItems = document.querySelectorAll('.nav-item[data-page]');
  const pages = {
    dashboard: document.getElementById('dashboardPage'),
    properties: document.getElementById('propertiesPage'),
  };

  navItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const page = item.dataset.page;

      document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('active'));
      item.classList.add('active');

      Object.values(pages).forEach((p) => { if (p) p.style.display = 'none'; });
      if (pages[page]) pages[page].style.display = '';
    });
  });

  const propertiesCard = document.querySelector('.metric-card--purple');
  if (propertiesCard) {
    propertiesCard.style.cursor = 'pointer';
    propertiesCard.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      const propertiesNav = document.querySelector('.nav-item[data-page="properties"]');
      if (propertiesNav) propertiesNav.classList.add('active');
      Object.values(pages).forEach(p => { if (p) p.style.display = 'none'; });
      if (pages.properties) pages.properties.style.display = '';
    });
  }
}

function initSidebarToggles() {
  const toggles = document.querySelectorAll('.nav-toggle');

  toggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const group = toggle.closest('.nav-group');
      const isOpen = group.classList.contains('open');

      group.classList.toggle('open');
      toggle.setAttribute('aria-expanded', !isOpen);
    });
  });
}

function initSidebarCollapse() {
  const collapseBtn = document.getElementById('sidebarCollapseBtn');
  const menuToggle = document.getElementById('menuToggle');
  const app = document.querySelector('.app');
  if (!app) return;

  if (collapseBtn) {
    collapseBtn.addEventListener('click', () => app.classList.toggle('sidebar-hidden'));
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      if (window.innerWidth > 768 && app.classList.contains('sidebar-hidden')) {
        app.classList.remove('sidebar-hidden');
        const overlay = document.querySelector('.sidebar-overlay');
        const sidebar = document.getElementById('sidebar');
        if (overlay) overlay.classList.remove('visible');
        if (sidebar) sidebar.classList.remove('open');
      }
    });
  }
}

function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');

  if (!menuToggle || !sidebar) return;

  let overlay = document.querySelector('.sidebar-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
  }

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('visible');
  }

  menuToggle.addEventListener('click', () => {
    if (sidebar.classList.contains('open')) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  overlay.addEventListener('click', closeSidebar);
}

/* ============================================
   Theme Toggle
   ============================================ */
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');

    const isDark = document.body.classList.contains('dark');
    themeToggle.innerHTML = isDark
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

    updateChartThemes();
  });
}

function updateChartThemes() {
  const isDark = document.body.classList.contains('dark');
  const gridColor = isDark ? '#374151' : '#E5E7EB';
  const borderColor = isDark ? '#1F2937' : '#FFFFFF';

  if (trendsChart) {
    trendsChart.options = buildTrendChartOptions(currentTrendKey);
    trendsChart.options.scales.y.grid.color = gridColor;
    trendsChart.update();
  }

  if (channelChart) {
    channelChart.data.datasets[0].borderColor = borderColor;
    channelChart.update();
  }
}

/* ============================================
   Event Listeners
   ============================================ */
function initTrendTabs() {
  const tabs = document.querySelectorAll('.trend-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      switchTrend(tab.dataset.trend);
    });
  });
}

function initDateFilter() {
  const filterBtn = document.getElementById('dateFilter');
  const label = document.getElementById('dateFilterLabel');
  if (!filterBtn || !label) return;

  const options = ['7 days', '30 days', '90 days', 'This year'];
  let currentIndex = 0;

  filterBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % options.length;
    label.textContent = options[currentIndex];
  });
}

/* ============================================
   Initialize
   ============================================ */
function init() {
  renderOperationsTable();
  renderActivityTimeline();
  renderProperties(PROPERTIES_DATA);
  initPageNav();
  initSidebarToggles();
  initMobileMenu();
  initSidebarCollapse();
  initThemeToggle();
  initTrendTabs();
  initDateFilter();
  initPropertiesPage();
  renderOccupancyGauge(0, 4, 0);
  initTrendsChart('revenue');
  initChannelChart();
}

document.addEventListener('DOMContentLoaded', init);
