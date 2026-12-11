---
title: 'Cron job not running: 8 causes and how to check'
description: 'A checklist for a cron job that does not run, or runs and fails silently, with the command to check each cause and a way to hear about the next failure.'
slug: cron-job-not-running
regimes: []
topic: on-call
datePublished: 2026-12-11
dateModified: 2026-12-11
lastVerified: 2026-12-11
sources:
  - title: 'crontab(5): tables for driving cron'
    url: https://manpages.debian.org/bookworm/cron/crontab.5.en.html
    publisher: Other
related: [grafana-telegram-alerts, incident-postmortem-template, escalation-policy]
summary:
  - 'A cron job fails in one of two ways: cron never starts it, or cron starts it and it dies without telling anyone.'
  - 'Most silent failures come from the environment: cron runs commands with /bin/sh and without your shell profile.'
  - 'A heartbeat check tells a person when a job did not report in, the same hour instead of the next week.'
---

A cron job fails in one of two ways: cron never starts it, or cron starts it and it dies without telling anyone. Work through the list in order. Each step takes a minute.

## Cron never starts the job

1. **Cron itself is not running.** Check with `systemctl status cron` (on Red Hat family systems the service is `crond`).
2. **The job is in another user's crontab.** `crontab -l` shows only your own. Check with `sudo crontab -l -u <user>`, and look in `/etc/crontab` and `/etc/cron.d/`.
3. **The line in a system crontab has no user field.** Lines in `/etc/crontab` and `/etc/cron.d/` need a user name between the five time fields and the command. Lines in a personal crontab must not have one.
4. **The schedule means something else.** If both day of month and day of week are set, the job runs when either one matches, not both. `30 4 1,15 * 5` runs on the 1st, the 15th and every Friday. Also check the server's time zone with `date`.

To see whether cron tried at all, read its log: `grep CRON /var/log/syslog` or `journalctl -u cron`.

## Cron starts the job and it fails

5. **The environment is not your shell's.** Cron runs the command with `/bin/sh` and a short environment. Your `.bashrc`, your `PATH` additions and your exported variables are not there. Use full paths to programs, or set `PATH` at the top of the crontab.
6. **A percent sign in the command.** Cron turns an unescaped `%` into a newline and sends everything after it to the command as input. `date +%F` in a crontab must be written `date +\%F`.
7. **Relative paths.** The job starts in the user's home directory, not where the script lives. Begin the script with `cd` to the right place.
8. **Permissions.** The script is not executable, or the user cron runs it as cannot read a file it needs.

To see the error, send the output somewhere you can read it:

```
*/5 * * * * /opt/app/backup.sh >> /var/log/backup.log 2>&1
```

Cron also mails the output to the crontab's owner, or to the address in `MAILTO`, when the machine can send mail. On many cloud servers it cannot.

## Hear about the next failure the same hour

A log file tells you why a job failed only after you think to look. The usual way to find out is a customer asking where last night's report is.

A heartbeat check turns this around. The job calls an address every time it finishes. If the call does not come on time, a person is told.

```
0 3 * * * /opt/app/backup.sh && curl -fsS <your heartbeat URL>
```

In Within24, open **Heartbeats**, press **New heartbeat**, and say how often the job runs and how long to wait before raising the alarm. You get the URL to call. If the backup does not report in, the person on call gets a Telegram message with an Acknowledge button, and a phone call if they do not answer. Who that person is, and who is next, comes from your [escalation policy](/guides/escalation-policy/).

The [Free plan](/pricing/) includes 5 heartbeat checks. More about [on-call in Within24](/on-call/).
