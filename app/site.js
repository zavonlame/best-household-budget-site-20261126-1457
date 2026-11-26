// DompetKita — shared behaviour for every page.
// One module, loaded by each page: it marks the current nav item and
// then runs the renderer for the page named in <body data-page="...">.
// All numbers come from data.js; the page never types a total twice.

import * as D from './data.js';
import * as C from './charts.js';

export function rp(amount) {
  return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
}

export function rpShort(amount) {
  if (amount >= 1000000) {
    const millions = amount / 1000000;
    const text = millions % 1 === 0 ? String(millions) : millions.toFixed(1).replace('.', ',');
    return 'Rp ' + text + ' jt';
  }
  if (amount >= 1000) return 'Rp ' + Math.round(amount / 1000) + ' rb';
  return 'Rp ' + Math.round(amount);
}

export function pct(part, whole) {
  return ((part / whole) * 100).toFixed(1).replace('.', ',') + '%';
}

function moneyCell(amount) {
  return rp(amount);
}

function dayOf(dateText) {
  return Number(dateText.slice(8, 10));
}

function markNav() {
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.main a').forEach((link) => {
    if (link.getAttribute('href') === here) link.setAttribute('aria-current', 'page');
  });
}

// --- Dashboard -------------------------------------------------------

function renderDashboard() {
  const income = D.sumIncome();
  const spent = D.sumSpent();
  const saved = income - spent;
  document.getElementById('kpi-income').textContent = rp(income);
  document.getElementById('kpi-spent').textContent = rp(spent);
  document.getElementById('kpi-saved').textContent = rp(saved);
  document.getElementById('kpi-saved-rate').textContent =
    'Saved ' + pct(saved, income) + ' of income this month.';
  document.getElementById('kpi-budget').textContent = rp(D.budgetTotal() - spent);
  document.getElementById('kpi-budget-note').textContent =
    'Under the ' + rp(D.budgetTotal()) + ' monthly budget.';

  const top = [...D.CATEGORIES]
    .map((cat) => ({ ...cat, actual: D.actualFor(cat.id) }))
    .sort((a, b) => b.actual - a.actual)
    .slice(0, 5);
  document.getElementById('top-categories').innerHTML = top
    .map((cat) => {
      const over = cat.actual > cat.budget;
      const width = Math.min(100, (cat.actual / cat.budget) * 100);
      return `<div class="budget-row"><div class="row-head"><span><span class="dot" style="background:${cat.color}"></span>${cat.label}</span><span class="nowrap"><strong>${rp(cat.actual)}</strong> <span class="muted">of ${rp(cat.budget)}</span></span></div><div class="bar-track"><div class="bar-fill${over ? ' over' : ''}" style="width:${width}%"></div></div></div>`;
    })
    .join('');

  document.getElementById('goal-mini').innerHTML = D.GOALS.map((goal) => {
    const done = Math.round((goal.saved / goal.target) * 100);
    return `<div class="budget-row"><div class="row-head"><span>${goal.name}</span><span class="nowrap"><strong>${done}%</strong> <span class="muted">· ${rp(goal.saved)} of ${rp(goal.target)}</span></span></div><div class="bar-track"><div class="bar-fill gold" style="width:${done}%"></div></div></div>`;
  }).join('');

  const recent = [...D.TRANSACTIONS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  document.getElementById('recent-list').innerHTML = recent
    .map((row) => `<tr><td>${dayOf(row.date)} Nov</td><td>${row.label}</td><td>${D.categoryLabel(row.category)}</td><td class="num">${moneyCell(row.amount)}</td></tr>`)
    .join('');

  document.getElementById('dec-bills').textContent =
    D.BILLS.length + ' bills · ' + rp(D.billsTotal()) + ' · first due 1 Dec (rent)';

  const calcInput = document.getElementById('calc-amount');
  const calcOut = document.getElementById('calc-result');
  const emergency = D.GOALS[0];
  const remaining = emergency.target - emergency.saved;
  const runCalc = () => {
    const monthly = Number(calcInput.value) || 0;
    if (monthly <= 0) {
      calcOut.textContent = 'Enter a monthly amount above Rp 0 to see the date.';
      return;
    }
    const months = Math.ceil(remaining / monthly);
    const finish = new Date(2026, 11 + months, 1);
    const monthName = finish.toLocaleString('en-US', { month: 'long', year: 'numeric' });
    calcOut.innerHTML =
      'At <strong>' + rp(monthly) + ' a month</strong>, the remaining <strong>' + rp(remaining) +
      '</strong> for the emergency fund is saved in <strong>' + months + (months === 1 ? ' month' : ' months') +
      '</strong> — full by <strong>' + monthName + '</strong>.';
  };
  calcInput.addEventListener('input', runCalc);
  runCalc();
}

// --- Budget page -----------------------------------------------------

function renderBudget() {
  const spent = D.sumSpent();
  const body = document.getElementById('budget-body');
  const draw = (filter) => {
    const rows = D.CATEGORIES.map((cat) => ({ ...cat, actual: D.actualFor(cat.id) }))
      .filter((cat) => {
        if (filter === 'over') return cat.actual > cat.budget;
        if (filter === 'under') return cat.actual < cat.budget;
        return true;
      });
    body.innerHTML = rows
      .map((cat) => {
        const diff = cat.actual - cat.budget;
        const state = diff > 0 ? 'over' : diff < 0 ? 'under' : '';
        const diffText = diff === 0 ? 'On budget' : (diff > 0 ? '+' : '\u2212') + ' ' + rp(Math.abs(diff));
        const width = Math.min(100, (cat.actual / cat.budget) * 100);
        return `<tr class="${state}"><td><span class="dot" style="background:${cat.color}"></span>${cat.label}</td><td class="num">${rp(cat.budget)}</td><td class="num">${rp(cat.actual)}</td><td class="num diff">${diffText}</td><td class="num">${pct(cat.actual, spent)}</td><td style="min-width:120px"><div class="bar-track"><div class="bar-fill${diff > 0 ? ' over' : ''}" style="width:${width}%"></div></div></td></tr>`;
      })
      .join('');
    document.getElementById('budget-count').textContent =
      rows.length + ' of ' + D.CATEGORIES.length + ' categories shown.';
  };
  document.querySelectorAll('[data-budget-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-budget-filter]').forEach((other) => other.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      draw(button.dataset.budgetFilter);
    });
  });
  draw('all');
}

