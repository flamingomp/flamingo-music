# Flamingo for iOS · Source and framework replacement

Use the release identified by `build.txt`. Download the files next to
`SHA256SUMS` and run `shasum -a 256 -c SHA256SUMS`. See the individual
notices for copyright and license terms. You may modify Flamingo for your
own use and reverse engineer it to debug modifications to the LGPL libraries.

## Rebuild

Use macOS and Xcode with the matching iPhoneOS SDK, arm64, Release.
Keep the exported ABI, framework names, Swift modules and install names
compatible. The app imports the symbols in `imports.txt` from the indicated
dynamic frameworks. Exact Swift ABI compatibility also requires matching
type layouts and calling conventions.

* Extract FFmpegAudio.tar.xz. From FFmpegAudio-9.1 run
  `python3 scripts/build-ffmpeg-audio.py --slice ios-arm64`. The result is
  `DerivedData/FFmpegAudio/n9.1/ios-arm64/FFmpegAudio.framework`.
  Configuration snapshots use `${SOURCE_ROOT}` for the build root.
  The archive includes the unmodified FFmpeg tree, LGPL adapter, public
  header, original build headers, build flags and scripts.
* Extract AMSMB2.tar.xz. Open AMSMB2/Package.swift in Xcode. The libsmb2
  client is included under Dependencies/libsmb2. Use the dependency
  revisions in build.txt. Build the AMSMB2 scheme for Any iOS Device
  with Release selected. Use the resulting AMSMB2.framework, including
  its libsmb2 exports. Do not link another copy into the application.
* TagLibSwift.tar.xz preserves the exact Swift package, its TagLib and
  utfcpp submodules and the flattened headers used for compilation.
  UpstreamNotices contains TagLib's headers from commit
  0d3932b5aa59e54aa70b03fac2a8efc6f0fc1a94 with the supplemental MPL
  notices. The code from the header guards onward matches the compiled
  headers. TagLib is statically linked under the terms in taglibswift.txt.

## Replace a framework in a development copy

A device installation from the App Store cannot be edited in place.
These steps require a copy you can lawfully sign and install, your own
Apple development identity and matching provisioning profiles.
Flamingo does not provide an IPA, a re-signable app, application object
files, proprietary application code or signing credentials. These steps
describe framework compatibility and do not authorize redistribution of
the application.

1. Work on a copy. Check the new framework with
   `xcrun otool -D <binary>` and `xcrun nm -gjU <binary>` against
   imports.txt. Replace the matching bundle under the app's Frameworks
   directory. Preserve the framework's Info.plist and executable name.
2. Use your development team, app identifiers, App Group and entitlements
   authorized by your profiles. Sign the embedded frameworks, extensions
   and other nested code before signing their containing app. Verify the
   signed bundle with `codesign --verify --deep --strict <app>`.
3. Install your development build on a provisioned device. Check an
   affected function, for example local TTA playback and seek for
   FFmpegAudio or encrypted SMB directory browsing and streaming for
   AMSMB2. Confirm the behavior of your modification.
