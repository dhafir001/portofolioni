param([switch]$Build, [switch]$NoOpen)
$ErrorActionPreference = 'Stop'
$env:PSModulePath = "$PSHOME\Modules;$env:PSModulePath"
Import-Module Microsoft.PowerShell.Utility
Set-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
$ProgressPreference = 'SilentlyContinue'
function Test-NodeRuntime {
    if (!(Get-Command node.exe -ErrorAction SilentlyContinue) -or !(Get-Command npm.cmd -ErrorAction SilentlyContinue)) { return $false }
    node.exe -e "process.exit(Number(process.versions.node.split('.')[0]) >= 22 && (Number(process.versions.node.split('.')[0]) > 22 || Number(process.versions.node.split('.')[1]) >= 13) ? 0 : 1)"
    return ($LASTEXITCODE -eq 0)
}
try {
    Write-Host '[1/3] Memeriksa Node.js dan npm...'
    if (!(Test-NodeRuntime)) {
        $arch = if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') { 'arm64' } else { 'x64' }
        $version = 'v24.14.0'
        $name = "node-$version-win-$arch"
        $root = Join-Path $PWD '.runtime'
        $env:Path = "$(Join-Path $root $name);$env:Path"
        if (!(Test-NodeRuntime)) {
            Write-Host 'Mengunduh Node.js portabel dari nodejs.org...'
            New-Item -Type Directory -Path $root -Force | Out-Null
            [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
            $url = "https://nodejs.org/dist/$version"
            $zip = Join-Path $root "$name.zip"
            Invoke-WebRequest "$url/$name.zip" -OutFile $zip -UseBasicParsing
            $hashes = (Invoke-WebRequest "$url/SHASUMS256.txt" -UseBasicParsing).Content
            if ($hashes -is [byte[]]) { $hashes = [Text.Encoding]::ASCII.GetString($hashes) }
            $hash = (Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash
            if ($hashes -notmatch "(?m)^$hash\s+$([regex]::Escape($name))\.zip\s*$") { throw 'Verifikasi SHA-256 Node.js gagal.' }
            Expand-Archive -LiteralPath $zip -DestinationPath $root -Force
            if (!(Test-NodeRuntime)) { throw 'Node.js portabel tidak dapat dijalankan.' }
        }
    }
    Write-Host '[2/3] Memeriksa paket proyek...'
    $stamp = 'node_modules/.dhafir-lock'
    $fingerprint = (Get-FileHash package-lock.json).Hash + (Get-FileHash package.json).Hash
    $ok = (Test-Path $stamp) -and ((Get-Content $stamp -Raw).Trim() -eq $fingerprint)
    if ($ok) {
        npm.cmd ls --all --include=dev --silent *> $null
        $ok = ($LASTEXITCODE -eq 0) -and (Test-Path 'node_modules/.bin/vite.cmd')
    }
    if (!$ok) {
        Write-Host 'Menyiapkan paket yang diperlukan...'
        npm.cmd ci --include=dev --prefer-offline --no-audit --no-fund
        if ($LASTEXITCODE -ne 0) { throw 'Pemasangan gagal. Periksa koneksi internet lalu coba lagi.' }
        New-Item -ItemType Directory -Force -Path node_modules | Out-Null
        Set-Content $stamp -Value $fingerprint -Encoding ASCII
    }
    if ($Build) {
        Write-Host '[3/3] Membuat situs statis di dist...'
        npm.cmd run build
    } else {
        Write-Host '[3/3] Menjalankan situs lokal. Tekan Ctrl+C untuk berhenti.'
        if ($NoOpen) { npm.cmd run dev } else { npm.cmd run dev -- --open }
    }
    exit $LASTEXITCODE
} catch {
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}
