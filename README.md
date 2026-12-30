# Last Mile

**The best shortcut across Main Street is above the traffic.**

You’re Joe, a bike courier in the coastal city of Breakwater. Pick up a delivery, check the address on your phone and choose your route. Ride through Downtown, follow the waterfront or leave your bike at the deli and wall-jump onto the roof.

[**Watch the trailer · 1:12**](Last-Mile-Trailer.mp4) · [English captions](Last-Mile-Trailer.vtt) · [**Download for Windows**](#download-for-windows-x64) · [Controls](#controls)

[![Watch the Last Mile trailer. The sun sets over Breakwater’s skyline and the open sea.](assets/poster.jpg)](Last-Mile-Trailer.mp4)

## Download for Windows x64

**Download all three ZIPs** (4.75 GB total). You’ll need DirectX 12 and 10 GB of free space for the downloads and the 4.91 GB game.

[**Part 1** (1.72 GB)](https://github.com/jacobds/LastMile-Site/releases/download/windows-preview-1/Last-Mile-Windows-x64-Preview-1-Part-1.zip) · [**Part 2** (1.55 GB)](https://github.com/jacobds/LastMile-Site/releases/download/windows-preview-1/Last-Mile-Windows-x64-Preview-1-Part-2.zip) · [**Part 3** (1.47 GB)](https://github.com/jacobds/LastMile-Site/releases/download/windows-preview-1/Last-Mile-Windows-x64-Preview-1-Part-3.zip)

[Release notes](https://github.com/jacobds/LastMile-Site/releases/tag/windows-preview-1) · [SHA-256 checksums](https://github.com/jacobds/LastMile-Site/releases/download/windows-preview-1/SHA256SUMS.txt)

Last Mile is free to play. By playing, you agree to the [game license](https://github.com/jacobds/LastMile-Site/blob/main/Preview%20Terms.txt).

<details>
<summary>Verify the three downloads with SHA-256</summary>

The executable is unsigned. Open PowerShell in the folder containing the ZIPs. Run the command below and compare the hash for each file with its matching part.

```powershell
Get-FileHash .\Last-Mile-Windows-x64-Preview-1-Part-*.zip -Algorithm SHA256 | Format-List Path, Hash
```

**Part 1**

`D52DCA331C580045785CC64848D260B28B9CB841258EE5875BA6F622F8B56E0F`

**Part 2**

`9ED604154BD39F8C747D02491D7A68B915CCBA486FF4CD6B38E5C84952336E08`

**Part 3**

`2992491F10D613EF5BFA1ADF59E16FD41D6BF8AD95064A3FFF9BDE14C369F5C1`

</details>

## Take the long way

The first time you cross town, you’ll probably follow the directions on your phone. The next time, you might remember the stairs to the elevated park, the narrow lane between the workshops in The Yards or that wooden bridge you rode under three deliveries ago.

| [![Towers above the avenue in Downtown](assets/city.jpg)](assets/city.jpg) | [![Joe running above Main Street](assets/rooftops.jpg)](assets/rooftops.jpg) | [![Joe trying to catch Mara on the freight bridge](assets/ride.jpg)](assets/ride.jpg) |
| --- | --- | --- |
| **Explore Breakwater** | **Run the rooftops** | **Keep up with Mara** |
| Pick a spot on Streetwise and ride from the beach to campus. Stop at Beacon Park for the view. | Kick off opposite walls, catch a ledge and pull yourself up. Chain the climbs together and beat your best time. | Follow Mara onto the freight bridge. When the next checkpoint comes into view, see if you can get there first. |

And when the last order’s delivered? The whole city is still yours to explore.

## Start playing

1. Right-click each ZIP and choose **Extract All**. Set the **same destination** for all three, such as `C:\Games`. Each ZIP adds different files to the same **Last Mile** folder.
2. Open `C:\Games\Last Mile` and run **LastMile.exe**. Keep the **Engine** and **LastMile** folders beside the launcher.
3. Choose **New Game**. You’ll start in Joe’s apartment on Main Street. Press **Tab**, open **DropHop** and accept the Coast Cycle job. Streetwise will show you the exit. Your bike is downstairs in the alley.

If Windows reports a missing Visual C++ runtime, run `Engine\Extras\Redist\en-us\vc_redist.x64.exe` from the extracted folder and try again.

## Controls

| Action | Keyboard and mouse |
| --- | --- |
| Move or ride | `W` `A` `S` `D` |
| Interact, mount or dismount | `E` |
| Jump, vault or climb | `Space`. Tap again near a wall to kick off. |
| Look for parkour grips on foot | `F` |
| Open Streetwise | `M` |
| Open the phone | `Tab` |
| Save and quit | `Alt` + `F4`, then choose **Save and Quit**, pick a slot and confirm. |

[Report a bug or share feedback](https://github.com/jacobds/LastMile-Site/issues). Include where you were in Breakwater, what you tried and what happened.

## Credits

All game programming was done with **[OpenAI Codex](https://openai.com/codex/)**.

- **Art and engine** · Built with Unreal Engine 5.9. The startup artwork and some shop interiors use AI-generated imagery.
- **Sound** · OpenAI Sound generated the voices, music and sound effects.

See the [game credits](Credits.txt) for the artists and tools behind Breakwater. Part 1 includes the third-party licenses.
