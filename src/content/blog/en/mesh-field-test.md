---
title: "Five things the mesh network failed to do in the field"
description: "Notes from a day testing the P2P app with forty real phones, most of them low-end."
pubDate: 2026-07-02
lang: en
translationKey: "mesh-field-test"
tags: ["p2p", "mesh", "fieldwork"]
---

In the lab the mesh formed in eleven seconds. On the street, with forty phones and people moving around, it took close to two minutes. Here are the five things we learned, ordered by how hard they were to accept.

## 1. Low-end hardware sets the ceiling

We designed around Bluetooth LE 5.0 and half the handsets had 4.2. Effective range dropped to a third of what we planned for. We changed the rule: the development baseline is now the oldest phone we can find in active use, not the average one.

## 2. Pockets are obstacles

A phone in a back pocket, with a body between it and the rest of the mesh, drops almost every packet. That is physics and software will not fix it, but it does change the design: messages now retry over minutes instead of seconds, and the sender sees the real delivery state.

## 3. Nobody looks at the screen

We assumed people would check the app. They do not: it stays in a pocket and they wait for it to buzz. All the visual feedback we had carefully designed was useless. We rebuilt it as distinguishable vibration patterns.

## 4. Battery is the real limit

Four hours of continuous scanning left handsets under 20 percent. In an emergency that is fatal. Scanning now slows down while the mesh is stable and speeds up when it detects a break.

## 5. Map syncing is alarming

When two groups meet again and their maps merge, dozens of markers appear at once. Several people thought the app had been compromised. We added a two-second animation showing the merge as it happens, and the complaints stopped.

---

The next test will use eighty handsets with part of the group in constant motion. If you work at an organization that could host it, get in touch.
