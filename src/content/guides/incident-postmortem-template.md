---
title: 'Incident postmortem template you can copy'
description: 'A short, blameless postmortem template with the sections that matter, four rules that keep the document useful, and the part most teams skip.'
slug: incident-postmortem-template
regimes: []
topic: on-call
datePublished: 2026-12-11
dateModified: 2026-12-11
lastVerified: 2026-12-11
sources:
  - title: 'Site Reliability Engineering: Postmortem Culture: Learning from Failure'
    url: https://sre.google/sre-book/postmortem-culture/
    publisher: Other
  - title: 'Site Reliability Engineering: Example Postmortem'
    url: https://sre.google/sre-book/example-postmortem/
    publisher: Other
related: [escalation-policy, cron-job-not-running, on-call-rotation-small-team]
summary:
  - 'A postmortem records what an incident did to users, what you did about it, why it happened and what will change.'
  - 'Write it within a few days and keep it to two pages.'
  - 'Describe systems and decisions, not people, and give every action one owner and a date.'
---

A postmortem is a written record of an incident: what it did to users, what you did about it, why it happened, and what will change. Write one after any outage users noticed, any data loss, any incident that took too long to fix, and any incident your monitoring missed.

Write it within a few days, while people still remember. Keep it to two pages.

## The template

```
# <Short name of the incident>, <date>

Authors:
Status: draft | reviewed | actions done

## Summary
Two or three sentences. What broke, for how long, for whom.

## Impact
Who was affected and how. Numbers where you have them:
failed requests, customers, minutes, money.

## Timeline (one time zone, stated)
02:14  First alert
02:16  On-call person acknowledged
02:40  Cause found
03:05  Fix deployed
03:20  Confirmed healthy

## Detection
How did we find out? An alert, a customer, by chance?
How long after it started?

## Cause
What made it possible, and what set it off.
Describe systems and decisions, not people.

## Resolution
What stopped the damage, and what fixed it for good.

## What went well

## What went wrong

## Where we got lucky

## Actions
| Action | Owner | Due | Done |
```

## Four rules that keep it useful

1. **Blameless.** Assume everyone acted sensibly on what they knew. "The deploy script allowed a release without a migration check" leads to a fix. "Alex forgot the migration" leads to people hiding mistakes.
2. **Times from records, not memory.** Take the timeline from alert history, chat and deploy logs.
3. **Every action has one owner and a date.** An action without an owner is a wish.
4. **Detection gets its own section.** If a customer told you before your monitoring did, that is the first thing to fix.

## The part people skip: where we got lucky

It is the cheapest source of the next incident's cause. If the only person who knew the system happened to be awake, write that down and make it an action: a second person learns the system, and the [on-call rotation](/guides/on-call-rotation-small-team/) covers the nights.

## Where the timeline comes from

The slowest part of a postmortem is rebuilding who knew what and when. An on-call tool that records it saves that work: Within24 keeps the time the alert came, who was told on which channel, who acknowledged and when the incident closed. More about [on-call in Within24](/on-call/) and the [escalation policy](/guides/escalation-policy/) behind those times.
