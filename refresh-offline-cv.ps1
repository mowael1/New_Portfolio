# Refresh the offline download whenever the source PDF changes.
$pdf = Join-Path $PSScriptRoot 'assets\Mohamed_Wael_CV.pdf'
$data = [Convert]::ToBase64String([IO.File]::ReadAllBytes($pdf))
[IO.File]::WriteAllText((Join-Path $PSScriptRoot 'assets\cv-offline.js'), "// Generated from Mohamed_Wael_CV.pdf for file:// previews only.$([Environment]::NewLine)window.offlineCV = '$data';")
