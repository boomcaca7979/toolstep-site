# Monitor Resolution, PPI, and Scaling

> Last verified: December 23, 2026. Monitor specifications and operating-system display settings change often; the exact verified values and official sources live in this draft's fact-audit register.

![Diagram relating monitor resolution, panel size, PPI, viewing distance, and operating-system scaling.](drafts/assets/images/content-growth/16-ppi-scaling.svg)

Monitor shopping is full of numbers that look comparable but are not. Resolution tells you how many pixels a panel has. Pixel density, measured in pixels per inch (PPI), tells you how tightly they are packed, which is what your eyes read as sharpness. Scaling tells the operating system how large to draw text and interface elements on those pixels.

A 27-inch 4K monitor and a 27-inch 5K monitor are the same size, but one has about 163 PPI and the other about 218 PPI. A 32-inch 4K monitor has fewer pixels per inch than the 27-inch 4K, yet many people find it more comfortable because they sit farther from it. This guide gives you the formula, the numbers, and a way to choose a resolution that fits your desk and your eyes.

## Key Takeaways

- PPI = diagonal pixels ÷ diagonal inches.
- A 27-inch 4K monitor is about 163 PPI; a 27-inch 5K monitor is about 218 PPI.
- Viewing distance changes perceived sharpness; the distance ranges in this guide are empirical rules of thumb.
- Scaling changes workspace size; integer scaling maps pixels exactly, other scales resample.

## Table of Contents

