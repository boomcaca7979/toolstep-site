# Mouse DPI vs Polling Rate vs Sensor

> Last verified: December 23, 2026. Mouse specifications and driver settings change often; the exact verified values and official sources live in this draft's fact-audit register.

![Diagram showing how mouse CPI/DPI, polling rate, sensor limits, OS pointer settings, and application sensitivity combine.](drafts/assets/images/content-growth/20-mouse-specs.svg)

Mouse specifications mix three different things. **DPI** (often used loosely for **CPI**, counts per inch) is the mouse's count resolution per inch of physical movement; how far the cursor moves on screen also depends on the operating system, display scaling, and the application. **Polling rate** is how often the mouse reports its position to the computer. **Sensor** is the tracking engine that measures movement in the first place, with its own limits for speed, acceleration, and accuracy.

A mouse can have a huge DPI number and a mediocre sensor, or an excellent sensor with a modest polling rate. This guide explains what each number measures, how they interact, and which ones actually matter for work and gaming.

## Key Takeaways

- DPI is commonly used as a synonym for CPI, the count resolution per inch; it is a sensitivity setting, not a quality score.
- Polling rate is report frequency; raising it from 1,000Hz to 8,000Hz changes reporting interval, not cursor speed.
- OS pointer speed, pointer acceleration, display scaling, and application sensitivity all change cursor movement.
- eDPI = DPI × in-game sensitivity; it is a within-game comparison, not a universal cross-game number.

## Table of Contents

