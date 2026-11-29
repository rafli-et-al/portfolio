---
title: "Hotel Tentrem: IoT EV Charging & Telemetry System"
systemCode: "EV Power Automation"
tagline: "IoT power management, self-service charging tokens, 3-phase contactor control, and live WebSocket telemetry."
organization: "Hotel Tentrem Yogyakarta"
role: "Lead IoT & Full-Stack Systems Engineer"
period: "2024"
order: 4
featured: true
stack:
  - "ESP32"
  - "C / C++"
  - "MQTT (Mosquitto)"
  - "Laravel 10/11"
  - "Laravel Reverb (WebSockets)"
  - "Supervisor Daemons"
  - "Linux (Ubuntu LAMP)"
  - "Tailwind CSS"
keyMetrics:
  - metric: "<100ms"
    label: "WebSocket Telemetry"
    context: "Event-driven Laravel Reverb broadcasting for live amperage gauges and session timers."
  - metric: "2 × 3-Phase"
    label: "Porsche EV Stations"
    context: "Automated dual 40A Schneider magnetic contactors via ESP32, MQTT, and SCT-013 sensors."
  - metric: "5-Min"
    label: "Fail-Safe Timeout"
    context: "Auto-starts at >0.5A, pauses below 0.3A, and de-energizes contactors on idle timeout."
summary: "Self-service IoT power management and token system automating two 3-phase Porsche EV charging stations at Hotel Tentrem Yogyakarta."
---

## Context

At **Hotel Tentrem Yogyakarta**, two 3-phase Porsche EV charging stations were originally operated by hand. Whenever a guest wanted to charge a vehicle, the front desk had to radio an on-duty electrical engineer to walk down to the parking area, flip the circuit breaker, time the session, and log usage manually.

There was no live visibility into whether a car was still drawing current or had finished charging, and no token-based access control tied to guest billing. I built a self-service IoT system linking the front-desk web app to the 3-phase charging hardware over MQTT and WebSockets.

## Hardware & Bench Testing

<div class="not-prose my-10 font-mono text-xs border-y border-paper-border dark:border-paper-dark-border py-8 overflow-x-auto flex justify-center"><div class="min-w-[680px] flex flex-col items-center"><div class="px-5 py-2 border-2 border-ink-900 dark:border-ink-100 font-bold uppercase tracking-widest text-ink-900 dark:text-ink-100">Front-Desk / Admin Dashboard (WebSockets)</div><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -mt-1.5 mb-1"></div><div class="w-[520px] border border-ink-900 dark:border-ink-100 bg-paper-subtle dark:bg-paper-dark-subtle p-5"><div class="font-bold uppercase tracking-widest text-center text-ink-900 dark:text-ink-100 mb-4 pb-2 border-b border-paper-border dark:border-paper-dark-border">Laravel Backend Engine</div><ul class="space-y-3 text-ink-700 dark:text-ink-300"><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> Token Management &amp; Billing Validation</li><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> Real-Time Reverb WebSocket Broadcaster</li><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> PauseExpirationJob Timeout State Machine</li></ul></div><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div><div class="w-80 border-t-2 border-ink-900 dark:border-ink-100 flex justify-between"><div class="h-4 w-px bg-ink-900 dark:bg-ink-100 -mt-[2px]"></div><div class="h-4 w-px bg-ink-900 dark:bg-ink-100 -mt-[2px]"></div></div><div class="w-80 flex justify-between -mt-1.5 mb-1"><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -ml-1"></div><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -mr-1"></div></div><div class="w-full flex justify-between gap-6"><div class="flex-1 border border-ink-900 dark:border-ink-100 bg-paper-subtle dark:bg-paper-dark-subtle p-5"><div class="font-bold uppercase tracking-widest text-center text-ink-900 dark:text-ink-100 mb-3 pb-2 border-b border-paper-border dark:border-paper-dark-border">Supervisor Daemons</div><ul class="space-y-2 text-ink-700 dark:text-ink-300"><li>&rarr; mqtt-listener</li><li>&rarr; laravel-reverb</li><li>&rarr; high-priority-queue</li></ul></div><div class="flex-1 border border-ink-900 dark:border-ink-100 bg-paper-subtle dark:bg-paper-dark-subtle p-5"><div class="font-bold uppercase tracking-widest text-center text-ink-900 dark:text-ink-100 mb-3 pb-2 border-b border-paper-border dark:border-paper-dark-border">Mosquitto MQTT Broker</div><ul class="space-y-2 text-ink-700 dark:text-ink-300"><li>&rarr; charging/port1</li><li>&rarr; charging/port2</li><li>&rarr; status / current</li></ul></div></div><div class="w-80 flex justify-between mt-1"><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div></div><div class="w-80 border-b-2 border-ink-900 dark:border-ink-100 flex justify-between"></div><div class="h-6 w-px bg-ink-900 dark:bg-ink-100"></div><div class="w-2 h-2 border-r-2 border-b-2 border-ink-900 dark:border-ink-100 transform rotate-45 -mt-1.5 mb-1"></div><div class="w-[520px] border border-ink-900 dark:border-ink-100 bg-paper-subtle dark:bg-paper-dark-subtle p-5"><div class="font-bold uppercase tracking-widest text-center text-ink-900 dark:text-ink-100 mb-4 pb-2 border-b border-paper-border dark:border-paper-dark-border">Custom ESP32 Microcontroller</div><ul class="space-y-3 text-ink-700 dark:text-ink-300"><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> SCT-013 Non-Invasive Current Sensors</li><li class="flex items-center gap-3"><span class="w-1.5 h-1.5 bg-ink-500 rounded-full"></span> 2-Channel Relays &rarr; Schneider LC1D40AM7</li></ul></div></div></div>

