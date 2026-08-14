---
title: "Hashing minors' identities without losing traceability"
description: "How the school system recognises a student across years without ever storing their ID number in the clear."
pubDate: 2026-05-19
lang: en
translationKey: "hashing-identities"
tags: ["privacy", "school", "cryptography"]
---

A school management system has to answer two questions that look incompatible. First: is this student the same one who enrolled last year? Second: if someone copies the database, can they tell which child we are talking about?

The usual answer is to store the ID number and rely on access control. We find that insufficient: access control fails, and by the time it does the damage is already irreversible.

## What we do

We store a derived identifier rather than the document itself. The process has three parts.

1. **Per-institution salt.** Every school gets a random 32-byte salt generated at setup that never leaves the server. Two schools registering the same student produce different identifiers, so cross-referencing two leaked databases reveals nothing.
2. **Slow derivation.** We use Argon2id rather than SHA-256. A Peruvian ID number is eight digits: the full space is a hundred million combinations, which a GPU running SHA-256 walks through in seconds. With Argon2id tuned to 64 MB of memory, that attack stops being practical.
3. **Deliberate truncation.** We keep 128 bits. Enough to avoid collisions across a roll of thousands of students, and less material than an attacker would want for brute force.

## What it costs

Worth saying plainly, because nobody does: this has a price.

You cannot find a student by typing part of their name into a search box. The office needs the full document number to pull up the record. That caused real pushback at first, and it is friction worth acknowledging before proposing the approach.

We addressed it with an encrypted search index that lives on the device of whoever holds permission, rebuilt at login. It works, but it is more code, more things that can break, and more to explain during training.

> Every privacy guarantee is paid for in convenience. Pretending otherwise is how systems end up promising security and not delivering it.

## Why we publish it

The derivation code is in our repository with the parameters we run in production. If there is a flaw in it, everyone is better off if you find it now.
