# Download and Reconstruction

## Linux
```bash
base64 --decode repo.zip.base64 > repo.zip
unzip repo.zip
```

## macOS
```bash
base64 -D repo.zip.base64 > repo.zip
unzip repo.zip
```

## Windows PowerShell
```powershell
[IO.File]::WriteAllBytes('repo.zip',[Convert]::FromBase64String((Get-Content repo.zip.base64 -Raw)))
Expand-Archive repo.zip -DestinationPath .
```
