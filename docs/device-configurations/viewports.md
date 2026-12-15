# Device Configuration Registry

Total logical viewport presets: **13**

| Device ID | Display Name | OS | Category | Width × Height | DPR | Safe Area (T/B) | Nav Style | Notes |
|---|---|---|---|---|---|---|---|---|
| `iphone-se` | iPhone SE | ios | mobile | 375×667 | 2x | 20px / 0px | status-bar | — |
| `iphone-13` | iPhone 13 | ios | mobile | 390×844 | 3x | 47px / 34px | notch | — |
| `iphone-14-pro` | iPhone 14 Pro | ios | mobile | 393×852 | 3x | 54px / 34px | dynamic-island | — |
| `iphone-15-pro-max` | iPhone 15 Pro Max | ios | mobile | 430×932 | 3x | 59px / 34px | dynamic-island | — |
| `iphone-16-pro` | iPhone 16 Pro | ios | mobile | 402×874 | 3x | 62px / 34px | dynamic-island | — |
| `iphone-16-pro-max` | iPhone 16 Pro Max | ios | mobile | 440×956 | 3x | 62px / 34px | dynamic-island | — |
| `android-compact` | Android Compact | android | mobile | 360×800 | 2x (configurable) | 32px / 16px | punch-hole | Generic Material 3 compact viewport preset (360dp). |
| `android-standard` | Android Standard | android | mobile | 393×873 | 3x (configurable) | 36px / 16px | punch-hole | Generic Material 3 standard phone viewport preset (393dp). |
| `android-large` | Android Large | android | mobile | 412×915 | 3x (configurable) | 38px / 16px | punch-hole | Generic Material 3 large phone viewport preset (412dp). |
| `tablet` | Tablet | ipados | tablet | 768×1024 | 2x | 24px / 20px | status-bar | — |
| `laptop` | Laptop | desktop | desktop | 1280×800 | 1x | 0px / 0px | window-chrome | — |
| `desktop` | Desktop | desktop | desktop | 1440×900 | 1x | 0px / 0px | window-chrome | — |
| `full-hd` | Full HD | desktop | desktop | 1920×1080 | 1x | 0px / 0px | window-chrome | — |

All views render at the selected logical viewport width and height, with uniform scaling via `CanvasScaler`.