// --- Expenses page ---------------------------------------------------

function renderExpenses() {
  const extra = [];
  const search = document.getElementById('tx-search');
  const category = document.getElementById('tx-category');
  const sort = document.getElementById('tx-sort');
  const body = document.getElementById('tx-body');
  const summary = document.getElementById('tx-summary');

  const allRows = () => [...D.TRANSACTIONS, ...extra];

  const draw = () => {
    const needle = search.value.trim().toLowerCase();
    let rows = allRows().filter((row) =>
      (!needle || row.label.toLowerCase().includes(needle)) &&
      (category.value === 'all' || row.category === category.value));
    const byDateDesc = (a, b) => b.date.localeCompare(a.date) || b.amount - a.amount;
    if (sort.value === 'oldest') rows.sort((a, b) => a.date.localeCompare(b.date) || a.amount - b.amount);
    else if (sort.value === 'amount-desc') rows.sort((a, b) => b.amount - a.amount);
    else if (sort.value === 'amount-asc') rows.sort((a, b) => a.amount - b.amount);
    else rows.sort(byDateDesc);
    body.innerHTML = rows
      .map((row) => `<tr><td>${dayOf(row.date)} Nov</td><td>${row.label}</td><td><span class="dot" style="background:${D.categoryColor(row.category)}"></span>${D.categoryLabel(row.category)}</td><td class="num">${rp(row.amount)}</td></tr>`)
      .join('') || '<tr><td colspan="4">No transactions match that search.</td></tr>';
    const total = rows.reduce((sum, row) => sum + row.amount, 0);
    summary.textContent = rows.length + ' transactions · ' + rp(total);
  };

  [search, category, sort].forEach((control) => control.addEventListener('input', draw));
  draw();

  const form = document.getElementById('add-form');
  const note = document.getElementById('add-note');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const amount = Number(document.getElementById('add-amount').value);
    const label = document.getElementById('add-label').value.trim();
    if (!label || !(amount > 0)) {
      note.hidden = false;
      note.textContent = 'Add a description and an amount above Rp 0.';
      return;
    }
    const row = {
      date: document.getElementById('add-date').value || '2026-11-30',
      label,
      category: document.getElementById('add-category').value,
      amount,
    };
    extra.push(row);
    draw();
    note.hidden = false;
    note.textContent = 'Added: ' + label + ' — ' + rp(amount) + ' (' + D.categoryLabel(row.category) + ').';
    form.reset();
    document.getElementById('add-date').value = '2026-11-30';
  });
}

