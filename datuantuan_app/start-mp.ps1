$ErrorActionPreference = 'Stop'
$cli = Join-Path ${env:ProgramFiles(x86)} 'Tencent\微信web开发者工具\cli.bat'
& $cli open --project (Join-Path $PSScriptRoot 'native-local')
exit $LASTEXITCODE
