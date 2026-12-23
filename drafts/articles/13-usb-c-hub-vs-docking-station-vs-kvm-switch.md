# USB-C Hub vs Docking Station vs KVM Switch

> Last verified: December 23, 2026. Product specifications, port counts, and compatibility requirements change often; the exact verified values and official sources live in this draft's fact-audit register.

![Diagram comparing a USB-C hub, a docking station, and a KVM switch, with a DisplayPort Alt Mode lane allocation inset.](drafts/assets/images/content-growth/13-hub-dock-kvm.svg)

Three accessories solve three different problems. A **USB-C hub** splits one port into a few more. A **docking station** turns one cable into a desktop setup: power, displays, Ethernet, storage, and peripherals. A **KVM switch** lets one keyboard, mouse, and monitor set control two or more computers.

Buying the wrong one is common because they overlap: many "docks" are hubs with a power input, and some docks include KVM features. This guide explains what each actually does, how to size the bandwidth, and when a KVM is the right answer.

## Key Takeaways

- A hub expands one port, a dock adds power and desktop ports, and a KVM switches peripherals between computers.
- DisplayPort Alt Mode assigns two or four USB-C high-speed lanes to video; a "5 Gbps" hub rating describes its USB data link, not a shared video-and-data pool.
- Video capacity depends on lane count, DisplayPort link rate, the hub converter, and the host.
- Dual displays do not automatically require Thunderbolt or USB4: a Windows host can use DisplayPort Alt Mode with MST, while on a Mac the supported external-display count depends on the model and its native display/Thunderbolt connections, or on an additional DisplayLink path. DisplayLink is a separate USB-graphics route that needs a driver.

## Table of Contents

