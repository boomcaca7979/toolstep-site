# 60Hz vs 120Hz vs 144Hz Monitors

> Last verified: December 23, 2026. Monitor specifications, GPU capabilities, and OS refresh-rate settings change often; the exact verified values and official sources live in this draft's fact-audit register.

![Diagram distinguishing refresh rate, pixel response time, GPU frame rate, and end-to-end latency.](drafts/assets/images/content-growth/17-refresh-vs-latency.svg)

Refresh rate is the number of times per second a monitor updates the image, measured in hertz (Hz). A 60Hz monitor refreshes 60 times a second; a 120Hz monitor refreshes twice as often; a 144Hz monitor refreshes 144 times. Higher refresh rates make motion smoother and shorten the interval between display updates, but they do not by themselves fix pixel response blur or input latency. They also demand more bandwidth, more GPU work, and often more money.

The practical question is not "which number is biggest" but "which refresh rate fits the work I do, the display link I have, and the power budget I care about".

## Key Takeaways

- Refresh rate is updates per second; 60Hz to 120Hz is a large step, 120Hz to 144Hz a smaller one.
- Pixel response time, GPU frame rate, and end-to-end latency are separate from refresh rate.
- VRR matches display refresh to frame rate; Windows DRR requires VRR and at least 120Hz.
- High refresh at 4K needs much more bandwidth. Depending on colour format, that can mean a DisplayPort 2.x or HDMI 2.1 link, or Display Stream Compression (DSC) over a link where the host, dock, and monitor all support it, plus a capable cable.

## Table of Contents

