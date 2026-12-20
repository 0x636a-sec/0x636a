# XBook type system

Self-hosted, unmodified WOFF2 font files. No third-party font requests or runtime
font packages. Only the regular Inter variable face is preloaded; the browser
loads the other faces as required.

| Role | Upstream project | Weight/style |
|---|---|---|
| Body | [Inter](https://github.com/rsms/inter) | Variable 100–900, upright and italic |
| Headings | [Space Grotesk](https://github.com/floriankarsten/space-grotesk) | Variable 300–700, upright |
| Code and labels | [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) | 400 and 700, upright and italic |

Upstream paths and exact Git blob hashes:

| File | Upstream path | Git blob SHA |
|---|---|---|
| inter-variable.woff2 | docs/font-files/InterVariable.woff2 | 5a8d3e72ad7ffb62af3b146e1b1f54ab5813a212 |
| inter-variable-italic.woff2 | docs/font-files/InterVariable-Italic.woff2 | b3530f3f5269165314114a9e1c2f129e20fddcbd |
| space-grotesk-variable.woff2 | fonts/woff2/SpaceGrotesk[wght].woff2 | 0c4d65824309f9107f096fb4421e14782cb3ec81 |
| jetbrains-mono-regular.woff2 | fonts/webfonts/JetBrainsMono-Regular.woff2 | 66c54672c787c0756adf28d5823b4944009a8701 |
| jetbrains-mono-bold.woff2 | fonts/webfonts/JetBrainsMono-Bold.woff2 | 81c5a219dca74dfdc032d91bfd8328aa0350db2f |
| jetbrains-mono-italic.woff2 | fonts/webfonts/JetBrainsMono-Italic.woff2 | 4103d391055d39aed99632c90fac9a354e8ef0d3 |
| jetbrains-mono-bold-italic.woff2 | fonts/webfonts/JetBrainsMono-BoldItalic.woff2 | c41e86c206a0a4cbec5b107856a8f80e87375dc8 |

The accompanying license files are from the respective upstream projects.