// --- Income page -----------------------------------------------------

function renderIncome() {
  const income = D.sumIncome();
  document.getElementById('income-bars').innerHTML = D.INCOME.map((row) => {
    const width = (row.amount / income) * 100;
    return `<div class="budget-row"><div class="row-head"><span><strong>${row.source}</strong><br><span class="muted small">${row.detail}</span></span><span class="nowrap"><strong>${rp(row.amount)}</strong> <span class="muted">· ${pct(row.amount, income)}</span></span></div><div class="bar-track"><div class="bar-fill" style="width:${width}%"></div></div></div>`;
  }).join('');

  const needs = D.actualFor('housing') + D.actualFor('utilities') + D.actualFor('transport') +
    D.actualFor('school') + D.actualFor('insurance') + D.actualFor('health') + D.actualFor('food');
  const wants = D.actualFor('fun') + D.actualFor('clothing') + D.actualFor('misc');
  const saved = income - D.sumSpent();
  const rule = [
    { name: 'Needs', target: 50, actual: needs, note: 'Housing, food, transport, utilities, school, insurance, health' },
    { name: 'Wants', target: 30, actual: wants, note: 'Eating out, fun, clothing, home extras, miscellaneous' },
    { name: 'Savings', target: 20, actual: saved, note: 'Everything left after spending' },
  ];
  document.getElementById('rule-rows').innerHTML = rule.map((row) => `
    <div class="budget-row"><div class="row-head"><span><strong>${row.name}</strong> — ${row.note}</span><span class="nowrap"><strong>${pct(row.actual, income)}</strong> <span class="muted">vs ${row.target}% rule</span></span></div><div class="bar-track"><div class="bar-fill${row.name === 'Savings' ? ' gold' : ''}" style="width:${(row.actual / income) * 100}%"></div></div><div class="small muted" style="margin-top:4px">${rp(row.actual)} a month · rule says ${rp(income * row.target / 100)}</div></div>`).join('');

  const slider = document.getElementById('freelance-slider');
  const out = document.getElementById('freelance-result');
  const runSlider = () => {
    const freelance = Number(slider.value);
    const total = 12000000 + 6500000 + freelance;
    const saving = total - D.sumSpent();
    out.innerHTML = 'Freelance <strong>' + rp(freelance) + '</strong> → income <strong>' + rp(total) +
      '</strong>, saving <strong>' + rp(saving) + ' a month (' + pct(saving, total) + ')</strong>.';
  };
  slider.addEventListener('input', runSlider);
  runSlider();
}

// --- Goals page ------------------------------------------------------