- [Key Takeaways](#key-takeaways)
- [What refresh rate actually changes](#what-refresh-rate-actually-changes)
- [60Hz: still the baseline](#60hz-still-the-baseline)
- [120Hz: the comfortable middle](#120hz-the-comfortable-middle)
- [144Hz: for gaming first](#144hz-for-gaming-first)
- [Refresh rate vs response time vs frame rate vs latency](#refresh-rate-vs-response-time-vs-frame-rate-vs-latency)
- [Variable refresh rate and dynamic refresh rate](#variable-refresh-rate-and-dynamic-refresh-rate)
- [How to change the setting](#how-to-change-the-setting)
- [Bandwidth: why 144Hz often needs a better cable and dock](#bandwidth-why-144hz-often-needs-a-better-cable-and-dock)
- [Which refresh rate should you buy?](#which-refresh-rate-should-you-buy)
- [Practical checklist](#practical-checklist)
- [Scenario: Choosing a 4K 120Hz monitor for work or a 1440p 144Hz monitor for gaming](#scenario-choosing-a-4k-120hz-monitor-for-work-or-a-1440p-144hz-monitor-for-gaming)
- [Frequently asked questions](#frequently-asked-questions)
- [Related Guides](#related-guides)

## What refresh rate actually changes

| Refresh rate | Updates per second | Typical use | What you notice |
| --- | --- | --- | --- |
| 60Hz | 60 | Office work, video, general browsing | Standard smoothness; fine for documents and most video |
| 120Hz | 120 | Mixed work and play, laptops, tablets, consoles | Clearly smoother scrolling, cursor movement, and animation |
| 144Hz | 144 | Competitive gaming, high-refresh desktop monitors | Smoother than 120Hz, but the step is much smaller than 60 to 120 |

The jump from 60Hz to 120Hz doubles the number of frames shown each second. The jump from 120Hz to 144Hz adds only 20%, which is usually easier to notice in fast games than in desktop use. Beyond 144Hz, the gains keep shrinking for general work and matter mostly to competitive players.

Refresh rate is not the same as frame rate. The monitor refreshes at a fixed or variable rate, while the game or application produces frames at its own pace. When the two do not match, you see tearing, stutter, or judder unless variable refresh rate (VRR) is active.

## 60Hz: still the baseline

A 60Hz panel is the cheapest and most common option, and for spreadsheets, writing, code, and video it is entirely adequate. It is also the easiest to drive: a 4K 60Hz display needs far less bandwidth than the same resolution at 120Hz or 144Hz, so it works with more docks, cables, and integrated GPUs.

Its weakness is motion. Fast scrolling, dragging windows, and first-person games look less fluid, and the 16.7 ms between frames is long enough to be visible in fast content. For film and TV, 60Hz also handles 24 fps content imperfectly because 24 does not divide evenly into 60, which can produce judder in slow camera pans.

## 120Hz: the comfortable middle

120Hz is a common middle ground for people who want a smoother desktop without buying a gaming monitor. Scrolling and window animations feel more direct, and the cursor trails less. Many laptops, tablets, and phones now use 120Hz panels, and [Apple's ProMotion displays](https://support.apple.com/en-us/102297) adapt their refresh rate to the content.

120Hz is also friendly to video: 24, 30, and 60 fps all divide evenly into 120, so common content plays without pulldown judder. That is why [Apple's guidance](https://support.apple.com/en-us/102297) on choosing a refresh rate suggests selecting one that divides the content's frame rate — for example, 48Hz for 24 fps video when the display offers it.

The cost is bandwidth and power. A 4K 120Hz signal needs roughly twice the data of 4K 60Hz, and Microsoft [notes](https://support.microsoft.com/en-us/windows/hardware/display-graphics/change-the-refresh-rate-on-your-monitor-in-windows) that lowering the refresh rate can save battery on laptops. Adaptive refresh features such as Windows Dynamic Refresh Rate (DRR) and Apple's ProMotion exist to keep the smoothness when it helps and drop the rate when it does not.

## 144Hz: for gaming first

144Hz monitors are often aimed at gamers. The extra 24 updates per second over 120Hz make fast motion slightly clearer, and 144 divides evenly into 24, 48, and 72, which helps with some video content. For office work, the difference from 120Hz is subtle.

144Hz monitors are commonly 1080p or 1440p rather than 4K, because 4K at 144Hz needs substantially more bandwidth: typically a DisplayPort 2.x or HDMI 2.1 link, or DSC over a DisplayPort 1.4 link where the host, dock, and monitor all support it, plus a capable GPU. That makes 144Hz a reasonable choice for a 1440p gaming monitor and a poor fit for a docked 4K productivity setup unless every link in the chain supports the mode.

## Refresh rate vs response time vs frame rate vs latency

These four numbers are often mixed up:

| Term | What it describes | Unit | What it affects |
| --- | --- | --- | --- |
| Refresh rate | How often the monitor updates the whole image | Hz | Motion cadence and the maximum number of displayed frames per second |
| Pixel response time | How fast a pixel changes from one colour to another | ms (often grey-to-grey) | Ghosting or smearing behind moving objects; not the same as input lag |
| GPU frame rate | How many frames the game or application renders per second | fps | Smoothness and how well frames match the refresh rate |
| End-to-end latency | Time from an input to the result appearing on screen | ms | How responsive the system feels; includes rendering, compositing, scan-out, and display processing |

A 144Hz monitor can still look blurry if pixel response is slow. A fast GPU can produce 144 fps, but a 60Hz panel shows at most 60 frames per second. A high refresh rate does not guarantee low latency if the rest of the chain adds delay. VRR addresses the mismatch between frame rate and refresh rate; it does not fix pixel response or total latency. [Apple](https://support.apple.com/en-us/102297) · [Microsoft](https://support.microsoft.com/en-us/windows/hardware/display-graphics/change-the-refresh-rate-on-your-monitor-in-windows)

## Variable refresh rate and dynamic refresh rate

**VRR** lets the monitor match its refresh rate to the GPU's frame rate, reducing tearing and stutter. It matters most in games, where frame rates fluctuate.

**Windows Dynamic Refresh Rate (DRR)** switches between a higher and a lower refresh rate depending on what you are doing. Microsoft [states](https://support.microsoft.com/en-us/windows/hardware/display-graphics/change-the-refresh-rate-on-your-monitor-in-windows) that DRR requires a display that supports VRR and a refresh rate of at least 120Hz. Microsoft also warns that DRR can limit the maximum refresh rate in games that are not designed for VRR, and that turning DRR off is the fix if a game feels capped.

**Apple ProMotion** adapts the refresh rate on supported MacBook Pro and Apple displays. Apple's refresh-rate guide lists options including 120, 60, 59.94, 50, 48, 47.95Hz on supported MacBook Pro models and Apple displays, and notes that the Studio Display XDR supports an adaptive range of 47 to 120Hz.

## How to change the setting

**Windows 11:** Go to Settings > System > Display > Advanced display. The display information panel shows the current resolution and refresh rate and whether the display supports VRR. Choose a rate under Choose a refresh rate. Microsoft notes that rates not supported at the current resolution are marked with an asterisk, and selecting one changes the resolution to achieve that rate.

**macOS:** Open System Settings > Displays and choose the refresh rate for the display. Apple's guide notes that some non-Apple display settings are only available through the monitor's own menu.

## Bandwidth: why 144Hz often needs a better cable and dock

Higher refresh rates multiply bandwidth. As a rough guide, 4K at 60Hz uses around 12 to 13 Gbps of DisplayPort bandwidth; 4K at 120Hz roughly doubles that, and 4K at 144Hz needs more still, often with DSC.

That is why docks and cables matter. [Intel](https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html) states that Thunderbolt 5 provides 80 Gbps bidirectional bandwidth, Bandwidth Boost up to 120 Gbps for video-intensive use, and support for dual 8K displays. CalDigit's TS5 display matrix, by contrast, shows how host-dependent high-refresh and high-resolution modes are: single displays reach up to 8K 60Hz on capable hosts, 6K and 8K require DSC, and M1 to M4 Macs are limited to 4K 60Hz over the dock's HDMI 2.0b port.

If you plan to run a 4K 144Hz monitor through a dock, check four things before buying:

1. The monitor's input version (DisplayPort 2.x or HDMI 2.1) and whether it supports DSC.
2. The dock's maximum resolution and refresh rate per display, and how many displays share the bandwidth.
3. The cable's rating: Thunderbolt 4/5, USB4, or a certified DisplayPort cable rated for the mode.
4. The host GPU's output capability, including how many displays it can drive at that rate.

4K at 144Hz does not have a single required interface: the exact combination depends on bit depth and chroma subsampling, and the same panel may reach it over a faster link or over a lower-bandwidth link with DSC. Confirm the specific combination in the dock's matrix and the monitor's specification rather than assuming one standard name guarantees it.

## Which refresh rate should you buy?

| Your main use | Recommended refresh rate | Why |
| --- | --- | --- |
| Documents, spreadsheets, browsing, video calls | 60Hz | Sufficient, cheapest, easiest to drive through docks |
| Mixed work and casual gaming, laptop use | 120Hz (or adaptive 60 to 120Hz) | Noticeably smoother desktop with manageable bandwidth |
| Competitive gaming at 1080p or 1440p | 144Hz or higher | Fast motion clarity; pair with VRR and a capable GPU |
| Video editing and colour work | 60Hz at high resolution, or 120Hz with accurate colour | Resolution, colour accuracy, and panel uniformity matter more than refresh |
| Battery-first laptop use | 60Hz or adaptive refresh | Lower refresh saves power, and DRR can switch automatically |

## Practical checklist

- 60Hz to 120Hz is a big, obvious improvement; 120Hz to 144Hz is a small one for most tasks.
- 120Hz divides 24, 30, and 60 fps cleanly, which helps video playback.
- VRR helps games; Windows DRR needs VRR and at least 120Hz.
- Higher refresh rates need more bandwidth and power; check the monitor input, cable, dock, and GPU.
- Set the refresh rate explicitly in Windows Advanced display settings or macOS Displays, and confirm the monitor's own menu shows the same rate.

## Scenario: Choosing a 4K 120Hz monitor for work or a 1440p 144Hz monitor for gaming

A developer buys a 120Hz 4K monitor for smoother scrolling and checks that the dock supports 4K 120Hz with DSC. A competitive gamer instead prioritizes a 1440p 144Hz panel with VRR and low input latency.

## Frequently asked questions

### Is 144Hz noticeably better than 120Hz?

For most desktop work, the difference is small because 144Hz adds only 20% more updates than 120Hz. Competitive gamers may notice slightly clearer fast motion, but the jump from 60Hz to 120Hz is much larger.

### Does a higher refresh rate drain a laptop battery?

Yes. Microsoft notes that lowering the refresh rate can save battery on laptops, and Windows Dynamic Refresh Rate (DRR) switches between refresh rates automatically when the display supports VRR and at least 120Hz.

### Why can't my 4K monitor run 144Hz through my dock?

4K at 144Hz needs much more bandwidth than 4K at 60Hz. Depending on the colour format, it may need a DisplayPort 2.x or HDMI 2.1 link, or DSC over a DisplayPort 1.4 link where the host, dock, and monitor all support it. Check the monitor input and its DSC support, the dock's per-display maximum, the cable rating, and the host GPU output capability.

## Related Guides

- monitor resolution, PPI, and scaling — planned companion guide, publishes with this series (`/guides/monitor-resolution-ppi-and-scaling/`).
- dual monitor dock compatibility — planned companion guide, publishes with this series (`/guides/dual-monitor-dock-compatibility/`).
- DisplayLink vs native USB-C display output — planned companion guide, publishes with this series (`/guides/displaylink-vs-native-usb-c-display-output/`).
- USB-C vs Thunderbolt vs USB4 — planned companion guide, publishes with this series (`/guides/usb-c-vs-thunderbolt-vs-usb4/`).
- [best gaming monitors](/best/best-gaming-monitor/) — existing ToolStep guide.
- [best 4K monitors](/best/best-4k-monitor/) — existing ToolStep guide.
- [best monitors for work](/best/best-monitor-for-work/) — existing ToolStep guide.
- [external monitor setup](/guides/external-monitor-setup/) — existing ToolStep guide.

## Sources and References

- Apple Support, [Change the refresh rate on MacBook Pro or Apple displays](https://support.apple.com/en-us/102297)
- Apple Support, [Connect displays to your Mac](https://support.apple.com/en-us/HT202780)
- Microsoft Support, [Change the refresh rate on your monitor in Windows](https://support.microsoft.com/en-us/windows/hardware/display-graphics/change-the-refresh-rate-on-your-monitor-in-windows)
- CalDigit, [TS5 Thunderbolt 5 Dock](https://www.caldigit.com/thunderbolt-5-dock/)
- Intel, [Thunderbolt Technology overview](https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html)
