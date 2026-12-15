# CandaceCalc: Google Play release guide

Everything needed to publish CandaceCalc on Google Play: how the process works, the copy to paste, and the answers to Play Console's declaration forms.

## How Google Play publishing works

Google Play has one big difference from Apple: a **new personal developer account must run a closed test with at least 12 testers, opted in for 14 days in a row, before it can publish to the public**. This applies to personal accounts created after November 13, 2023. Plan for about three weeks from first upload to launch.

| # | Step | Where | Time |
|---|---|---|---|
| 1 | Create a Google Play developer account ($25 one-time), verify your identity | play.google.com/console | 1–3 days |
| 2 | Create the app and fill in the store listing and App content forms | Play Console | 1 hour |
| 3 | Build the Android app bundle (.aab) | `npx eas-cli@latest build --platform android --profile production` | 20–40 min |
| 4 | Upload it to **Internal testing**, install it on an Android phone, check it | Play Console → Test and release | same day |
| 5 | Promote it to **Closed testing**, invite 12+ testers, keep them opted in 14 days | Play Console | 14 days |
| 6 | **Apply for production** (short questionnaire about the test) | Play Console → Dashboard | up to ~7 days |
| 7 | Create the **Production** release and submit | Play Console | review: hours to a few days |

## Before your first build

- `app.json` now has `"android": { "package": "com.glassandwater.candacecalc" }`. **The package name is permanent** once the first upload reaches Play, so confirm it before you build.
- The Android icon layers in `assets/` are replaced with CandaceCalc artwork (they were Expo's light-blue placeholders), and the icon background color is set to the desk brown.

## Uploading the build

Simplest for the first release: download the `.aab` from the link EAS prints when the build finishes, then in Play Console go to **Test and release → Testing → Internal testing → Create new release** and drag it in.

To automate later uploads with `eas submit --platform android`, create a Google service account key (guide: expo.fyi/creating-google-service-account) and add it under your project's **Credentials → Android** on expo.dev.

## Main store listing

| Field | Value | Limit |
|---|---|---|
| App name | CandaceCalc: Tape Calculator | 28 / 30 |
| Short description | A retro printing calculator. Every sum prints on a paper tape you can scroll. | 77 / 80 |
| App icon | `docs/play-store/play-icon-512.png` (512 × 512) | |
| Feature graphic | `docs/play-store/feature-graphic-1024x500.png` (1024 × 500) | |
| Phone screenshots | `docs/play-store/screenshots/` 1-tape, 2-tear, 3-dark, 4-settings (1080 × 1920) | 2–8 |
| Tablet screenshots | Skip | optional |

### Full description (4,000 max)

CandaceCalc is a calculator built like the printing calculators that sat on office desks in the 1980s. Every calculation prints onto a paper tape, so you can always see what you added, what you subtracted, and what it came to.

BIG, CLEAR, EASY TO READ
• Large keys you can press without hunting
• A bright amber display that's easy to read at a glance
• Results shown to the cent, so totals look like money

A TAPE THAT REMEMBERS
• Each calculation prints with the date and time, and how long ago it was
• Scroll back through your tape to find an earlier total
• Keep history for 30, 60 or 90 days. Older entries clear themselves

FIX MISTAKES THE OLD-FASHIONED WAY
• Pressed the wrong number? AC tears it off the tape and the total keeps going
• Press = again to reprint a result
• Undo your last step

MAKE IT YOURS
• Light beige or dark charcoal calculator
• Put the paper in the center, or to the left or right
• Key clicks and printer sounds, or silence
• Show or hide dates on the tape

PRIVATE BY DESIGN
Your calculations stay on your phone. CandaceCalc doesn't collect, track or share any data. No account, no ads.

Good for balancing a checkbook, adding up receipts, splitting a bill, or any time you want to see your work.

## Store settings

| Field | Value |
|---|---|
| App or game | App |
| Free or paid | Free (can't be changed to paid later) |
| Category | Tools |
| Tags | Calculator, plus up to four more Play suggests that fit |
| Email (shown publicly) | vancito12@hotmail.com |
| Website | https://glassandwater.com |
| Phone | leave blank |

## App content (Policy → App content)

| Form | Answer |
|---|---|
| Privacy policy | https://glassandwater.com/candacecalc/privacy/ |
| Ads | No, my app does not contain ads |
| App access | All functionality is available without any access restrictions |
| Content rating | Pick the utility/productivity category (or the closest "other" option), answer No to every question → rated Everyone / PEGI 3 |
| Target audience | 18 and over (choosing under-13 ages adds Families policy requirements a calculator doesn't need) |
| Data safety | Does your app collect or share any required user data types? **No**. Result: "No data collected", "No data shared" |
| Advertising ID | No, my app doesn't use advertising ID |
| Government app | No |
| Financial features | My app doesn't provide any financial features |
| Health | My app doesn't have any health features |
| News app | No |

## Closed test (the 14-day requirement)

- Testers need a Google account (Gmail) and an Android phone.
- Create a tester **email list** in Play Console, add 12 or more addresses (invite 15–20 so a few drop-outs don't reset you), and share the opt-in link.
- Each tester taps the link, chooses **Become a tester**, then installs from the Play Store. They must **stay opted in for 14 consecutive days**; uninstalling is fine, opting out restarts their count.
- Collect a little feedback (a message or form), because the production application asks how testers used the app and what you changed.

## Production application answers (draft)

- **Recruiting testers:** friends and family, mostly older adults who wanted a simple calculator with a visible history.
- **How testers used it:** everyday sums (receipts, tips, splitting bills); checked that history, the tape tear on AC, settings and sounds worked across phones.
- **Value to users:** a large-key calculator that keeps a readable paper-tape record of every calculation, stored only on the device.
- **Expected installs in year one:** 1,000–10,000 (choose what feels right).
- **Changes from testing:** fill in with whatever you fix during the test.