function renderGoals() {
  const list = document.getElementById('goal-list');
  const state = D.GOALS.map((goal) => ({ ...goal }));

  const draw = () => {
    list.innerHTML = state.map((goal) => {
      const done = Math.min(100, Math.round((goal.saved / goal.target) * 100));
      return `<div class="card"><h3>${goal.name}</h3><p class="muted small">${goal.detail}</p><div class="budget-row"><div class="row-head"><span><strong>${rp(goal.saved)}</strong> saved</span><span class="muted">of ${rp(goal.target)} · ${done}%</span></span></div><div class="bar-track"><div class="bar-fill gold" style="width:${done}%"></div></div><p class="small" style="margin:8px 0 0">${rp(Math.max(0, goal.target - goal.saved))} still to go.</p></div></div>`;
    }).join('');
    document.getElementById('goals-total').textContent =
      'Saved across all four goals: ' + rp(state.reduce((sum, goal) => sum + goal.saved, 0)) + '.';
  };
  draw();

  const form = document.getElementById('goal-form');
  const note = document.getElementById('goal-note');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const amount = Number(document.getElementById('goal-amount').value);
    const goal = state.find((item) => item.id === document.getElementById('goal-select').value);
    if (!goal || !(amount > 0)) {
      note.hidden = false;
      note.textContent = 'Pick a goal and an amount above Rp 0.';
      return;
    }
    goal.saved += amount;
    draw();
    const done = Math.min(100, Math.round((goal.saved / goal.target) * 100));
    note.hidden = false;
    note.textContent = 'Added ' + rp(amount) + ' to ' + goal.name + ' — now ' + done + '% funded (' + rp(goal.saved) + ' of ' + rp(goal.target) + ').';
    form.reset();
  });

  const calcInput = document.getElementById('goal-calc-amount');
  const calcOut = document.getElementById('goal-calc-result');
  const runCalc = () => {
    const monthly = Number(calcInput.value) || 0;
    if (monthly <= 0) {
      calcOut.textContent = 'Enter a monthly saving amount to see the finish line for each goal.';
      return;
    }
    calcOut.innerHTML = '<ul class="tight">' + state.map((goal) => {
      const left = Math.max(0, goal.target - goal.saved);
      const months = left === 0 ? 0 : Math.ceil(left / monthly);
      return `<li><strong>${goal.name}:</strong> ${left === 0 ? 'already funded' : months + (months === 1 ? ' month' : ' months') + ' to go (' + rp(left) + ' left)'}</li>`;
    }).join('') + '</ul>';
  };
  calcInput.addEventListener('input', runCalc);
  runCalc();
}

// --- Bills page ------------------------------------------------------

function renderBills() {
  const state = D.BILLS.map((bill) => ({ ...bill, paid: true }));
  const body = document.getElementById('bills-body');
  const summary = document.getElementById('bills-summary');
  let filter = 'all';

  const draw = () => {
    const paid = state.filter((bill) => bill.paid);
    const unpaid = state.filter((bill) => !bill.paid);
    const paidTotal = paid.reduce((sum, bill) => sum + bill.amount, 0);
    const unpaidTotal = unpaid.reduce((sum, bill) => sum + bill.amount, 0);
    summary.innerHTML = `<strong>${paid.length} paid · ${rp(paidTotal)}</strong> &nbsp;·&nbsp; <strong>${unpaid.length} still to pay · ${rp(unpaidTotal)}</strong> &nbsp;·&nbsp; ${state.length} bills, ${rp(D.billsTotal())} in all.`;
    const rows = state.filter((bill) => filter === 'all' || (filter === 'paid' ? bill.paid : !bill.paid));
    body.innerHTML = rows.map((bill, i) => {
      const index = state.indexOf(bill);
      return `<tr><td>${bill.name}</td><td class="num">${rp(bill.amount)}</td><td>Due ${bill.due}</td><td><span class="pill ${bill.paid ? 'paid' : 'due'}">${bill.paid ? 'Paid ' + bill.paidOn : 'To pay'}</span></td><td><button class="small ghost" data-bill="${index}">${bill.paid ? 'Mark unpaid' : 'Mark paid'}</button></td></tr>`;
    }).join('') || '<tr><td colspan="5">No bills in this view.</td></tr>';
    body.querySelectorAll('[data-bill]').forEach((button) => {
      button.addEventListener('click', () => {
        const bill = state[Number(button.dataset.bill)];
        bill.paid = !bill.paid;
        if (bill.paid) bill.paidOn = bill.due;
        draw();
      });
    });
    document.getElementById('bills-count').textContent = rows.length + ' of ' + state.length + ' bills shown.';
  };

  document.querySelectorAll('[data-bills-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-bills-filter]').forEach((other) => other.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      filter = button.dataset.billsFilter;
      draw();
    });
  });
  draw();
}

