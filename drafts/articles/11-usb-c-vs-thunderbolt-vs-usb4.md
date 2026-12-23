# USB-C vs Thunderbolt vs USB4: What Each Label Actually Means

> Last verified: December 23, 2026. Standards, port capabilities, and device support change over time; the exact verified values and official sources live in this draft's fact-audit register.

![Diagram separating the USB-C connector, the USB4 specification, and Thunderbolt certification.](drafts/assets/images/content-growth/11-usb-c-layers.svg)

Three terms get used as if they were synonyms: USB-C, Thunderbolt, and USB4. They are not even the same kind of thing. USB-C is a **connector**. USB4 is a **specification** for what can run over that connector, with several generations and optional features. Thunderbolt is **Intel's certified interface family** with mandatory minimums; Thunderbolt 3 predates USB4, while Thunderbolt 4 and 5 build on USB4 generations. A laptop can have a USB-C port that is not Thunderbolt and not USB4; a USB4 port can run at 20, 40, or 80 Gbps depending on the design.

Understanding the difference saves money on docks, cables, and monitors — and prevents the classic "it charges but the monitor stays black" problem.

## Key Takeaways

- USB-C is the connector, USB4 is the specification, and Thunderbolt is a certified implementation.
- USB4 features and speeds are optional; read the rated Gbps instead of the label alone.
- Cable power, data, and video ratings are separate; E-Marker support matters for high power and high speed.
- Check port type, rated rate, display support, charging, cable, and host requirements together.

## Table of Contents

