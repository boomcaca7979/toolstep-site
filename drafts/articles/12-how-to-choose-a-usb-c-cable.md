# How to Choose a USB-C Cable: Power, Data, and Video

> Last verified: December 23, 2026. Cable specifications, certification marks, and device requirements change over time; the exact verified values and official sources live in this draft's fact-audit register.

![Diagram showing the three USB-C cable capabilities — power, data, and video — with an E-Marker identification band.](drafts/assets/images/content-growth/12-usb-c-cable-ratings.svg)

USB-C cables all look alike and are not interchangeable. One cable charges a laptop at full speed but moves data at USB 2.0; another drives a 5K display but will not charge a phone quickly; a third supports 240W but only 480 Mbps. Buying the right cable means checking three independent capabilities: **power, data, and video**.

The **E-Marker** is not a fourth capability or rating. It is an electronic identification chip inside the cable plug that reports the cable's power, data, and video capabilities to the host. It matters because a cable can look identical while hiding very different ratings inside.

This guide explains the three capabilities, how the E-Marker relates to them, and what to check for the most common jobs.

## Key Takeaways

- A USB-C cable has three capabilities to check independently: power, data, and video.
- 60W, 100W, and 240W are not interchangeable; the charger, cable, and device must all support the level.
- 5A and high-speed cables require an E-Marker; USB 2.0-only 3A cables are the exception.
- An E-Marker is an identification chip that reports capabilities, not a fourth rating.
- Longer high-speed runs may need active cables.

## Table of Contents

