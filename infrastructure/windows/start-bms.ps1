param(
  [string]$Distro = "Ubuntu",
  [int]$WebPort = 80
)
$ErrorActionPreference = "Stop"

<#
  เปิด BMS ใน WSL ตอน Windows Server บูต (ให้ Task Scheduler เรียกด้วยสิทธิ์ Administrator)
  1) เปิด Docker ใน WSL  2) ส่งต่อพอร์ตเว็บจาก Windows เข้า WSL (ถ้าไม่ได้ใช้ mirrored networking)
  3) เปิด firewall พอร์ตเว็บ  4) ค้าง WSL ไว้ไม่ให้ปิดตัวเอง
#>
function Start-Bms {
  wsl.exe -d $Distro -u root -- systemctl start docker
  $mirrored = (Get-Content "$env:USERPROFILE\.wslconfig" -ErrorAction SilentlyContinue) -match "networkingMode\s*=\s*mirrored"
  if (-not $mirrored) {
    $ip = (wsl.exe -d $Distro -- hostname -I).Trim().Split(" ")[0]
    netsh interface portproxy delete v4tov4 listenport=$WebPort listenaddress=0.0.0.0 2>$null | Out-Null
    netsh interface portproxy add v4tov4 listenport=$WebPort listenaddress=0.0.0.0 connectport=$WebPort connectaddress=$ip | Out-Null
  }
  if (-not (Get-NetFirewallRule -DisplayName "BMS Web" -ErrorAction SilentlyContinue)) {
    New-NetFirewallRule -DisplayName "BMS Web" -Direction Inbound -Protocol TCP -LocalPort $WebPort -Action Allow | Out-Null
  }
  wsl.exe -d $Distro -u root -- sleep infinity
}

Start-Bms