- [Key Takeaways](#key-takeaways)
- [Definitions](#definitions)
- [USB-C hub: cheap, portable, limited](#usb-c-hub-cheap-portable-limited)
- [Docking station: the desktop replacement](#docking-station-the-desktop-replacement)
- [KVM switch: one desk, two computers](#kvm-switch-one-desk-two-computers)
- [DP Alt Mode, MST, and DisplayLink: three routes to multiple displays](#dp-alt-mode-mst-and-displaylink-three-routes-to-multiple-displays)
- [Bandwidth math: lanes, link rate, and what a hub can actually drive](#bandwidth-math-lanes-link-rate-and-what-a-hub-can-actually-drive)
- [Decision guide](#decision-guide)
- [Scenario: Setting up one 4K 60Hz desk with Ethernet](#scenario-setting-up-one-4k-60hz-desk-with-ethernet)
- [Frequently asked questions](#frequently-asked-questions)
- [Related Guides](#related-guides)

## Definitions

| Device | What it does | Typical ports | Power |
| --- | --- | --- | --- |
| USB-C hub | Expands one USB-C port into several | USB-A, USB-C, HDMI, card reader | Bus-powered or small PD passthrough |
| Docking station | Single-cable desktop hub with power delivery and displays | Thunderbolt/USB-C host, multiple displays, Ethernet, USB, audio, card reader | External power supply; charges the laptop |
| KVM switch | Switches keyboard, mouse, and display(s) between computers | 2+ host inputs, display outputs, USB for peripherals | Usually bus-powered or included adapter |

## USB-C hub: cheap, portable, limited

A hub is the right tool when you need a couple of extra ports on the road: an HDMI output for a projector, a USB-A port for a presenter, an SD card reader. The best ones are small, bus-powered, and inexpensive.

Limits to understand:

- **Lane allocation, not a shared 5 Gbps pipe.** A USB-C port has four high-speed lanes. DisplayPort Alt Mode can assign two lanes to video and leave two for USB 3.x data, or assign all four to video and leave only USB 2.0 on its dedicated pins. A hub marketed as "5 Gbps" is describing its USB 3.2 Gen 1 data link, not a single 5 Gbps pool shared by video and USB data. The video link has its own lane allocation and DisplayPort link rate, so check how many lanes the host and hub use for video and which USB data rate remains.
- **Power passthrough is not charging.** A hub with "100W PD passthrough" typically reserves part of that for itself and delivers less to the laptop.
- **Display support depends on the host.** If the laptop's USB-C port does not support DisplayPort Alt Mode, an HDMI hub will not produce video. Check the host spec, not just the hub spec.
- **Heat.** Cheap hubs with Ethernet and video get warm; this is normal, but instability under load is not.

## Docking station: the desktop replacement

A dock is a hub with a power supply, a better port set, and usually a Thunderbolt or USB4 host connection. [CalDigit's TS5](https://www.caldigit.com/thunderbolt-5-dock/), for example, lists 15 ports: a Thunderbolt 5 host port, three Thunderbolt 5 downstream ports, USB-C and USB-A ports at 10 Gbps, an SD 4.0 UHS-II and microSD 4.0 UHS-II reader, 2.5 Gigabit Ethernet, audio ports, and DC input, with up to 140W host power delivery from a 240W power supply.

Docks differ from hubs in four ways:

1. **Host power.** A dock charges the laptop, often at 90–140W.
2. **Display capacity.** Multiple displays at higher resolution and refresh rate, subject to host limits.
3. **Networking and storage.** 2.5GbE, fast card readers, and high-speed USB.
4. **Certification and firmware.** Thunderbolt docks are certified and often need firmware updates and minimum OS versions.

CalDigit's TS5 requirements are a good example of why to read the footnotes: Mac requires macOS 15 or newer with Thunderbolt 3 or newer; Windows requires Windows 11 or newer, Thunderbolt 4 or newer, Intel 12th Gen or newer, and Thunderbolt NVM firmware 43.3 or newer; USB4 computers need PCIe tunneling support for onboard Ethernet; and Thunderbolt/USB4 iPads and USB-C devices are supported with reduced functionality.

## KVM switch: one desk, two computers

A KVM switch shares a keyboard, mouse, and monitor between computers. Two common shapes:

- **USB-C KVM** — each computer connects with a USB-C cable carrying video and USB data; a button switches between them. [StarTech.com's KVM catalogue](https://www.startech.com/en-us/kvm-switches-accessories) shows examples.
- **DisplayPort/HDMI KVM** — each computer connects with separate video and USB cables.

When a KVM makes sense:

- You have a work laptop and a personal desktop on one desk.
- You need to switch quickly without replugging cables.
- Both machines can drive the same monitor resolution and refresh rate.

What to check before buying a KVM:

1. **Display bandwidth.** Dual-monitor 4K 60Hz needs more bandwidth than single 1080p. Check the KVM's maximum resolution and refresh rate per display.
2. **USB speed.** Many KVMs run USB 2.0 for keyboards and mice; some pass USB 3.x or 5 Gbps for storage. If you need a webcam or fast drive on both machines, check.
3. **EDID and hotkey behavior.** Some KVMs handle monitor detection better than others; a KVM that drops the display on switch is a daily annoyance.
4. **Power delivery.** USB-C KVMs may or may not charge the connected laptops. Check the wattage per port.
5. **Cable quality.** Cheap USB-C cables without proper video ratings are the most common cause of "no signal" on a KVM.

## DP Alt Mode, MST, and DisplayLink: three routes to multiple displays

These terms get mixed up, but they describe different layers:

- **DisplayPort Alt Mode** is how a USB-C port sends native DisplayPort video over its high-speed lanes. It is a single physical video link, not by itself a guarantee of two independent displays.
- **MST (Multi-Stream Transport)** is a DisplayPort feature that lets one DisplayPort link carry several independent video streams, using an MST hub or daisy-chained monitors. It was added in DisplayPort 1.2, is optional in that generation, and is enabled by default beginning with DisplayPort 2.x. All streams share the link's bandwidth, and the host GPU, driver, firmware, and hub must support MST.
- **DisplayLink** is a separate USB-graphics technology: the host renders and encodes the display, sends it over USB, and a chip in the dock decodes it. It needs a driver, but it does not depend on DisplayPort Alt Mode or MST and can add displays beyond the host's native limit.

| Route | What it needs | Typical platform notes |
| --- | --- | --- |
| DP Alt Mode + MST | Host with DisplayPort Alt Mode and MST support, plus an MST hub or daisy-chain | Common on Windows laptops whose GPU and driver support MST; not all USB-C ports or hubs support it |
| DP Alt Mode, no MST | One native stream per DisplayPort link; two displays need two host outputs or a dock using another route | Depends on how many display outputs the host exposes |
| Thunderbolt or USB4 display tunneling | A Thunderbolt/USB4 host and dock that exposes multiple DisplayPort streams | Works across Windows and macOS where the host supports the display layout; host limits still apply |
| DisplayLink | A DisplayLink dock and driver on the host | Works on Windows and macOS with the driver; adds displays beyond native limits but costs CPU and adds latency |

The operating-system difference matters. Many Windows laptops support MST over DP Alt Mode, so a Windows user with two 4K monitors may not need Thunderbolt or USB4 at all: a USB-C dock with DP Alt Mode, MST, enough DisplayPort bandwidth, and the right host can drive both. On a Mac, [Apple's guidance](https://support.apple.com/en-us/HT202780) is model-specific: connect each display with its video cable, and check how many external displays the Mac model supports at each display's resolution and refresh rate. [StarTech.com's support documentation](https://www.startech.com/en-us/pages/faq/mst-hubs-mac-osx-support) separately states that macOS does not support multiple extended displays through a DisplayPort MST hub on Mac systems using Intel or NVIDIA GPUs; connected monitors mirror the same image instead. For any Mac, start with native display connections or Thunderbolt streams within the model's limit, or a DisplayLink dock when a software display path is acceptable — and verify the exact Mac model, dock, and OS combination.

## Bandwidth math: lanes, link rate, and what a hub can actually drive

The common mistake is to treat a "5 Gbps USB hub" as if video and USB data share one 5 Gbps pipe. That is not how USB-C DisplayPort Alt Mode works. VESA's DisplayPort Alt Mode specification repurposes the USB-C high-speed lanes: in a 2-lane configuration, two lanes carry DisplayPort and two carry SuperSpeed USB; in a 4-lane configuration, all four carry DisplayPort and USB 2.0 continues on the separate D+/D- pins. The USB 3.x data rate (5 or 10 Gbps) and the DisplayPort link rate are separate lane budgets ([VESA](https://www.displayport.org/news/vesa-brings-displayport-new-usb-type-c-connector)).

That is why the label "5 Gbps hub" tells you the USB data link, not the maximum video the HDMI port can carry. Video capacity depends on how many DisplayPort lanes are assigned, the DisplayPort version and link rate (HBR2/HBR3), and the hub's converter. A 4K 60Hz 8-bit RGB signal needs roughly 12–13 Gbps of DisplayPort payload, which is why 4K 60Hz generally needs either four lanes at HBR2 or two lanes at HBR3, not a single 5 Gbps USB lane. A hub that implements only 2-lane DisplayPort at HBR2 (about 8.6 Gbps of payload after 8b/10b encoding) cannot carry 4K 60Hz and falls back to 4K 30Hz or 1080p ([VESA](https://www.displayport.org/news/vesa-brings-displayport-new-usb-type-c-connector)).

Thunderbolt 4/5 and USB4 are different again: they tunnel DisplayPort, USB data, and optionally PCIe over a higher-capacity link. Thunderbolt 5 supports up to 80 Gbps bidirectional, with Bandwidth Boost up to 120 Gbps for video-intensive use, and dual 8K displays ([Intel](https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html); [USB-IF](https://www.usb.org/usb4)). That headroom is what lets a dock run dual 5K or 4K high-refresh displays, 2.5GbE, and fast storage at the same time — subject to the host's display limits and the dock's own output matrix.

So the practical rule is: a cheap hub may be fine for one 4K 30Hz display or 1080p, but "it has HDMI and USB-A" does not tell you whether it can do 4K 60Hz or dual displays. Read the hub's DisplayPort lane and version implementation, its per-port maximum resolution and refresh rate, and the host's DisplayPort Alt Mode support.

## Decision guide

| Your situation | Best choice |
| --- | --- |
| Occasional projector and USB-A on the road | USB-C hub |
| One 4K 60Hz monitor, Ethernet, keyboard, mouse | USB-C dock with DP Alt Mode, Thunderbolt 4 dock, or USB4 dock |
| Two 4K/5K monitors on Windows | USB-C dock with DP Alt Mode and MST if host/dock support it, or Thunderbolt/USB4/DisplayLink dock |
| Two 4K/5K monitors on a Mac | Thunderbolt dock with enough native display streams, or DisplayLink dock when native display limits are reached |
| Two computers, one monitor, one keyboard | KVM switch |
| Two computers and two monitors | Dual-monitor KVM or a monitor with built-in KVM |
| Mixed Mac and Windows desk | Thunderbolt dock plus a KVM, or a monitor with KVM |

## Scenario: Setting up one 4K 60Hz desk with Ethernet

A remote worker wants one 4K 60Hz monitor, Ethernet, keyboard, and mouse. A hub rated for 4K 30Hz over 2-lane DisplayPort is rejected; a dock with a 4K 60Hz output, host charging, and the right host connection is chosen.

## Frequently asked questions

### Is a USB-C hub the same as a docking station?

No. A hub expands one USB-C port into a few more, usually bus-powered and limited by the host port and DisplayPort lane allocation. A docking station adds an external power supply, laptop charging, multiple display outputs, Ethernet, and often a Thunderbolt or USB4 host connection.

### Do I need a KVM switch if I have a dock?

Only if you use two or more computers with one keyboard, mouse, and monitor set. A dock expands one computer; a KVM switches peripherals between computers. Some monitors and docks include KVM features, so check before buying a separate switch.

### Can a cheap USB-C hub drive two 4K monitors?

It depends on the host and dock. A "5 Gbps" hub rating describes its USB 3.2 Gen 1 data link, not a shared video-and-data pool. On a Windows host that supports DisplayPort Alt Mode and MST, a USB-C dock with DP Alt Mode and MST can drive two displays if its DisplayPort bandwidth is sufficient; many cheap hubs expose only one stream or cap the outputs at 4K 30Hz. On a Mac, the supported external-display count depends on the model and on each display's resolution and refresh rate; use native display connections or Thunderbolt streams within that limit, or a DisplayLink dock when a software path is acceptable. StarTech.com's support documentation notes that DisplayPort MST hubs do not provide multiple extended displays on Intel- and NVIDIA-GPU Macs, where the monitors mirror instead. Thunderbolt or USB4 is not the only route, but check the dock's actual display matrix and the host's limits.

## Related Guides

- USB-C vs Thunderbolt vs USB4 — planned companion guide, publishes with this series (`/guides/usb-c-vs-thunderbolt-vs-usb4/`).
- how to choose a USB-C cable — planned companion guide, publishes with this series (`/guides/how-to-choose-a-usb-c-cable/`).
- DisplayLink vs native USB-C display output — planned companion guide, publishes with this series (`/guides/displaylink-vs-native-usb-c-display-output/`).
- dual monitor dock compatibility — planned companion guide, publishes with this series (`/guides/dual-monitor-dock-compatibility/`).
- [best USB-C docks for MacBook](/reviews/best-usbc-dock-macbook/) — existing ToolStep guide.
- [best docking stations](/best/best-docking-station/) — existing ToolStep guide.
- [best USB-C hubs for MacBook](/reviews/best-usb-c-hub-macbook/) — existing ToolStep guide.

## Sources and References

- CalDigit, [TS5 Thunderbolt 5 Dock](https://www.caldigit.com/thunderbolt-5-dock/)
- Intel, [Thunderbolt Technology overview](https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html)
- USB Implementers Forum, [USB4](https://www.usb.org/usb4)
- StarTech.com, [KVM Switches and Accessories](https://www.startech.com/en-us/kvm-switches-accessories)
- VESA, [The magic of DisplayPort MST: How to daisy-chain multiple monitors from a single cable](https://www.displayport.org/news/the-magic-of-displayport-mst-how-to-daisy-chain-multiple-monitors-from-a-single-cable)
- VESA, [DisplayPort: Multi-Stream Transport and DisplayPort overview](https://displayport.org/)
- Apple Support, [Connect displays to your Mac](https://support.apple.com/en-us/HT202780)
- StarTech.com, [Does a DisplayPort MST hub work with macOS for multiple extended displays on a Mac?](https://www.startech.com/en-us/pages/faq/mst-hubs-mac-osx-support)
