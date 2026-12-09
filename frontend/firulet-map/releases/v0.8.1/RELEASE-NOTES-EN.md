# FIRULET MAP 0.8.1 - Windows x64

Windows packages accepted, including installation and upgrade, and public downloads verified on 9 December 2026.

- Editing notes at horizontal time zoom preserves the visible time region.
- Note tooltips interfere less with small notes and editing gestures.
- Guitar-roll dragging preserves a multiple-note selection when moving strings.
- Initial string suggestions favor keeping the hand in a nearby fretboard area.
  Existing stored string assignments remain unchanged when opening a project.
- Windows MIDI drag runs in an isolated helper process. A native handoff failure
  reports an error while the editor retains the document and Undo history.
  Full export, Use range and Esc cancellation were accepted on 0.8.1-dev.4.

The exact cause of the historical intermittent native crash remains unproven.
Controlled native-crash tests verify containment; they do not reproduce that
historical crash. This release does not claim that every external target succeeds.

Extract the full portable ZIP before running FiruletMap.Desktop.exe. For the
installer, close the app and run setup with administrator access. Both include
private .NET/Python runtimes and ES/EN guides. App and setup remain unsigned.
Package startup/runtime checks do not replace human installation/upgrade testing.

Retain your .firulet documents and their original WAV files. Existing schema 2
compatibility and the monophonic, approximate analysis scope remain unchanged.