- [Key Takeaways](#key-takeaways)
- [Resolution, panel size, and PPI](#resolution-panel-size-and-ppi)
- [PPI examples for common monitors](#ppi-examples-for-common-monitors)
- [Scaling: turning pixels into comfortable size](#scaling-turning-pixels-into-comfortable-size)
- [PPI, viewing distance, and the "retina" idea](#ppi-viewing-distance-and-the-retina-idea)
- [How resolution interacts with docks, cables, and refresh rate](#how-resolution-interacts-with-docks-cables-and-refresh-rate)
- [A worked example: choosing a monitor for a laptop](#a-worked-example-choosing-a-monitor-for-a-laptop)
- [Quick checklist](#quick-checklist)
- [Scenario: Comparing a 27-inch 4K and 5K monitor at a real desk](#scenario-comparing-a-27-inch-4k-and-5k-monitor-at-a-real-desk)
- [Frequently asked questions](#frequently-asked-questions)
- [Related Guides](#related-guides)

## Resolution, panel size, and PPI

**Resolution** is the pixel grid, such as 1920 × 1080 (Full HD), 2560 × 1440 (QHD), 3840 × 2160 (4K UHD), or 5120 × 2880 (5K). A monitor's native resolution is the grid it is built to display; anything else is scaled by the GPU or the monitor.

**PPI** is the diagonal resolution in pixels divided by the diagonal screen size in inches:

> PPI = √(width in pixels² + height in pixels²) ÷ diagonal in inches

Worked example for a 27-inch 4K monitor:

1. 3840² = 14,745,600 and 2160² = 4,665,600.
2. Sum = 19,411,200; square root ≈ 4405.8 pixels along the diagonal.
3. 4405.8 ÷ 27 ≈ 163 PPI.

Apple lists the 27-inch Studio Display, with a 5120 × 2880 panel, at 218 pixels per inch. Running the same formula gives 5874.4 ÷ 27 ≈ 217.6, which rounds to 218 — a useful check that the formula and the spec sheet agree.

## PPI examples for common monitors

The values below are calculated with the formula above; the Apple figure is from Apple's published specifications.

| Monitor size | Resolution | Diagonal in pixels | PPI (approx.) |
| --- | --- | --- | --- |
| 24-inch | 1920 × 1080 | 2202.9 | 92 |
| 24.5-inch | 1920 × 1080 | 2202.9 | 90 |
| 27-inch | 2560 × 1440 | 2937.2 | 109 |
| 27-inch | 3840 × 2160 | 4405.8 | 163 |
| 27-inch | 5120 × 2880 | 5874.4 | 218 (Apple: 218) |
| 32-inch | 3840 × 2160 | 4405.8 | 138 |
| 34-inch ultrawide | 3440 × 1440 | 3729.2 | 110 |

What those numbers mean in practice:

- **Around 90 to 110 PPI** is a common density for mainstream desktop monitors, as the examples above show. That is an observation about typical products, not a standard: text is readable at 100% scaling on Windows, but individual pixels can be visible up close.
- **Around 135 to 165 PPI** is a common "high density" desktop range, though the label is informal rather than a defined category. Text looks noticeably smoother, and 125% to 150% scaling on Windows is a common starting point so interface elements are not tiny.
- **High-density panels** are not defined by one universal PPI cutoff. Apple markets the 27-inch Studio Display at 218 PPI and calls it a Retina display, but Apple has used different pixel densities on different devices, and the Retina idea is about whether individual pixels are visible at a normal viewing distance — not a single threshold that applies to every screen. A 200% scaling mode draws the interface at half the panel's pixels in each direction on a 5K panel, which is an exact 2:1 mapping; on other panels the same idea may be approximated with non-integer scaling.

## Scaling: turning pixels into comfortable size

Scaling is a multiplier applied by the operating system. At 100%, one interface unit equals one pixel. At 150%, the interface is drawn 1.5 times larger, so the desktop fits fewer logical pixels:

| Panel | Native pixels | Scale | Effective workspace |
| --- | --- | --- | --- |
| 27-inch 4K | 3840 × 2160 | 100% | 3840 × 2160 |
| 27-inch 4K | 3840 × 2160 | 125% | 3072 × 1728 |
| 27-inch 4K | 3840 × 2160 | 150% | 2560 × 1440 |
| 32-inch 4K | 3840 × 2160 | 125% | 3072 × 1728 |
| 27-inch 5K | 5120 × 2880 | 200% | 2560 × 1440 |
| 24-inch 1080p | 1920 × 1080 | 100% | 1920 × 1080 |

The trade-off is straightforward: higher scaling makes text comfortable but reduces how much fits on screen. A 27-inch 4K at 150% gives the same workspace as a native 1440p monitor of the same size, with sharper text. A 27-inch 5K at 200% does the same with an exact 2:1 pixel mapping.

### Windows

Microsoft's [display guide](https://support.microsoft.com/en-us/windows/hardware/display-graphics/change-your-screen-resolution-and-layout-in-windows) points to **Settings > System > Display**. Under Scale & layout, choose **Scale** — usually the option marked (Recommended) — and under Display resolution choose the option marked (Recommended). If a resolution looks wrong or is missing, Microsoft notes that the graphics driver may need to be updated through Windows Update.

Windows also lets you mix scales per monitor, which is useful when a high-PPI laptop screen sits next to a lower-PPI desktop monitor. Expect some applications to look slightly different in size until they are restarted after a scale change.

### macOS

Apple's [guidance for connecting displays](https://support.apple.com/en-us/HT202780) says to open **System Settings > Displays** to change resolution, choose a refresh rate, and arrange displays, and notes that some settings for non-Apple displays are available only through the monitor's own menu.

macOS presents scaled modes as "looks like" resolutions rather than percentages. On a 27-inch 5K panel, the default 2560 × 1440 setting is an exact 2:1 match. On a 27-inch 4K panel, the default "looks like 2560 × 1440" setting is not an integer multiple of the panel, so the system renders and scales the image. It usually looks good, but if you compare it side by side with a native 5K display, the 5K is the sharper one.

## PPI, viewing distance, and the "retina" idea

Pixel density only matters relative to viewing distance. The angular size of a pixel shrinks as you move away from the screen, which is why a 32-inch 4K monitor at 138 PPI can look crisp on a deep desk while a 27-inch 1440p monitor at 109 PPI looks soft at the same distance. Apple's Retina displays are built around the same idea: at a typical viewing distance, the pixels are small enough that the eye does not resolve them individually. Apple's own products use different densities (the 27-inch Studio Display is 218 PPI, while other Apple devices are higher or lower), so "Retina-class" is not a universal 200 PPI test ([Apple](https://www.apple.com/studio-display/specs/)).

The ranges below are practical rules of thumb from desktop experience, not standards or clinical limits. Your eyesight, the content (small text versus video), and the distance you actually sit all shift the result:

- **About 24 to 27 inches away:** 200+ PPI is generally preferred for sharp text; 135 to 165 PPI is acceptable to many people, but pixel structure may be noticeable up close.
- **About 27 to 32 inches away:** 135 to 165 PPI is a comfortable range for most desk work.
- **Beyond about 32 inches:** 110 to 140 PPI is often sufficient, and the extra screen area matters more than raw density.

Treat these ranges as empirical reference points: try a monitor at your real desk distance before treating a PPI number as decisive.

## How resolution interacts with docks, cables, and refresh rate

Higher resolution is not free. Every pixel must be sent over the display link, and the total scales with resolution, refresh rate, and colour depth. As a rough guide, 4K at 60Hz consumes around 12 to 13 Gbps of DisplayPort bandwidth, so dual 4K at 60Hz roughly doubles that, and 4K at 120Hz or 144Hz needs more still.

That is why dock compatibility tables are full of caveats. [CalDigit's TS5 display matrix](https://www.caldigit.com/thunderbolt-5-dock/), for example, lists single displays up to 8K at 60Hz on capable hosts, says dual 5K requires Thunderbolt 4 displays or an Apple Studio Display, notes that 6K and 8K require DSC, and limits M1 to M4 Macs to 4K at 60Hz over the dock's HDMI 2.0b port. [Intel](https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html) states that Thunderbolt 5 provides 80 Gbps bidirectional bandwidth, Bandwidth Boost up to 120 Gbps for video-intensive use, and support for dual 8K displays.

Before choosing a resolution, check three limits together:

1. **The monitor's native resolution and input version.** An HDMI 2.0b port may not carry 4K at high refresh rates even if the panel supports them.
2. **The dock's per-display maximum.** A dock rated for dual 4K may only reach that at 60Hz, or only with DSC.
3. **The host's display limit.** Apple states that the number of external displays a Mac supports depends on the model and on each display's resolution and refresh rate.

## A worked example: choosing a monitor for a laptop

Suppose you have a MacBook with a single Thunderbolt port and want one large external display for documents and spreadsheets.

1. **Pick the size first** based on desk depth: 27 inches for a typical desk, 32 inches if the monitor sits farther back.
2. **Target a density.** For 27 inches, 4K gives 163 PPI and 5K gives 218 PPI. For 32 inches, 4K gives 138 PPI.
3. **Choose the scale.** On a 27-inch 4K, 150% on Windows or "looks like 2560 × 1440" on macOS gives a comfortable workspace. On a 27-inch 5K, 200% gives the same workspace with exact pixel doubling.
4. **Check the link.** Confirm the dock or cable supports the resolution and refresh rate you want. For dual displays, read the dock's display matrix first.
5. **Adjust for distance.** If text feels small, raise scaling rather than moving the monitor closer; if it feels large, lower scaling one step.

## Quick checklist

- Resolution is the pixel grid; PPI is the pixel grid divided by the diagonal; scaling is how large the OS draws things.
- PPI = √(width² + height²) ÷ diagonal.
- PPI ranges such as 90–110 and 135–165 are practical reference points from common monitor sizes, not industry or medical standards; higher densities help most when you sit close. "Retina" is a viewing-distance idea, not a single PPI cutoff.
- Prefer scaling that divides the native resolution evenly when you can — 200% on a 5K panel, 100% on a 24-inch 1080p panel.
- Use the recommended scale and resolution settings in Windows and macOS as the starting point.
- Higher resolution and refresh rates consume more bandwidth; check the monitor input, dock, cable, and host before buying.

## Scenario: Comparing a 27-inch 4K and 5K monitor at a real desk

A buyer compares a 27-inch 4K at 163 PPI with a 27-inch 5K at 218 PPI on a desk about 28 inches deep. They try 150% scaling on the 4K and judge text at their real distance before paying the 5K premium.

## Frequently asked questions

### How do I calculate a monitor's PPI?

Divide the diagonal resolution in pixels by the diagonal screen size in inches. For example, a 27-inch 4K monitor has a diagonal of about 4405.8 pixels, so 4405.8 divided by 27 gives about 163 PPI.

### Is a 27-inch 4K monitor sharp enough for text?

For many people, yes: at about 163 PPI it is noticeably sharper than a 27-inch 1440p monitor at about 109 PPI. Comfort still depends on viewing distance and scaling; use 150% scaling on Windows or a scaled "looks like 2560 x 1440" mode on macOS as a starting point, and judge the result at your real desk distance.

### Does scaling reduce image quality?

Scaling changes how large the interface is drawn. When the scale divides the native resolution evenly, such as 200% on a 5120 x 2880 panel, pixels map exactly. Other scales still look good on high-PPI panels but involve resampling. "Retina" is a viewing-distance idea, not a universal PPI threshold.

## Related Guides

- 60Hz vs 120Hz vs 144Hz monitors — planned companion guide, publishes with this series (`/guides/60hz-vs-120hz-vs-144hz-monitors/`).
- dual monitor dock compatibility — planned companion guide, publishes with this series (`/guides/dual-monitor-dock-compatibility/`).
- DisplayLink vs native USB-C display output — planned companion guide, publishes with this series (`/guides/displaylink-vs-native-usb-c-display-output/`).
- how to choose a USB-C cable — planned companion guide, publishes with this series (`/guides/how-to-choose-a-usb-c-cable/`).
- [best 4K monitors](/best/best-4k-monitor/) — existing ToolStep guide.
- [best monitor for MacBook](/best/best-monitor-for-macbook/) — existing ToolStep guide.
- [best monitors for work](/best/best-monitor-for-work/) — existing ToolStep guide.
- [external monitor setup](/guides/external-monitor-setup/) — existing ToolStep guide.

## Sources and References

- Apple, [Studio Display Technical Specifications](https://www.apple.com/studio-display/specs/)
- Apple Support, [Connect displays to your Mac](https://support.apple.com/en-us/HT202780)
- Microsoft Support, [Change your screen resolution and layout in Windows](https://support.microsoft.com/en-us/windows/hardware/display-graphics/change-your-screen-resolution-and-layout-in-windows)
- CalDigit, [TS5 Thunderbolt 5 Dock](https://www.caldigit.com/thunderbolt-5-dock/)
- Intel, [Thunderbolt Technology overview](https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html)