- [Key Takeaways](#key-takeaways)
- [The three capabilities](#the-three-capabilities)
- [Power: 60W, 100W, 240W](#power-60w-100w-240w)
- [Data: the speed tiers](#data-the-speed-tiers)
- [Video: DisplayPort Alt Mode and Thunderbolt](#video-displayport-alt-mode-and-thunderbolt)
- [The E-Marker: how the cable identifies itself](#the-e-marker-how-the-cable-identifies-itself)
- [Length, active cables, and signal integrity](#length-active-cables-and-signal-integrity)
- [What to buy for common jobs](#what-to-buy-for-common-jobs)
- [A checklist before you buy](#a-checklist-before-you-buy)
- [Scenario: Buying one cable for a 100W laptop and a 4K monitor](#scenario-buying-one-cable-for-a-100w-laptop-and-a-4k-monitor)
- [Frequently asked questions](#frequently-asked-questions)
- [Related Guides](#related-guides)

## The three capabilities

| Capability | What it controls | Common values and how to read them |
| --- | --- | --- |
| Power | How much current and wattage the cable can carry safely | 60W (20V/3A), 100W (20V/5A), 240W (48V/5A EPR) |
| Data | Maximum USB data rate | 480 Mbps (USB 2.0), 5/10/20 Gbps (USB 3.2/USB4), 40/80 Gbps (USB4/Thunderbolt) |
| Video | Whether the cable carries DisplayPort Alt Mode or Thunderbolt video | DisplayPort Alt Mode, DisplayPort HBR3, Thunderbolt tunneling |

A cable can be excellent at one and poor at another. The capabilities you need depend on the job, and a cable advertised by one number — usually wattage — tells you nothing about the other two.

### Where the E-Marker fits

An E-Marker is a small chip in the cable plug that stores and reports the cable's capabilities: current and voltage limits, data speed, vendor information, and supported modes. It is an **identification and negotiation mechanism**, not a performance tier. A cable with an E-Marker is not automatically fast or high-wattage; it simply lets the host read what the cable claims to support.

## Power: 60W, 100W, 240W

USB Power Delivery negotiates voltage and current. The cable must be rated for what you are trying to push through it.

- **60W** — 20V at 3A. The baseline for many USB-C to USB-C cables.
- **100W** — 20V at 5A. Common for laptop chargers and docks.
- **240W** — 48V at 5A (Extended Power Range). Used by high-power laptops and workstations.

The USB-IF [requires USB-C to USB-C cables](https://www.usb.org/cable_connector) in its certification program to be labelled with a **60W or 240W** power rating. If a cable has no power marking and no certification, treat its rating as unknown.

Two practical notes:

1. **The charger, cable, and device must all support the level.** A 240W cable will not make a 65W charger deliver 240W.
2. **Current above 3A requires an E-Marker.** That is how the host knows the cable can safely carry 5A. The E-Marker is the messenger; the cable's power rating is the capability.

## Data: the speed tiers

Data ratings are where the most confusion lives.

- **USB 2.0 (480 Mbps)** — common for charging cables. Fine for charging and peripherals, not for fast drives.
- **USB 3.2 Gen 1 (5 Gbps) and Gen 2 (10 Gbps)** — common on hubs and mid-range cables.
- **USB4 (20/40/80 Gbps) and Thunderbolt (40/80 Gbps)** — used for fast NVMe enclosures, docks, and high-resolution displays.

Apple's documentation makes the contrast concrete: the [Thunderbolt 3 (USB-C) cable](https://support.apple.com/en-us/111750) supports Thunderbolt 3 data up to 40 Gbps and USB 3.1 Gen 2 up to 10 Gbps, while an Apple USB-C charging cable is limited to 480 Mbps and does not support video. Both have the same connector.

If you are buying a cable for an external SSD, check the enclosure's rating too. A 40 Gbps cable on a 10 Gbps enclosure runs at 10 Gbps.

## Video: DisplayPort Alt Mode and Thunderbolt

Video over USB-C uses **DisplayPort Alt Mode** (on USB-C ports that support it) or **Thunderbolt** (which tunnels DisplayPort). The cable must carry the video lanes.

- A charging-only cable may support **no video at all**.
- A USB 2.0 cable may support video but not high refresh rates.
- A full-featured or Thunderbolt cable supports DisplayPort HBR3 and beyond.

If a monitor stays black while the laptop charges, the cable is one of the first things to check — after confirming that the laptop port itself supports video output.

## The E-Marker: how the cable identifies itself

An **E-Marker** (Electronically Marked Cable) is a chip in the cable plug. When the cable is connected, the host reads it to learn the cable's capabilities: maximum current and voltage, data speed, vendor information, and supported modes.

The USB-IF's [E-Marker testing methodology](https://www.usb.org/sites/default/files/E-Marker_Testing_Rev1.2.pdf) states that USB-C to USB-C cable assemblies are required to implement an E-Marker, **with the exception of USB 2.0-only USB-C to USB-C cables rated at 3A**. In practice:

- If a cable claims **5A / 100W or 240W**, it should have an E-Marker.
- If a cable claims **USB4 or Thunderbolt**, it should have an E-Marker.
- If a cable is USB 2.0 only and 3A, it may not have one — and that is allowed.
- An E-Marker does not make a cable a "fourth type"; it reports the three capabilities above.

There is no reliable way to see an E-Marker from the outside. Buy certified cables from reputable vendors, and check the marking on the connector.

## Length, active cables, and signal integrity

Higher data rates degrade over distance. Practical guidance:

- **Passive cables** are fine for short runs at high speeds (often around 1 meter or less for 40/80 Gbps).
- **Longer high-speed cables** may be active, with signal conditioning electronics in the plug. They are thicker, less flexible, and more expensive.
- **Charging cables** can be longer and thinner because they do not carry high-speed data.

If you need a 2-meter cable for 40 Gbps, expect to pay for an active or certified design.

## What to buy for common jobs

| Job | Cable to look for |
| --- | --- |
| Charge a laptop at 100W | USB-C to USB-C rated for 100W, with an E-Marker; data rating can be USB 2.0 unless you need more |
| Charge a high-power laptop at 240W | USB-C to USB-C rated for 240W EPR, with an E-Marker |
| Connect an external SSD at 10 Gbps | USB-C to USB-C rated for USB 3.2 Gen 2 (10 Gbps) |
| Connect a 4K or 5K monitor | USB-C cable with DisplayPort Alt Mode, or a Thunderbolt cable, rated for the resolution and refresh rate |
| Dock connection | Thunderbolt 4 or 5 cable, or a certified USB4 cable matching the dock |
| Phone charging | USB-C to USB-C 60W cable is sufficient for most phones |

## A checklist before you buy

1. **What does the port support?** A cable cannot add a capability the port lacks.
2. **What wattage does the device draw?** Match the power rating of the cable and charger.
3. **What data speed do you need?** Check the enclosure, dock, or device rating.
4. **Do you need video?** If yes, confirm DisplayPort Alt Mode or Thunderbolt support on both ends.
5. **How long?** Longer high-speed cables may need to be active.
6. **Is it certified and marked?** Look for the USB-IF logo and the 60W/240W marking.
7. **Does it need an E-Marker?** It is required for 5A and high-speed cables, and for any cable whose capabilities must be negotiated at those levels.

## Scenario: Buying one cable for a 100W laptop and a 4K monitor

A designer buys a 240W cable for a 100W laptop and a 4K monitor, then discovers it is USB 2.0 and carries no video. The replacement matches the laptop's power, at least 10 Gbps data, and DisplayPort Alt Mode. The lesson: the 240W figure described only one of the three capabilities.

## Frequently asked questions

### What is an E-Marker in a USB-C cable?

An E-Marker is a chip in the cable plug that reports the cable's capabilities to the host — maximum current and voltage, data speed, vendor information, and supported modes. It is an identification mechanism that helps the host verify what the cable can do, not a fourth capability or rating. The USB-IF requires E-Markers on USB-C to USB-C cable assemblies except USB 2.0-only 3A cables.

### Can I use a charging cable for data or video?

Usually not at full speed or with video. Many charging cables are USB 2.0 only (480 Mbps) and do not carry DisplayPort video. Check the data and video capabilities, not just the wattage.

### Do I need a 240W cable for a 100W laptop?

No. A 100W-rated cable is sufficient for a 100W device, provided the charger and laptop also support that level. Buying a 240W cable adds headroom for future devices but does not make a 65W charger deliver more power.

## Related Guides

- USB-C vs Thunderbolt vs USB4 — planned companion guide, publishes with this series (`/guides/usb-c-vs-thunderbolt-vs-usb4/`).
- USB-C hub vs docking station vs KVM switch — planned companion guide, publishes with this series (`/guides/usb-c-hub-vs-docking-station-vs-kvm-switch/`).
- DisplayLink vs native USB-C display output — planned companion guide, publishes with this series (`/guides/displaylink-vs-native-usb-c-display-output/`).
- [best USB-C hubs for MacBook](/reviews/best-usb-c-hub-macbook/) — existing ToolStep guide.
- [CalDigit TS4 review](/reviews/caldigit-ts4-review/) — existing ToolStep guide.
- [best USB-C hubs](/best/best-usb-c-hub/) — existing ToolStep guide.

## Sources and References

- USB Implementers Forum, [Cables and Connectors](https://www.usb.org/cable_connector)
- USB Implementers Forum, [E-Marker Testing Methodology](https://www.usb.org/sites/default/files/E-Marker_Testing_Rev1.2.pdf)
- USB Implementers Forum, [USB4](https://www.usb.org/usb4)
- Apple Support, [About the Apple Thunderbolt 3 (USB-C) Cable](https://support.apple.com/en-us/111750)
- Apple Support, [About the Apple Thunderbolt 5 Pro Cable](https://support.apple.com/en-us/118204)
- Apple Support, [Use USB-C cables with your Mac](https://support.apple.com/guide/mac-help/mchl447b9239/mac)