// --- Insights page ---------------------------------------------------

function renderInsights() {
  const spent = D.sumSpent();
  const donutItems = D.CATEGORIES.map((cat) => ({ label: cat.label, value: D.actualFor(cat.id), color: cat.color }));
  C.donutChart(document.getElementById('donut'), donutItems);
  document.getElementById('donut-legend').innerHTML = donutItems
    .map((item) => `<tr><td><span class="dot" style="background:${item.color}"></span>${item.label}</td><td class="num">${rp(item.value)}</td><td class="num">${pct(item.value, spent)}</td></tr>`)
    .join('');

  const months = D.TREND.map((row) => row.month);
  const trendCanvas = document.getElementById('trend');
  const savings = D.TREND.map((row) => row.income - row.spent);
  let mode = 'bars';
  const drawTrend = () => {
    if (mode === 'bars') {
      C.groupedBarChart(trendCanvas, months,
        { label: 'Income', values: D.TREND.map((row) => row.income), color: '#177a5b' },
        { label: 'Spending', values: D.TREND.map((row) => row.spent), color: '#c2572f' },
        (value) => 'Rp ' + Math.round(value / 1000000) + ' jt');
    } else {
      C.lineChart(trendCanvas, months, savings, (value) => 'Rp ' + (value / 1000000).toFixed(1).replace('.', ',') + ' jt', '#b98a1f');
    }
    document.getElementById('trend-note').textContent = mode === 'bars'
      ? 'Income (green) against spending (terracotta), June to November 2026.'
      : 'What was left over each month, June to November 2026 — the savings line.';
  };
  document.querySelectorAll('[data-trend]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-trend]').forEach((other) => other.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      mode = button.dataset.trend;
      drawTrend();
    });
  });
  drawTrend();
}

// --- About page ------------------------------------------------------

function renderAbout() {
  const income = D.sumIncome();
  const spent = D.sumSpent();
  const checks = [
    ['Income', '12,000,000 + 6,500,000 + 1,500,000', income],
    ['Spending (41 transactions)', 'Sum of every row in the ledger', spent],
    ['Saving', '20,000,000 \u2212 16,790,000', income - spent],
    ['Budget total', 'Sum of the 10 category budgets', D.budgetTotal()],
    ['Under budget', '17,000,000 \u2212 16,790,000', D.budgetTotal() - spent],
    ['Recurring bills (9)', 'Sum of the nine November bills', D.billsTotal()],
    ['Six-month saving', 'Jun\u2013Nov leftovers added up', D.TREND.reduce((sum, row) => sum + row.income - row.spent, 0)],
  ];
  document.getElementById('check-table').innerHTML = checks
    .map(([name, how, value]) => `<tr><td>${name}</td><td>${how}</td><td class="num"><strong>${rp(value)}</strong></td></tr>`)
    .join('');
}

// --- Dispatch --------------------------------------------------------

markNav();
const page = document.body.dataset.page;
if (page === 'dashboard') renderDashboard();
else if (page === 'budget') renderBudget();
else if (page === 'expenses') renderExpenses();
else if (page === 'income') renderIncome();
else if (page === 'goals') renderGoals();
else if (page === 'bills') renderBills();
else if (page === 'insights') renderInsights();
else if (page === 'about') renderAbout();
