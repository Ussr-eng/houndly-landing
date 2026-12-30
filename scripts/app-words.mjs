// Copies the web app's own words into the site's product screens, so a screen on the site reads
// exactly like the same page of the app (src/components/home/ProductScreen.astro).
//
//   node scripts/app-words.mjs ../houndly-app && pnpm prettier --write src/i18n/app
//
// Reads the app's dictionaries (houndly-app/src/i18n/<lang>.ts, Node 24 strips the types) and
// writes src/i18n/app/<locale>.json with every text the screens show, already filled with the
// example workspace below. Run it again when the app's wording changes; it writes only here.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const appDir = resolve(process.argv[2] ?? '../houndly-app');
const outDir = resolve(import.meta.dirname, '../src/i18n/app');
const LOCALES = { en: 'en-GB', de: 'de-DE', fr: 'fr-FR', pl: 'pl-PL', ru: 'ru-RU' };
const ZONE = 'Europe/Berlin';
const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

// The example workspace: "now" is Tuesday 8 December 2026, 03:18 in Berlin.
const at = (iso) => Date.parse(iso);
const NOW = at('2026-12-08T02:18:00Z');

function words(t, loc) {
  const time = (ms) =>
    new Intl.DateTimeFormat(loc, { hour: '2-digit', minute: '2-digit', timeZone: ZONE }).format(ms);
  const dayKey = (ms) =>
    new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: ZONE,
    }).format(ms);
  // The app's `when`: "03:12" today, "Yesterday 21:25", "Mon 14 Dec, 09:00" otherwise.
  const when = (ms) => {
    if (dayKey(ms) === dayKey(NOW)) return time(ms);
    if (dayKey(ms) === dayKey(NOW - DAY)) return t.time.yesterday(time(ms));
    return new Intl.DateTimeFormat(loc, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: ZONE,
    }).format(ms);
  };
  const utc = (ms) =>
    t.reports.utc(
      new Intl.DateTimeFormat(loc, {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'UTC',
      }).format(ms),
    );
  // The app's `relative`: "6 min ago", "in 9 min".
  const relative = (ms) => {
    const diff = ms - NOW;
    const abs = Math.abs(diff);
    let text;
    if (abs < HOUR) text = t.time.min(Math.round(abs / MIN));
    else if (abs < DAY) text = t.time.hours(Math.round(abs / HOUR));
    else text = t.time.days(Math.round(abs / DAY));
    return diff <= 0 ? t.time.ago(text) : t.time.in(text);
  };
  const month = (ms) => new Intl.DateTimeFormat(loc, { month: 'short', timeZone: ZONE }).format(ms);
  const dayNum = (ms) =>
    new Intl.DateTimeFormat(loc, { day: 'numeric', timeZone: ZONE }).format(ms);
  // The app's `weekLabel`: "7–13 Dec", "28 Dec–3 Jan".
  const week = (mondayIso) => {
    const mon = at(mondayIso);
    const sun = mon + 6 * DAY;
    return month(mon) === month(sun)
      ? `${dayNum(mon)}–${dayNum(sun)} ${month(sun)}`
      : `${dayNum(mon)} ${month(mon)}–${dayNum(sun)} ${month(sun)}`;
  };
  const weekday = new Intl.DateTimeFormat(loc, { weekday: 'long', timeZone: ZONE }).format(
    at('2026-12-07T12:00:00Z'),
  );
  const dur = (seconds) => {
    if (seconds < 3600) return t.time.min(Math.round(seconds / 60));
    if (seconds < 86400) return t.time.hours(Math.round(seconds / 3600));
    return t.time.days(Math.round(seconds / 86400));
  };
  const inline = (list) => list.map((c) => t.policies.channelsInline[c]).join(', ');
  const channel = (list) => list.map((c) => t.incident.channel[c]).join(', ');
  const span = (ms) => {
    const m = Math.round(ms / MIN);
    return t.reports.span(Math.floor(m / 1440), Math.floor((m % 1440) / 60), m % 60);
  };

  const opened = at('2026-12-08T02:12:00Z');
  const backend = 'Backend on call';
  const mia = 'Mia Novak';
  const target1 = t.policies.targetSchedule(backend);
  const target3 = t.policies.targetTeam('Backend');
  const aware = at('2026-12-07T20:25:00Z');
  const checkAt = at('2026-12-12T02:00:00Z');

  return {
    nav: {
      response: t.nav.groupResponse,
      compliance: t.nav.groupCompliance,
      team: t.nav.groupTeam,
      incidents: t.nav.incidents,
      onCall: t.nav.onCall,
      policies: t.nav.policies,
      services: t.nav.services,
      runbooks: t.nav.runbooks,
      heartbeats: t.nav.heartbeats,
      urlChecks: t.nav.urlChecks,
      statusPage: t.nav.statusPage,
      stats: t.nav.stats,
      reports: t.nav.reports,
      products: t.nav.products,
      people: t.nav.people,
      opsgenie: t.nav.opsgenie,
      integrations: t.nav.integrations,
      settings: t.nav.settings,
      trial: t.nav.trialUntil(
        new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', timeZone: ZONE }).format(
          at('2027-01-05T12:00:00Z'),
        ),
      ),
      calls: t.settings.callsUsed(3, 10),
      onCallNow: t.nav.onCallNow,
      onCallValue: t.nav.onCallUntil(mia, when(at('2026-12-14T08:00:00Z'))),
    },
    inbox: {
      title: t.titles.incidents,
      search: t.inbox.searchHint,
      views: t.inbox.views,
      view: [
        [t.inbox.view.mine, '0'],
        [t.inbox.view.unacked, '3'],
        [t.og.viewSnoozed, '0'],
        [t.inbox.view.open, '4'],
        [t.inbox.view.closed, ''],
      ],
      rows: [
        {
          prio: 'P1',
          title: 'Checkout API: 5xx above 5%',
          meta: ['Checkout API', t.home.from('grafana'), t.inbox.repeats(14)].join(' · '),
          state: t.inbox.nobody,
          ago: relative(opened),
        },
        {
          prio: 'P2',
          title: 'Payment webhook latency over 2 s',
          meta: ['Billing', t.home.from('datadog')].join(' · '),
          state: t.inbox.nobody,
          ago: relative(at('2026-12-08T01:56:00Z')),
        },
        {
          prio: 'P3',
          title: 'Disk 91% on db-2',
          meta: ['Database', t.home.from('alertmanager'), t.inbox.repeats(3)].join(' · '),
          state: t.inbox.nobody,
          ago: relative(at('2026-12-08T01:44:00Z')),
        },
      ],
      openPage: t.inbox.openPage,
    },
    incident: {
      back: t.incident.back,
      prio: t.og.prio.P1,
      open: t.home.open,
      acked: t.home.acknowledged,
      meta: ['Checkout API', t.home.from('grafana'), t.home.alerts(14)].join(' · '),
      title: 'Checkout API: 5xx above 5%',
      opened: t.incident.opened(time(opened), ZONE, relative(opened)),
      acknowledge: t.incident.acknowledge,
      passOn: t.og.passOn,
      close: t.incident.close,
      priority: t.og.priority,
      snoozeFor: t.og.snoozeFor,
      snoozeHour: t.og.snoozeMinutes(60),
      snooze: t.og.snooze,
      ackHint: t.incident.ackHint,
      lane: {
        title: t.incident.lane.title,
        open: t.incident.lane.open(2, 3, relative(at('2026-12-08T02:27:00Z'))),
        acked: t.incident.lane.acked(mia, t.incident.lane.took(0, 7)),
        escalation: t.incident.lane.escalation,
        now: t.incident.lane.now,
        steps: [
          t.incident.lane.step(1, target1, time(opened)),
          t.incident.lane.step(2, target1, time(opened + 5 * MIN)),
          t.incident.lane.step(3, target3, time(opened + 15 * MIN)),
        ],
      },
      legal: t.reports.legalTitle,
      legalLead: t.reports.legalLead,
      legalStart: t.reports.start,
      timeline: t.incident.timeline,
      events: [
        [time(opened), t.incident.ev.createdFrom('grafana')],
        [
          time(opened),
          t.incident.ev.escalated('1', '', backend, mia, inline(['telegram', 'email'])),
        ],
        [time(opened + 3 * MIN), t.incident.ev.repeated('14')],
        [time(opened + 5 * MIN), t.incident.ev.escalated('2', '', backend, mia, inline(['voice']))],
        [time(opened + 7 * MIN), t.incident.ev.acknowledged(mia, ` ${t.incident.via.voice}`)],
      ],
      notifications: t.incident.notifications,
      cols: [t.incident.colTime, t.incident.colWho, t.incident.colChannel, t.incident.colResult],
      sent: [
        [time(opened), mia, t.incident.channel.telegram, t.incident.status.sent],
        [time(opened), mia, t.incident.channel.email, t.incident.status.sent],
        [time(opened + 5 * MIN), mia, t.incident.channel.voice, t.incident.status.sent],
      ],
    },
    onCall: {
      title: t.titles.onCall,
      newSchedule: t.onCall.newSchedule,
      now: [
        {
          schedule: backend,
          initials: 'MN',
          name: mia,
          until: t.onCall.until(when(at('2026-12-14T08:00:00Z'))),
        },
        {
          schedule: 'Platform nights',
          initials: 'NJ',
          name: 'Noah Jansen',
          until: t.onCall.until(when(at('2026-12-09T08:00:00Z'))),
        },
      ],
      ready: `${t.onCall.telegramOk} · ${t.onCall.phoneOk}`,
      backend: {
        name: backend,
        rule: `${t.schedule.weeklyAt(weekday, '09:00', ZONE)} · ${['Mia Novak', 'Lukas Weber', 'Sofia Rossi'].join(' → ')}`,
      },
      platform: {
        name: 'Platform nights',
        rule: `${t.schedule.shiftsFrom(2, 'daily', '09:00', ZONE)} · Noah Jansen → Emma Laurent`,
      },
      edit: t.plan.edit,
      noGaps: t.og.noGaps(4),
      days: t.onCall.days,
      weeks: [
        week('2026-12-07T12:00:00Z'),
        week('2026-12-14T12:00:00Z'),
        week('2026-12-21T12:00:00Z'),
        week('2026-12-28T12:00:00Z'),
      ],
      overrideMark: t.onCall.overrideMark,
    },
    plan: {
      help: t.plan.help,
      range: t.plan.toolRange,
      swap: t.plan.toolSwap,
      queue: t.plan.queue,
      queueHelp: t.plan.queueHelp,
      pending: t.plan.pending,
      change:
        t.plan.range(
          'Lukas Weber',
          when(at('2026-12-12T08:00:00Z')),
          when(at('2026-12-13T08:00:00Z')),
        ) + t.plan.mark,
      save: t.plan.save(1),
      undo: t.plan.undo,
      leave: t.plan.leave,
    },
    policies: {
      title: t.policies.title,
      lead: t.policies.lead,
      newPolicy: t.policies.newPolicy,
      name: 'Backend main',
      usedBy: t.policies.usedBy('Checkout API, Billing'),
      hide: t.og.hide,
      check: t.og.check,
      checkTitle: t.og.checkTitle('Backend main'),
      checkLead: t.og.checkLead,
      checkAt: t.og.checkAt,
      checkValue: new Intl.DateTimeFormat(loc, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: ZONE,
      }).format(checkAt),
      preview: [
        {
          after: t.og.after(0),
          at: time(checkAt),
          step: `${t.og.checkStep(1, 1)} · ${backend}`,
          people: [[`${mia}: ${channel(['telegram', 'email'])}`, '']],
        },
        {
          after: t.og.after(5),
          at: time(checkAt + 5 * MIN),
          step: `${t.og.checkStep(1, 2)} · ${backend}`,
          people: [[`${mia}: ${channel(['voice'])}`, '']],
        },
        {
          after: t.og.after(15),
          at: time(checkAt + 15 * MIN),
          step: `${t.og.checkStep(1, 3)} · Backend`,
          people: [
            [`${mia}: ${channel(['telegram', 'voice'])}`, ''],
            [`Lukas Weber: ${channel(['telegram', 'voice'])}`, ''],
            [`Sofia Rossi: ${channel(['telegram'])}`, `(${t.og.cannotGet(channel(['voice']))})`],
          ],
        },
      ],
      steps: [
        [
          t.policies.step(1),
          t.policies.stepLine(target1, inline(['telegram', 'email'])),
          t.policies.wait(5),
        ],
        [t.policies.step(2), t.policies.stepLine(target1, inline(['voice'])), t.policies.wait(10)],
        [
          t.policies.step(3),
          t.policies.stepLine(target3, inline(['telegram', 'voice'])),
          t.policies.wait(15),
        ],
      ],
      repeat: `${t.policies.repeatOn(1)} ${t.policies.lastCall}`,
    },
    heartbeats: {
      title: t.heartbeats.title,
      lead: t.heartbeats.lead,
      add: t.heartbeats.add,
      yours: t.heartbeats.yours,
      edit: t.common.edit,
      urlStarts: t.heartbeats.urlStarts,
      rows: [
        {
          name: 'Nightly backup',
          state: t.heartbeats.down,
          tone: 'open',
          every: `${t.heartbeats.every(dur(86400), dur(1800))} · ${t.heartbeats.wakes('Database')} · P2`,
          last: t.heartbeats.lastCall(relative(at('2026-12-07T00:31:00Z'))),
          url: 'hb_7Kq',
        },
        {
          name: 'Invoice export',
          state: t.heartbeats.up,
          tone: 'plain',
          every: `${t.heartbeats.every(dur(3600), dur(600))} · ${t.heartbeats.wakes('Billing')} · P3`,
          last: `${t.heartbeats.lastCall(relative(at('2026-12-08T02:06:00Z')))} · ${t.heartbeats.alertsIf(relative(at('2026-12-08T03:16:00Z')))}`,
          url: 'hb_2Pd',
        },
        {
          name: 'Search reindex',
          state: t.heartbeats.paused,
          tone: 'plain',
          every: `${t.heartbeats.every(dur(21600), dur(3600))} · ${t.heartbeats.wakes('Checkout API')} · P4`,
          last: t.heartbeats.lastCall(relative(at('2026-12-05T02:18:00Z'))),
          url: 'hb_9Xm',
        },
      ],
    },
    stats: {
      title: t.stats.title,
      lead: t.stats.lead,
      periods: [t.stats.periods[7], t.stats.periods[30], t.stats.periods[90], t.stats.periods[365]],
      service: t.stats.service,
      allServices: t.stats.allServices,
      tiles: [
        [t.stats.incidents, '43', ''],
        [t.stats.mtta, t.time.min(4), t.stats.median(t.time.min(3))],
        [t.stats.mttr, t.time.min(46), t.stats.median(t.time.min(32))],
        [t.stats.acknowledged, '95%', t.stats.ofIncidents(41, 43)],
        [t.stats.outOfHours, '40%', t.stats.ofIncidents(17, 43)],
      ],
      perDay: t.stats.perDay,
      axis: [
        '2026-11-09',
        '2026-11-13',
        '2026-11-17',
        '2026-11-21',
        '2026-11-25',
        '2026-11-29',
        '2026-12-03',
        '2026-12-07',
      ].map((d) => `${dayNum(at(`${d}T12:00:00Z`))} ${month(at(`${d}T12:00:00Z`))}`),
      asTable: t.stats.asTable,
      byPerson: t.stats.byPerson,
      cols: [t.stats.person, t.stats.acknowledged, t.stats.mtta, t.stats.medianCol],
      people: [
        ['Mia Novak', '16', t.time.min(4), t.time.min(3)],
        ['Lukas Weber', '13', t.time.min(4), t.time.min(3)],
        ['Sofia Rossi', '11', t.time.min(5), t.time.min(4)],
      ],
    },
    opsgenie: {
      title: t.opsgenie.title,
      lead: t.opsgenie.leadNow,
      last: t.opsgenie.lastTitle(
        new Intl.DateTimeFormat(loc, {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          timeZone: ZONE,
        }).format(at('2026-12-05T10:25:00Z')),
      ),
      counts: [
        ['14', t.opsgenie.kinds.people],
        ['3', t.opsgenie.kinds.teams],
        ['5', t.opsgenie.kinds.schedules],
        ['4', t.opsgenie.kinds.policies],
        ['6', t.opsgenie.kinds.services],
      ],
      lastLead: t.opsgenie.lastLead,
      notes: t.opsgenie.notesDone(3),
      undo: t.opsgenie.undo,
      undoHint: t.opsgenie.undoHint,
      keyTitle: t.opsgenie.keyTitle,
      keySteps: [t.opsgenie.keyStep1, t.opsgenie.keyStep2, t.opsgenie.keyStep3],
      keyLabel: t.opsgenie.keyLabel,
      keyHint: t.opsgenie.keyHint,
      region: t.opsgenie.region,
      eu: t.opsgenie.regionEu,
      us: t.opsgenie.regionUs,
      start: t.opsgenie.start,
    },
    report: {
      back: t.reports.back,
      title: 'Checkout API: card data in debug logs',
      meta: `${t.reports.awareAt(when(aware), ZONE)} · ${utc(aware)} · Acme Pay`,
      openIncident: t.reports.openIncident,
      humanSubmits: t.reports.humanSubmits,
      clocks: t.reports.clocks,
      laws: [
        {
          name: t.reports.law.CRA,
          what: t.reports.event.severe_incident,
          stages: [
            {
              name: t.reports.stage.early_warning,
              state: t.reports.state.running,
              due: when(aware + DAY),
              utc: utc(aware + DAY),
              left: t.reports.left(span(aware + DAY - NOW)),
            },
            {
              name: t.reports.stage.notification,
              state: t.reports.state.running,
              due: when(aware + 3 * DAY),
              utc: utc(aware + 3 * DAY),
              left: t.reports.left(span(aware + 3 * DAY - NOW)),
            },
            {
              name: t.reports.stage.final_report,
              state: t.reports.state.waiting,
              due: '',
              utc: '',
              left: t.reports.waiting.fix_available_at,
            },
          ],
        },
        {
          name: t.reports.law.GDPR,
          what: t.reports.event.personal_data_breach,
          stages: [
            {
              name: t.reports.stage.notification,
              state: t.reports.state.running,
              due: when(aware + 3 * DAY),
              utc: utc(aware + 3 * DAY),
              left: t.reports.left(span(aware + 3 * DAY - NOW)),
            },
          ],
        },
      ],
      write: t.reports.openDraft,
      markSent: t.reports.markSent,
    },
    board: {
      back: t.incident.back,
      prio: t.og.prio.P1,
      closed: t.home.closed,
      title: 'Checkout API: 5xx above 5%',
      overview: t.board.tabs.overview,
      tab: t.board.tabs.board,
      live: t.board.live.live,
      alsoHere: t.board.alsoHere(1),
      addLog: t.board.log.add,
      addNote: t.board.addNote,
      layOut: t.board.layOut,
      alert: {
        title: t.board.card.alertFrom('grafana'),
        at: time(opened),
        repeats: t.home.alerts(14),
      },
      summary: {
        title: t.board.card.summary,
        text: 'Checkout API returned 5xx for more than 5% of requests for two minutes. It began right after release 4.12 went out.',
      },
      wake: {
        title: t.board.card.wake,
        people: [
          {
            initials: 'MN',
            name: mia,
            at: time(opened),
            sent: [
              [`${t.rules.channel.telegram}: ${t.incident.status.sent}`, ''],
              [`${t.rules.channel.voice}: ${t.incident.status.sent}`, ''],
            ],
          },
        ],
      },
      taken: {
        title: t.board.card.taken,
        by: t.board.card.takenBy(mia),
        after: t.board.card.after(t.time.min(7)),
      },
      done: {
        title: t.board.card.closed,
        at: time(opened + 34 * MIN),
        after: t.board.card.closedAfter(t.time.min(34)),
      },
      issue: {
        title: 'Jira · OPS-482',
        state: 'In Progress',
        assignee: t.board.card.assignee(mia),
        open: t.board.card.openIn('Jira'),
      },
      status: {
        title: t.board.card.status,
        notice: 'Errors at checkout',
        shown: t.board.card.statusResolved,
        open: t.board.card.statusOpen,
      },
      review: {
        title: t.board.card.review,
        draft: t.board.card.draft,
        text: [
          'What happened',
          'At 03:12 Grafana reported 5xx errors on the Checkout API. Mia took the incident after 7 minutes.',
          'Cause',
          'Release 4.12 opened more database connections than the pool allows.',
          'What we did',
          'Rolled back release 4.12 at 03:41. Errors stopped by 03:46.',
        ],
        edit: t.board.card.reviewOpen,
      },
      log: {
        title: t.board.log.title,
        by: mia,
        lines: [
          '03:11:48 INFO  api-7f9c GET /v1/orders 200',
          '03:11:55 WARN  api-7f9c pool: 48 of 50 in use',
          '03:12:01 ERROR api-7f9c db: FATAL: remaining',
          '03:12:01 ERROR api-7f9c POST /v1/checkout 500',
        ],
        finding: 'The database stopped taking new connections, then checkout began to answer 5xx.',
        startsAt: t.board.log.startsAt,
        first: '03:12:01 ERROR api-7f9c db: FATAL: remaining connection slots are reserved',
        cause: t.board.log.cause,
        causeText: 'The database connection pool ran out.',
        again: t.board.log.again,
      },
      tasks: {
        one: t.board.tasks.one,
        accepted: t.board.tasks.accepted,
        proposed: t.board.tasks.proposed,
        accept: t.board.tasks.accept,
        dismiss: t.board.ai.dismiss,
        list: [
          {
            title: 'Cap database connections per instance before the next release',
            why: 'The log shows the pool ran out before the first 5xx.',
            issue: t.board.tasks.issue('OPS-501', 'Jira'),
          },
          {
            title: 'Alert when 80% of the connection pool is in use',
            why: 'A warning came 13 seconds before the errors and woke nobody.',
            issue: '',
          },
        ],
      },
      arrows: {
        woke: t.board.arrow.woke,
        summary: t.board.arrow.summary,
        issue: t.board.arrow.issue,
        took: t.board.arrow.took,
        closed: t.board.arrow.closed,
        review: t.board.arrow.review,
        customers: t.board.arrow.customers,
        tasks: t.board.arrow.tasks,
      },
      ask: t.board.ai.askPlaceholder,
      askButton: t.board.ai.askButton,
    },
  };
}

for (const [lang, loc] of Object.entries(LOCALES)) {
  const mod = await import(pathToFileURL(resolve(appDir, `src/i18n/${lang}.ts`)).href);
  const dict = mod[lang];
  writeFileSync(resolve(outDir, `${lang}.json`), `${JSON.stringify(words(dict, loc), null, 2)}\n`);
  console.log(`src/i18n/app/${lang}.json`);
}
