---
layout: ../../layouts/Article.astro
order: 2
title: A warehousing client that never loses a record
dek: Internship project at Mainfreight India. Feeds come in, EDI-aligned requests go out, and every row ends accepted, rejected or deferred, even during an outage.
meta: Jul 2026 — Oct 2026 · Java Developer Intern, Mainfreight India · Spring Boot 3 · Resilience4j
stack: Java 21, Spring Boot 3, RestClient, Resilience4j, Jakarta Validation, Commons CSV, Jackson, JUnit 5, Mockito, WireMock, Docker Compose, Maven
repo: https://github.com/Soham12-more/Mainfreight-Warehousing-System
---

During my internship I built a reference client for Mainfreight's public
Warehousing API. It takes CSV or JSON feeds and turns them into EDI-aligned
requests, in five steps: ingest, validate, map, submit, report.

The interesting part is what happens when a call fails. Not every failure
deserves the same answer.

<div class="evidence">
<span class="label">Failure handling</span>
malformed / 4xx → reject now<br>
5xx → retry, exponential backoff<br>
sustained outage → circuit breaker<br>
orderReference = idempotency key
</div>

A malformed row or a 4xx response will fail again no matter how many times it is
sent, so it is rejected straight away. A 5xx may clear, so it is retried with
exponential backoff. If the API stays down, a Resilience4j circuit breaker stops
the client from hammering it, and the remaining rows are deferred instead of
dropped. Rows that cannot be processed go to a dead-letter file. The order
reference is the idempotency key, so a retried request cannot create a duplicate
order.

## The rule I tested against

Every input row must end in exactly one of three states: accepted, rejected or
deferred. Nothing is allowed to disappear.

<div class="evidence pass">
<span class="label">Simulated outage, 5,000 rows</span>
3,993 accepted<br>
1,000 rejected<br>
7 deferred<br>
0 lost
</div>

I checked this with a simulated outage on 5,000 rows. The breaker opened and
closed as the fake API went down and came back, and every row was accounted for.
At larger scale, the client processed 50,000 rows in 586.8 seconds.

The suite has 139 tests, using JUnit 5, Mockito, and WireMock to stand in for the
real API.
