# Filo 1.2.0

Filo is a Windows x64 CLAP effect for mono and stereo tracks. The clipper trims individual peaks first. The stereo-linked limiter then applies a shared gain envelope to both channels. Each stage has an independent Active switch. Both bypassed stages pass the dry signal with latency compensation handled by the host.

## Controls

| Stage | Controls |
| --- | --- |
| Clipper | In Gain −12 to +18 dB, Knee 0–12 dB, Out Gain −18 to +12 dB, Clip Threshold −18 to 0 dB |
| Limiter | Threshold −24 to 0 dB, Ceiling −18 to 0 dB, Release 1–100 dB/s |
| Constant gain | Couples Threshold and Ceiling edits in the editor, preserving their difference within their ranges. Host automation sets each parameter independently. |

Click Character next to CLIPPER to cycle between Classic, Hybrid and Transparent. Classic keeps the original curve. Hybrid combines linked lookahead with the adjustable knee. Transparent applies full linked lookahead and a hard safety clamp, so Knee only affects Classic and Hybrid. Hybrid and Transparent always run at 8x. The locked Knee dial shows Disabled with the reason (Transparent or Clipper off). Its value is retained. Switching back to Classic recalls your Quality setting.

In Classic use Quality in the header to cycle between 1x, 8x (default), 2x and 4x. Higher oversampling can reduce aliasing at increased CPU cost. All modes report the same latency at a given rate, even in bypass. At 44.1/48/88.2/96/176.4/192 kHz the respective delays are 288/288/298/306/388/404 samples. Intersample peaks may exceed the ceiling.

## Changelog

### 1.2.0

- Added Character as parameter 11. Projects saved with 1.0.5 and 1.1.0 open in Classic. Keep a project backup before saving in 1.2.0.
- Hybrid and Transparent use approximately 1.02 ms of lookahead at the six tested rates. New paths warm up before a 5 ms crossfade. Expect higher CPU load during transitions.
- At 44.1 kHz each new mode has its own FIR65 response. Higher tested rates use FIR49.

### 1.1.0

- Added oversampling, lookahead and adaptive CPU dispatch from RC2. The reported tail is 512 samples.
- Added Quality as parameter 10 with sample-offset automation. The original ten controls retain their IDs and block-rate automation.
- Kept the original Filo CLAP identity. Sessions saved with 1.0.5 restore all ten settings with Quality at 8x. Expect changes in sound, CPU load and timing compared with 1.0.5.

## Output loudness

Output LUFS-I measures integrated loudness after both stages while the host transport is playing. The clock counts measured playback, including silence and repeated loops. Stop pauses the measurement and Play resumes it. Reset clears the reading and the clock. An empty reading means no complete 400 ms block has passed the absolute gate. For a whole-song reading, reset and play the entire song once.

The meter uses K-weighted mono or stereo power, overlapping 400 ms blocks, an absolute gate at -70 LUFS and a relative gate 10 LU below the absolute-gated mean. Measurement continues with the editor closed or the analyzer held. Offline renders are excluded. Measurement history belongs to the running instance.

## Analyzer

Spectrum opens live and compares input and output for the selected stage. The lower trace shows the change in dB including stage gain. Stereo channels are combined in power. The 4096-sample Hann window spans about 85 ms at 48 kHz. At peak shows the spectral change at the strongest recent reduction of the selected stage (120 ms). The upper input and output curves stay live. When there is no eligible peak, the lower curve also follows the live signal. Hold freezes the display while processing continues. Levels and Reduction show six seconds of measured peaks and gain reduction. Use the scale arrows above each plot to narrow or widen its vertical range. Levels starts at -12 to +3 dBFS and Spectrum starts at -72 to +6 dBFS. Each offers five ranges with lower limits of -12, -24, -48, -72 and -96 dBFS. The three traces and matching peak readouts show input, post-clip and output levels. Values outside the selected range remain visible in the readouts. Depth in Reduction selects 0 to 1, 3, 6, 12, 24 or 48 dB. Change in Spectrum selects the same values on either side of zero. Both start at 6 dB. Each scale keeps its setting as you switch views, select a stage or hold the display within the same plugin instance. Both history views show peak readouts over the last 250 ms. Downward excursions from zero in Reduction indicate clipping depth or limiter gain reduction. FFTs run on the editor thread.

Drag a knob to change it or click its value to enter a number. Drag the corner to scale the editor. Artwork was created for Filo. The reference host is REAPER.
