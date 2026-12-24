# CV source

`resume.html` is the source of `public/resume/Bassey-Hyonam-Frontend-Resume.pdf`.
It uses the same fonts, sizes and colours as the original Google Docs export (Arial,
US Letter, 0.5in margins).

To rebuild the PDF after editing (Windows, Chrome installed):

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --no-pdf-header-footer --print-to-pdf="$PWD\public\resume\Bassey-Hyonam-Frontend-Resume.pdf" "file:///$PWD/resume/resume.html"
```
