# Installing Filo on Windows x64

Close hosts that have Filo loaded. Extract the release ZIP and run Filo-1.0.5-Windows-x64-Setup.exe. The unsigned installer runs for the current user and suggests %LOCALAPPDATA%\Programs\Common\CLAP for Filo.clap. Select the CLAP directory scanned by your host. Documentation, licenses and the uninstaller default to %LOCALAPPDATA%\AudioPlugins\Filo.

Start REAPER, open the FX browser, search for Filo and insert the CLAP effect. If it does not appear, verify the selected CLAP search path and rescan. The editor uses OpenGL 2. To remove the plugin, close the host and uninstall Filo in Windows Settings.

The ZIP contains the installer, its SHA256 checksum and a payload manifest. Compare Get-FileHash output against the corresponding checksum before installation.