- [Key Takeaways](#key-takeaways)
- [The three specs at a glance](#the-three-specs-at-a-glance)
- [DPI, CPI, and what the setting actually changes](#dpi-cpi-and-what-the-setting-actually-changes)
- [Polling rate: how often the mouse talks to the PC](#polling-rate-how-often-the-mouse-talks-to-the-pc)
- [Sensor: the part that measures movement](#sensor-the-part-that-measures-movement)
- [How the three interact](#how-the-three-interact)
- [Choosing by use](#choosing-by-use)
- [Setup checklist](#setup-checklist)
- [Scenario: Setting up an FPS player's mouse sensitivity](#scenario-setting-up-an-fps-player-s-mouse-sensitivity)
- [Frequently asked questions](#frequently-asked-questions)
- [Related Guides](#related-guides)

## The three specs at a glance

| Spec | What it measures | Unit | What it affects | Typical range |
| --- | --- | --- | --- | --- |
| DPI (CPI) | Count resolution per inch of mouse movement; marketed as DPI | Counts per inch (CPI) | Sensitivity; cursor travel also depends on OS and app settings | Vendor-advertised ranges vary; some gaming mice advertise up to 45,000 DPI. A DPI setting is a user choice, not a usage statistic |
| Polling rate | How often the mouse reports its position | Hz (reports per second) | Latency and smoothness of tracking | 125 Hz on older office mice; 1,000 Hz widely offered; up to 8,000 Hz on some gaming mice |
| Sensor | The tracking engine and its limits | IPS, G, % accuracy | Maximum tracking speed, acceleration, consistency | Varies by sensor model |

## DPI, CPI, and what the setting actually changes

DPI stands for dots per inch and originally described printing resolution. Mouse sensors measure **counts per inch (CPI)**: how many movement counts the sensor reports for one inch of physical travel. Many mouse vendors and games use "DPI" as a synonym for CPI, and this article keeps the common label while noting the distinction. [Microsoft's guidance](https://support.microsoft.com/en-us/surface/accessories/adjust-the-dpi-of-your-microsoft-adaptive-mouse) describes adjusting DPI as changing how far the cursor moves when the mouse moves.

The setting is a sensitivity multiplier, not a quality score. At 800 CPI/DPI, moving the mouse one inch produces 800 counts. How far the cursor moves on screen depends on the operating system's pointer speed setting, any pointer acceleration, the display scaling, and the application's own input handling. There is no universal 1 DPI = 1 screen pixel mapping: Microsoft documents the pointer speed slider and the Enhance pointer precision option, but does not publish a fixed counts-to-pixel conversion that holds across Windows versions, slider positions, acceleration settings, and display scaling. [Microsoft's mouse settings](https://support.microsoft.com/en-us/windows/hardware/input-devices/change-mouse-settings) covers those controls; treat any claimed exact 1:1 mapping as setup-specific rather than a Windows rule.

Five practical consequences follow:

1. **Higher DPI is not better.** A 45,000 DPI sensor can be set to 45,000 DPI, but that does not make it track more accurately. A high maximum mainly gives you a wider range of settings to choose from; pick the sensitivity that suits your desk, display, and application.
2. **In games, DPI combines with in-game sensitivity.** The common shorthand is eDPI = DPI × in-game sensitivity. A player at 800 DPI with 1.5 in-game sensitivity has an eDPI of 1,200. This formula is a game-specific shorthand: it compares sensitivity within the same game, with the same OS pointer settings and no acceleration, and it is not directly comparable across games with different sensitivity scales, zoom behaviour, or field of view.
3. **The operating system adds its own scaling.** Windows has a separate mouse pointer speed slider, and an Enhance pointer precision option that changes how the pointer responds at different speeds. Microsoft's mouse settings page points to Settings > Bluetooth & devices > Mouse for the pointer speed slider and to Additional mouse settings > Pointer Options for pointer behavior options. For consistent aim in games, a common starting point is to leave pointer speed in the middle and turn Enhance pointer precision off, because acceleration makes the same physical movement produce different cursor distances at different speeds.
4. **Applications can apply their own input sensitivity.** Games, design tools, remote-desktop clients, and browser apps may use raw input or apply their own scaling, so the same DPI can feel different in two applications.
5. **Display scaling changes the on-screen result.** At 150% scaling the operating system draws more logical pixels per physical pixel, so cursor travel measured in physical pixels is not the same as at 100%.

Many gaming mice also have on-board DPI buttons and profiles. Check the manual for the default stages and how to change them; the DPI button is a convenience, not a measure of sensor quality.

## Polling rate: how often the mouse talks to the PC

Polling rate is the number of times per second the mouse sends a position report to the computer, measured in hertz. At 1,000 Hz, the mouse reports every 1 millisecond. At 8,000 Hz, it reports every 0.125 milliseconds.

Why it matters:

- **Lower latency.** More frequent reports mean the computer sees your movement sooner. Razer states that its DeathAdder V4 Pro is capable of a true 8,000 Hz polling rate with 37% lower latency than the previous generation.
- **Smoother tracking at high refresh rates.** On a 120Hz or 144Hz monitor, more position reports per frame can make fast movement look smoother and more consistent.
- **Diminishing returns.** The step from 125 Hz to 1,000 Hz is large. The step from 1,000 Hz to 4,000 Hz or 8,000 Hz is much smaller and mostly matters to competitive players on high-refresh displays.

The costs are real too. High polling rates generate more USB traffic and can increase CPU load, and on wireless mice they typically reduce battery life. Not every mouse that advertises an 8,000 Hz mode reaches it with the included receiver or on every connection mode, so check whether the rate applies to wireless, wired, or both. For office work, 125 Hz to 1,000 Hz is more than enough.

## Sensor: the part that measures movement

The sensor is the optical or laser engine underneath the mouse. Its specifications describe the limits within which it can track accurately:

- **Maximum CPI/DPI:** the highest count resolution the sensor can report (marketed as DPI). Razer's Focus Pro 45K optical sensor gen-2 is listed with up to 45K DPI.
- **IPS (inches per second):** how fast the sensor can track before it loses accuracy. The same Razer sensor is rated at 900 IPS.
- **Acceleration (G):** how much acceleration the sensor can handle before tracking errors. The Razer sensor is rated at 85 G.
- **Resolution accuracy:** how closely the reported movement matches the real movement. Razer lists 99.8% resolution accuracy for this sensor.

These are ceilings, not everyday numbers. Very few people move a mouse at 900 inches per second or subject it to 85 G of acceleration, and a sensor with lower headline numbers can still feel flawless in normal use. What separates good sensors in practice is consistency: no smoothing or prediction artifacts, predictable lift-off distance, and reliable tracking on the surface you actually use. Two mice with the same sensor can also behave differently because of lens geometry, firmware, and feet friction.

## How the three interact

A simple way to keep them straight:

- **Sensor** answers "can the mouse measure this movement accurately?"
- **DPI** answers "how far should the cursor move for this much measured movement?"
- **Polling rate** answers "how often should the mouse tell the computer about it?"

A concrete example: a mouse with a 900 IPS sensor set to 1,600 DPI and 1,000 Hz polling reports its position every millisecond and produces 1,600 counts per inch of physical movement. The cursor distance that produces on screen depends on OS pointer speed, display scaling, and application sensitivity; there is no fixed pixel count you can assume across machines. Raising DPI to 3,200 doubles cursor speed without changing how accurately the sensor tracks. Raising polling to 8,000 Hz makes reports arrive eight times more often without changing cursor speed at all. The three settings are independent, which is why "high DPI" and "high polling rate" are not substitutes for each other.

## Choosing by use

The DPI ranges below are practical starting points from common desktop experience, not measured usage statistics or standards. Start in the range, then adjust to your desk, display, and application.

| Use | DPI starting point | Polling rate | Sensor priority |
| --- | --- | --- | --- |
| Office and browsing | 800 to 1,600 | 125 to 1,000 Hz | Reliable tracking, comfortable shape, battery life |
| Design and spreadsheets | 800 to 1,600 | 500 to 1,000 Hz | Precision at slow speeds, scroll wheel quality |
| Competitive FPS gaming | 400 to 1,600, tuned by eDPI | 1,000 Hz or higher, up to 8,000 Hz | No smoothing, predictable lift-off, consistent tracking |
| Casual gaming | 800 to 3,200 | 1,000 Hz | Good enough tracking, comfort |
| Laptop and travel | 800 to 1,600 | 125 to 1,000 Hz | Battery life, wireless stability, compact size |

## Setup checklist

1. Set DPI on the mouse or in its software, then adjust in-game sensitivity to reach the eDPI you want.
2. In Windows, check Settings > Bluetooth & devices > Mouse for pointer speed and Enhance pointer precision; turn acceleration off if you want consistent aim.
3. Set polling rate in the mouse software and confirm the receiver or cable supports it.
4. Use a mouse pad or surface the sensor tracks well; sensor ratings assume a suitable surface.
5. Ignore headline DPI and polling numbers unless they come with a sensor and firmware that track consistently.

## Scenario: Setting up an FPS player's mouse sensitivity

A competitive FPS player settles on 800 DPI and tunes in-game sensitivity to an eDPI of 1,200, turns off Windows Enhance pointer precision, and verifies the game uses raw input before adjusting polling rate.

## Frequently asked questions

### Is higher DPI better on a mouse?

No. DPI is commonly used as a synonym for CPI, the count resolution that sets how far the cursor moves per inch of mouse movement. Higher DPI means higher sensitivity, not better tracking. How far the cursor moves also depends on OS pointer speed, pointer acceleration, display scaling, and application sensitivity. Pick a DPI setting that fits your desk, display, and application, then tune in-game or app sensitivity from there.

### Does polling rate affect DPI?

No. Polling rate is how often the mouse reports its position, while DPI/CPI is the count resolution per inch of movement. Raising polling rate from 1,000 Hz to 8,000 Hz does not change cursor speed; it only makes reports arrive more often.

### What does the sensor specification mean?

The sensor is the tracking engine. Its ratings such as maximum CPI/DPI, IPS, acceleration in G, and resolution accuracy describe the limits within which it can track. In normal use, consistency and surface compatibility matter more than the headline maximums.

## Related Guides

- linear vs tactile vs clicky keyboard switches — planned companion guide, publishes with this series (`/guides/linear-vs-tactile-vs-clicky-keyboard-switches/`).
- mechanical keyboard sizes — planned companion guide, publishes with this series (`/guides/mechanical-keyboard-sizes/`).
- 60Hz vs 120Hz vs 144Hz monitors — planned companion guide, publishes with this series (`/guides/60hz-vs-120hz-vs-144hz-monitors/`).
- [best wireless mice for work](/reviews/best-wireless-mouse-work/) — existing ToolStep guide.
- [Razer DeathAdder V3 Pro review](/reviews/razer-deathadder-v3-pro-review/) — existing ToolStep guide.
- [Logitech MX Master 3S review](/reviews/logitech-mx-master-3s-review/) — existing ToolStep guide.
- [best gaming mice](/best/best-gaming-mouse/) — existing ToolStep guide.
- [best ergonomic mice](/best/best-ergonomic-mouse/) — existing ToolStep guide.

## Sources and References

- Microsoft Support, [Change mouse settings](https://support.microsoft.com/en-us/windows/hardware/input-devices/change-mouse-settings)
- Microsoft Support, [Adjust the DPI of your Microsoft Adaptive Mouse](https://support.microsoft.com/en-us/surface/accessories/adjust-the-dpi-of-your-microsoft-adaptive-mouse)
- Razer, [Razer DeathAdder V4 Pro](https://www.razer.com/gaming-mice/razer-deathadder-v4-pro)
