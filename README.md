# Basketball film analysis

**Did the other team move the ball faster, or just keep it longer?** In one game, both teams had 43 reviewed half-court possessions. Team B made 219 passes to Team A’s 122. Once I accounted for frontcourt time, the gap shrank to about **2.8 versus 2.6 passes every ten seconds**.

![Two teams compared by total passes, passes per possession and passes per ten seconds](docs/preview.png)

## Try the example

Download the repository and open `index.html` in a browser. No installation, uploads or network access are needed. Move the slider to explore a second question about getting into the paint. Four reassigned trips produce a modeled gain of 4.6 points.

## How I checked the film

I built an AI-assisted film review workflow for my basketball team. I tagged plays manually, checked disagreements with the video, and used Hudl shot results in a two-game report for my coach. This example uses the reviewed half-court comparison from one game.

- Time starts when the offense crosses half court with control. Fast breaks are excluded.
- Completed passes include handoffs and exclude inbound passes.
- A paint touch requires ball control with a foot in the lane. An offensive rebound by itself does not count.

## How the calculations work

The [analysis module](src/analysis.js) divides passes by possession count and then adjusts for average frontcourt seconds. For Team A that gives `122 / 43 × 10 / 11.0 ≈ 2.58`. The original time averages are rounded, so the displayed rates are approximate.

Team A scored 32 points on 23 trips with a paint touch and 5 points on 20 trips without one. The slider moves trips between those groups while keeping both scoring rates fixed. Each change adds `32/23 − 5/20` modeled points. This is a sensitivity check. The sample cannot establish that a paint touch caused more scoring.

## Scope and tests

This repository contains the reporting example. The full video-processing workflow, footage, individual player records and private team links stay outside it. I used AI assistance for development. The standalone demo and tests were prepared with AI from the original team report.

Run `node --test tests/analysis.test.js` with Node.js 20 or later. The [tests](tests/analysis.test.js) check the published rates, invalid inputs and scenario limits. These checks cover the math only. Measuring detection accuracy would require independently tagged footage from another game.