Switching 3-phase 40A EV loads means keeping microcontroller logic physically isolated from high-voltage lines. I wrote custom C/C++ firmware for an ESP32 paired with two non-invasive SCT-013 current transformers, a 2-channel 5V relay board, and **Schneider TeSys 3-Pole Magnetic Contactors (`LC1D40AM7`)**.

On the enclosure PCB, I used two separate `HLK-5M05` AC-DC modules: one dedicated to powering the ESP32 and the second powering the relay board and contactor trigger stage, keeping power rails isolated between the microcontroller and switching hardware. Before installing at the hotel, I assembled a full bench rig and load-tested switching and current sensing against a resistive load.

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose my-8">
  <figure class="border border-paper-border dark:border-paper-dark-border bg-paper-subtle dark:bg-paper-dark-subtle p-3">
    <img src="/images/ev-charging-iot/enclosure-pcb.jpg" alt="Custom controller enclosure housing ESP32, dual HLK-5M05 power supplies, and 2-channel relay module" class="w-full h-auto block" loading="lazy" />
    <figcaption class="font-mono text-xs text-ink-600 dark:text-ink-400 mt-2.5 leading-relaxed">
      <strong class="text-ink-900 dark:text-ink-100">Figure 1.</strong> Controller enclosure with the ESP32, dual <code>HLK-5M05</code> 5V power supplies, and 2-channel relay module.
    </figcaption>
  </figure>

  <figure class="border border-paper-border dark:border-paper-dark-border bg-paper-subtle dark:bg-paper-dark-subtle p-3">
    <img src="/images/ev-charging-iot/bench-test-rig.jpg" alt="Bench-test assembly with Schneider TeSys LC1D40A magnetic contactor, SCT-013 sensor, and resistive load" class="w-full h-auto block" loading="lazy" />
    <figcaption class="font-mono text-xs text-ink-600 dark:text-ink-400 mt-2.5 leading-relaxed">
      <strong class="text-ink-900 dark:text-ink-100">Figure 2.</strong> Bench-test setup pairing the enclosure with the Schneider TeSys <code>LC1D40A</code> 3-pole contactor, SCT-013 sensor, and a resistive load to test the <code>&gt;0.5A</code> auto-start trigger.
    </figcaption>
  </figure>
</div>

<div class="grid grid-cols-1 md:grid-cols-12 gap-6 not-prose my-8 items-start">
  <figure class="md:col-span-5 border border-paper-border dark:border-paper-dark-border bg-paper-subtle dark:bg-paper-dark-subtle p-3">
    <img src="/images/ev-charging-iot/contactor-voltage-test.jpg" alt="Multimeter verification confirming 227V AC output across Schneider contactor" class="w-full h-auto block" loading="lazy" />
    <figcaption class="font-mono text-xs text-ink-600 dark:text-ink-400 mt-2.5 leading-relaxed">
      <strong class="text-ink-900 dark:text-ink-100">Figure 3.</strong> Multimeter check confirming <code>227V AC</code> across the Schneider contactor during relay switching.
    </figcaption>
  </figure>

  <figure class="md:col-span-7 border border-paper-border dark:border-paper-dark-border bg-paper-subtle dark:bg-paper-dark-subtle p-3">
    <div class="bg-white p-3 border border-paper-border">
      <img src="/images/ev-charging-iot/esp32-schematic.png" alt="Electrical wiring schematic linking ESP32 GPIOs, dual HLK-5M05 supplies, 2-channel relay module, and dual SCT-013 sensors" class="w-full h-auto block" loading="lazy" />
    </div>
    <figcaption class="font-mono text-xs text-ink-600 dark:text-ink-400 mt-2.5 leading-relaxed">
      <strong class="text-ink-900 dark:text-ink-100">Figure 4.</strong> Wiring schematic connecting the ESP32 GPIOs, dual <code>HLK-5M05</code> supplies, 2-channel relay module, and dual <code>SCT-013</code> sensors.
    </figcaption>
  </figure>
</div>

## Session State Machine & Telemetry

The ESP32 publishes current readings and port status over a local Mosquitto MQTT broker (`charging/port1`, `charging/port2`, `status`, `current`). On the backend, I built a threshold-based state machine to handle real-world unplugs and full batteries safely:

1. **Auto-start (`>0.5 A`):** Once a valid token is active and the vehicle begins drawing more than 0.5 A, the session timer starts automatically.
2. **Auto-pause (`<0.3 A`):** If current drops below 0.3 A (vehicle full or unplugged), the port moves to `paused`.
3. **Fail-safe cutoff (5 minutes):** Entering `paused` schedules a `PauseExpirationJob`. If charging does not resume within 5 minutes, the backend returns the port to `idle`, de-energizes the contactor, and settles the remaining token balance.

Instead of polling the database from receptionist screens, the backend broadcasts `CurrentUpdate`, `ChargingStatus`, and `MonitorUpdate` events over **Laravel Reverb** so live amperage gauges and session timers update in under 100ms.

On the on-premise Ubuntu LAMP server, **Supervisor** keeps three background processes running continuously: `mqtt-listener` (consumes MQTT packets and dispatches queue jobs), `laravel-reverb` (WebSocket server), and `laravel-high-priority` (dedicated worker queue for session start/stop commands).

## Before & After

| Area | Manual Baseline | Automated System |
| :--- | :--- | :--- |
| Engineer dispatch | 10-15 min per guest session | Eliminated (front-desk token activation) |
| Telemetry visibility | None (manual paper logs) | `<100ms` WebSocket amperage & timer updates |
| Session timing | Manual stopwatch & estimates | Automated current-threshold tracking |
| Contactor safety | Manual breaker switching | Automatic de-energization on idle or 5-min timeout |
