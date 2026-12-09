Ran terminal command: code --help

သင့် terminal မှာ `code --help` ကို run ပြီး စစ်ထားပါတယ်။ **VS Code 1.150.0** အရ အသုံးဝင်တဲ့ `code` commands တွေကို အောက်ပါအတိုင်း စုစည်းပေးပါတယ်။

## 1. File/Folder တွေဖွင့်ခြင်း

```powershell
code .
```

လက်ရှိ folder ကို VS Code နဲ့ဖွင့်ပါတယ်။

```powershell
code ..
code .\src\App.jsx
code .\index.html .\style.css
```

Parent folder၊ file တစ်ခု၊ သို့မဟုတ် file အများကြီးကို ဖွင့်နိုင်ပါတယ်။

```powershell
code -n .
```

Window အသစ်နဲ့ဖွင့်ပါတယ်။

```powershell
code -r .\src\App.jsx
```

ဖွင့်ထားပြီးသား window ထဲမှာ file ကိုဖွင့်ပါတယ်။

```powershell
code -a .\another-folder
code --remove .\another-folder
```

Last active window ထဲသို့ folder ထည့်ခြင်း/ဖယ်ခြင်း လုပ်ပါတယ်။

```powershell
code -g .\src\App.jsx:20:5
```

File ကို **line 20၊ character 5** နေရာမှာ ဖွင့်ပါတယ်။ `file:line` ပုံစံနဲ့လည်း သုံးနိုင်ပါတယ်။

```powershell
code -w .\notes.txt
```

File ကို VS Code မှာ ပိတ်ပြီးမှ terminal command က ပြန်ဆက်လုပ်ပါတယ်။

```powershell
Get-Content .\app.js | code -
```

Terminal output သို့မဟုတ် stdin data ကို VS Code ထဲမှာ ဖွင့်ပါတယ်။

## 2. File နှိုင်းယှဉ်ခြင်းနဲ့ Merge လုပ်ခြင်း

```powershell
code -d .\old.js .\new.js
```

File နှစ်ခုကို diff view နဲ့ နှိုင်းယှဉ်ပါတယ်။

```powershell
code -m .\mine.js .\theirs.js .\base.js .\result.js
```

Three-way merge လုပ်ပါတယ်။ Arguments အစဉ်က—

```text
<path1> <path2> <base> <result>
```

## 3. Extensions စီမံခြင်း

```powershell
code --list-extensions
```

Installed extension IDs တွေကို ပြပါတယ်။

```powershell
code --list-extensions --show-versions
```

Extension ID နဲ့ version တွေကို အတူပြပါတယ်။

```powershell
code --list-extensions --category "Programming Languages"
```

Category အလိုက် filter လုပ်ပါတယ်။

```powershell
code --install-extension dbaeumer.vscode-eslint
```

Extension ကို install လုပ်ပါတယ်။ Extension ID က `publisher.extension-name` ပုံစံဖြစ်ပါတယ်။

```powershell
code --install-extension dbaeumer.vscode-eslint --force
```

Extension ကို latest version သို့ update/install လုပ်ပါတယ်။

```powershell
code --install-extension publisher.extension@1.2.3
```

သတ်မှတ်ထားတဲ့ version ကို install လုပ်ပါတယ်။

```powershell
code --install-extension .\my-extension.vsix
```

Local `.vsix` file ကနေ install လုပ်ပါတယ်။

```powershell
code --install-extension publisher.extension --pre-release
```

Pre-release version ကို install လုပ်ပါတယ်။

```powershell
code --uninstall-extension publisher.extension
```

Extension ကို uninstall လုပ်ပါတယ်။

```powershell
code --update-extensions
```

Installed extensions တွေကို update လုပ်ပါတယ်။

```powershell
code --extensions-dir C:\vscode-extensions --list-extensions
```

Extension directory ကို သတ်မှတ်ပြီး အသုံးပြုပါတယ်။

## 4. Profile နဲ့ Window Settings

```powershell
code --profile "Web Dev" .
```

သတ်မှတ်ထားတဲ့ VS Code profile နဲ့ folder ကိုဖွင့်ပါတယ်။ Profile မရှိသေးရင် အသစ်ဖန်တီးပါတယ်။

```powershell
code --user-data-dir C:\vscode-data .
```

User data directory ကို သီးသန့်သတ်မှတ်ပြီး VS Code instance အသစ်ဖွင့်ပါတယ်။

```powershell
code --locale en-US
```

VS Code interface locale ကို သတ်မှတ်ပါတယ်။

## 5. Error/Performance ပြဿနာရှာခြင်း

```powershell
code --version
code --status
```

VS Code version နဲ့ process/diagnostics information ကို ပြပါတယ်။

```powershell
code --disable-extensions
```

Extension အားလုံးကို ခေတ္တပိတ်ပြီး VS Code ကိုဖွင့်ပါတယ်။ Extension တွေ uninstall မဖြစ်ပါဘူး။

```powershell
code --disable-extension dbaeumer.vscode-eslint
```

သတ်မှတ်ထားတဲ့ extension တစ်ခုကိုသာ ခေတ္တပိတ်ပြီးဖွင့်ပါတယ်။

```powershell
code --verbose
code --log debug
code --log trace
```

Verbose output သို့မဟုတ် log level သတ်မှတ်ပြီး ပြဿနာစစ်ဆေးပါတယ်။

```powershell
code --prof-startup
code --inspect-extensions 9229
code --inspect-brk-extensions 9229
```

Startup profiling နဲ့ extension host debugging အတွက် သုံးပါတယ်။

```powershell
code --disable-gpu
code --disable-lcd-text
```

GPU acceleration သို့မဟုတ် LCD font rendering ကို ပိတ်ပြီး display ပြဿနာစစ်နိုင်ပါတယ်။

```powershell
code --transient
```

Temporary data/extension directories နဲ့ VS Code ကို first-run state လိုမျိုး ဖွင့်ပါတယ်။

```powershell
code --sync on
code --sync off
```

Settings Sync ကို on/off လုပ်ပါတယ်။

```powershell
code --locate-shell-integration-path pwsh
```

PowerShell shell integration script ရဲ့ path ကို ပြပါတယ်။

## 6. AI, Web Server နဲ့ Tunnel Commands

```powershell
code --agents
code chat
code agent
```

Agents window၊ chat session နဲ့ AI agent host features တွေကို အသုံးပြုပါတယ်။

```powershell
code serve-web
```

VS Code editor UI ကို browser မှာ ပြနိုင်တဲ့ server ကို run ပါတယ်။

```powershell
code tunnel
```

လက်ရှိ machine ကို `vscode.dev` သို့မဟုတ် အခြား machine တွေကနေ secure tunnel ဖြင့် access လုပ်နိုင်အောင် configure လုပ်ပါတယ်။

```powershell
code --add-mcp '<json>'
```

JSON format နဲ့ MCP server definition ကို user profile ထဲ ထည့်ပါတယ်။ ဒီ command က settings ကို ပြောင်းတဲ့အတွက် JSON content ကို သေချာစစ်ပြီးမှသာ run ပါ။

## 7. Help Commands

```powershell
code --help
code chat --help
code serve-web --help
code agent --help
code tunnel --help
```

နေ့စဉ်အသုံးအများဆုံးကတော့ **`code .`**, **`code -r <file>`**, **`code -g <file:line>`**, **`code -d <file1> <file2>`**, **`code --list-extensions`**, **`code --install-extension`**, **`code --uninstall-extension`** နဲ့ **`code --disable-extensions`** တွေဖြစ်ပါတယ်။