- [Key Takeaways](#key-takeaways)
- [The three layers](#the-three-layers)
- [USB-C: the connector](#usb-c-the-connector)
- [USB4: the specification](#usb4-the-specification)
- [Thunderbolt: the certified implementation](#thunderbolt-the-certified-implementation)
- [Side-by-side](#side-by-side)
- [The cable is part of the system](#the-cable-is-part-of-the-system)
- [How to read a spec sheet](#how-to-read-a-spec-sheet)
- [Common confusions](#common-confusions)
- [Scenario: Reading a USB-C laptop and monitor spec sheet](#scenario-reading-a-usb-c-laptop-and-monitor-spec-sheet)
- [Frequently asked questions](#frequently-asked-questions)
- [Related Guides](#related-guides)

## The three layers

| Layer | What it defines | Who controls it |
| --- | --- | --- |
| USB-C | Connector shape, pinout, power delivery negotiation, alternate modes | USB Implementers Forum (USB-IF) |
| USB4 | Data rates, protocol tunneling (USB, DisplayPort, PCIe), backward compatibility | USB-IF |
| Thunderbolt 3/4/5 | Intel-certified implementation with mandatory minimums, including PCIe and displays | Intel |

A USB-C port is a physical socket. What it can do is negotiated between the device and the accessory using USB Power Delivery messages and alternate modes. That is why two identical-looking ports on two laptops can have completely different capabilities.

## USB-C: the connector

USB-C is a reversible 24-pin connector designed to carry power, data, and video. It is the physical layer for USB4 and Thunderbolt 3 and later, and also for USB 2.0, USB 3.2, DisplayPort Alt Mode, and charging.

Two practical facts:

- **A USB-C port is not automatically a fast data port.** Many USB-C ports are USB 2.0 (480 Mbps) for charging and simple peripherals.
- **A USB-C cable is not automatically a full-featured cable.** Cable capability must match the port: power, data speed, and video are separate ratings.

## USB4: the specification

USB4 is defined by the USB-IF. It tunnels multiple protocols over the same link — USB data, DisplayPort video, and optionally PCIe — and is backward compatible with USB 3.2, USB 2.0, and Thunderbolt 3.

The critical detail for buyers: **USB4 is a family, not one speed grade.** USB4 Version 1.0 defines 20 Gbps (two 10 Gbps lanes) and 40 Gbps (two 20 Gbps lanes) operation; USB4 Version 2.0 raises the ceiling to 80 Gbps, with an optional asymmetric mode for video-intensive workloads. Features such as PCIe tunneling and particular display modes are capability-dependent, and certified cables are required for the highest rates. Intel's [Thunderbolt comparison](https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html) lists USB4 minimum PC speed at 20 Gbps, with no mandatory certification requirement.

In other words, "USB4" on a spec sheet is a range, not a guarantee. Read the rated speed.

## Thunderbolt: the certified implementation

Thunderbolt is Intel's certified interface family built on the same USB-C connector. Thunderbolt 3 predates USB4; Thunderbolt 4 and 5 align with USB4 generations while adding mandatory minimums and mandatory certification. The [Intel overview](https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html) documents the progression:

- **Thunderbolt 3** — up to 40 Gbps, USB-C connector, DisplayPort and PCIe tunneling.
- **Thunderbolt 4** — up to 40 Gbps with mandatory minimums: dual 4K display support, PCIe tunneling, and charging requirements.
- **Thunderbolt 5** — up to 80 Gbps bidirectional, Bandwidth Boost up to 120 Gbps (120 Gbps transmit, 40 Gbps receive) for high-volume video, charging up to 240W with at least 140W required on one computer port, dual 8K display support, PCIe Gen 4 at 64 Gbps, and compliance with USB4 v2, DisplayPort 2.1, and USB4.

Thunderbolt 5 also requires certification and Intel VT-d DMA protection, and supports up to five daisy-chained accessories. Intel states Thunderbolt 5 is supported on PCs with Windows 11 version 23H2 or later and Linux kernel 6.7 or later; Thunderbolt 4 has a broader installed base across Windows, Mac, Linux, and ChromeOS.

## Side-by-side

| | USB-C | USB4 | Thunderbolt 3/4/5 |
| --- | --- | --- | --- |
| What it is | Connector | USB-IF specification | Intel-certified implementation |
| Data rate | Depends on the port and cable | Up to 80 Gbps; 20/40 Gbps designs common | TB3/TB4 up to 40 Gbps; TB5 up to 80 Gbps (120 Gbps Boost) |
| Display | DisplayPort Alt Mode if supported | DisplayPort tunneling | Mandatory display minimums |
| PCIe | No | Optional | Yes |
| Certification | USB-IF cable/product certification | Optional | Mandatory |
| Charging | USB PD, up to 240W with EPR | USB PD | TB4 minimum, TB5 up to 240W |

## The cable is part of the system

A port's rating is only half the link. Cables must support the power, data rate, and video mode you need.

- USB-IF's [cable program](https://www.usb.org/cable_connector) requires all USB-C to USB-C cables to be labelled with a 60W or 240W power rating.
- E-Marker chips are required for most full-featured USB-C to USB-C cables; the USB-IF's [E-Marker testing document](https://www.usb.org/sites/default/files/E-Marker_Testing_Rev1.2.pdf) notes the exception for USB 2.0-only 3A cables.
- Thunderbolt cables are rated separately. Apple's documentation for its [Thunderbolt 5 Pro cable](https://support.apple.com/en-us/118204) lists support for up to 120 Gbps Thunderbolt 5 data, 80 Gbps Thunderbolt 4/3 and USB4 data, 10 Gbps USB 3.2 Gen 2 data, and up to 240W charging; its [Thunderbolt 3 cable](https://support.apple.com/en-us/111750) is rated to 40 Gbps.

If you are buying a cable for a specific job, match all three ratings. A charging cable that does 480 Mbps data and no video will not drive a display.

## How to read a spec sheet

1. **Find the port type.** "USB-C" alone tells you nothing about speed. Look for "USB4", "Thunderbolt 4", "Thunderbolt 5", or "USB 3.2 Gen 2".
2. **Find the rated data rate.** "USB4" without a number is incomplete; look for 20, 40, or 80 Gbps.
3. **Check display support.** How many displays, at what resolution and refresh rate, and over which port.
4. **Check charging.** Watts delivered to the host, and whether the included power supply is sized for it.
5. **Check the cable.** Is a certified cable included, and what is it rated for?
6. **Check host requirements.** Thunderbolt 5 docks often require recent firmware, a specific OS version, and a compatible CPU generation.

## Common confusions

- **USB4** is the USB-IF specification, but the label alone does not state the generation, rated speed, or optional features.
- **A USB-C port with a Thunderbolt logo is a Thunderbolt port**; a USB-C port with a USB logo is not.
- **Thunderbolt 4 is not faster than Thunderbolt 3 in raw bandwidth** — both are 40 Gbps; Thunderbolt 4 raises the minimum requirements.
- **USB4 and Thunderbolt 4 can share a port**, and a Thunderbolt 4 port is compatible with USB4 devices, but the device must support the features you need.
- **A hub does not add bandwidth.** It splits what the host port provides.

## Scenario: Reading a USB-C laptop and monitor spec sheet

A buyer sees a laptop with "USB-C" and a monitor with "USB-C". They check whether the laptop port supports USB4, Thunderbolt, or DisplayPort Alt Mode, and whether the cable is rated for the video and data mode, before assuming a single-cable setup will work.

## Frequently asked questions

### Is USB-C the same as Thunderbolt?

No. USB-C is the physical connector. Thunderbolt is Intel's certified implementation that uses the USB-C connector. A USB-C port may support Thunderbolt, USB4, USB 3.2, or only USB 2.0 — the connector shape does not tell you which.

### Is USB4 faster than Thunderbolt 4?

Not necessarily. Thunderbolt 4 is 40 Gbps with mandatory minimums. USB4 defines up to 80 Gbps in its newer version, but USB4 features are optional and many USB4 ports are 20 or 40 Gbps designs. Check the rated speed of the specific device.

### Why does my USB-C cable not drive a monitor?

Because charging, data, and video are separate capabilities. A cable rated only for charging may support USB 2.0 data and no video at all. You need a cable rated for DisplayPort Alt Mode or Thunderbolt, and a port that supports video output.

## Related Guides

- how to choose a USB-C cable — planned companion guide, publishes with this series (`/guides/how-to-choose-a-usb-c-cable/`).
- USB-C hub vs docking station vs KVM switch — planned companion guide, publishes with this series (`/guides/usb-c-hub-vs-docking-station-vs-kvm-switch/`).
- DisplayLink vs native USB-C display output — planned companion guide, publishes with this series (`/guides/displaylink-vs-native-usb-c-display-output/`).
- dual monitor dock compatibility — planned companion guide, publishes with this series (`/guides/dual-monitor-dock-compatibility/`).
- [best USB-C docks for MacBook](/reviews/best-usbc-dock-macbook/) — existing ToolStep guide.
- [CalDigit TS4 vs Satechi Thunderbolt 4 dock](/reviews/caldigit-ts4-vs-satechi-thunderbolt-4-dock/) — existing ToolStep guide.
- [best Thunderbolt 4 docks](/best/best-thunderbolt-4-dock/) — existing ToolStep guide.

## Sources and References

- Intel, [Thunderbolt Technology overview](https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html)
- USB Implementers Forum, [USB4](https://www.usb.org/usb4)
- USB Implementers Forum, [Cables and Connectors](https://www.usb.org/cable_connector)
- USB Implementers Forum, [E-Marker Testing Methodology](https://www.usb.org/sites/default/files/E-Marker_Testing_Rev1.2.pdf)
- Apple Support, [About the Apple Thunderbolt 5 Pro Cable](https://support.apple.com/en-us/118204)
- Apple Support, [About the Apple Thunderbolt 3 (USB-C) Cable](https://support.apple.com/en-us/111750)
