$ErrorActionPreference = 'Stop'

$targets = @(
  'tentang.html',
  'layanan.html',
  'klien.html',
  'berita.html',
  'artikel.html',
  'kontak.html',
  'privasi.html',
  'syarat.html',
  'penafian.html'
)

$footerTemplate = '<footer class="foot m-foot"><div class="wrap fgrid"><div><a class="brand" href="index.html"><img src="assets/logo.svg" alt="" width="38" height="38"><span>Ferizna dan Rekan</span></a><p>Registered Public Accountants</p><p><span class="id">KAP Ferizna dan Rekan memberikan jasa asurans, perpajakan, dan konsultasi berbasis standar profesional.</span><span class="en">KAP Ferizna dan Rekan provides assurance, tax, and advisory services based on professional standards.</span></p></div><nav class="flinks" aria-label="Kebijakan Ferizna dan Rekan"><p><span class="id">Kebijakan Ferizna dan Rekan</span><span class="en">Ferizna dan Rekan Policies</span></p><a href="privasi.html"__CUR_PRIV__><span class="id">Catatan Privasi</span><span class="en">Privacy Notice</span></a><a href="syarat.html"__CUR_SYAR__><span class="id">Syarat Penggunaan</span><span class="en">Terms of Use</span></a><a href="penafian.html"__CUR_PENA__><span class="id">Penafian</span><span class="en">Disclaimer</span></a></nav><div><p><span class="id">Alamat: Nginden Intan Tengah No. 39, Surabaya 60118</span><span class="en">Address: Nginden Intan Tengah No. 39, Surabaya 60118</span></p><p><span class="id">Telepon</span><span class="en">Phone</span> <a href="tel:+62315939004">031-5939004</a> (hunting)</p><p><span class="id">Faksimile</span><span class="en">Fax</span> 031-5981796</p><p>Email <a href="mailto:info@kapfzr.com">info@kapfzr.com</a></p></div></div><p class="wrap copy">© <span data-yr>2026</span> Ferizna dan Rekan</p></footer>'

foreach ($file in $targets) {
  if (-not (Test-Path -LiteralPath $file)) { continue }

  $html = Get-Content -LiteralPath $file -Raw -Encoding UTF8

  # Hapus blok CTA "Ada kebutuhan audit atau konsultasi? Telepon 031-5939004"
  $html = [regex]::Replace($html, '<section[^>]*class="[^"]*\bcta\b[^"]*"[^>]*>[\s\S]*?</section>', '')
  $html = [regex]::Replace($html, '<div[^>]*class="[^"]*\bcta\b[^"]*"[^>]*>[\s\S]*?</div>\s*(?=<footer)', '')

  # Pasang footer halaman depan + aria-current pada halaman kebijakan yang aktif
  $curPriv = if ($file -eq 'privasi.html')  { ' aria-current="page"' } else { '' }
  $curSyar = if ($file -eq 'syarat.html')   { ' aria-current="page"' } else { '' }
  $curPena = if ($file -eq 'penafian.html') { ' aria-current="page"' } else { '' }

  $foot = $footerTemplate.
    Replace('__CUR_PRIV__', $curPriv).
    Replace('__CUR_SYAR__', $curSyar).
    Replace('__CUR_PENA__', $curPena)

  if ($html -match '<footer[\s\S]*?</footer>') {
    $html = [regex]::Replace($html, '<footer[\s\S]*?</footer>', $foot, 1)
  }

  Set-Content -LiteralPath $file -Value $html -Encoding UTF8
}

$msg = "Updated: " + ($targets -join ', ')
$msg | Set-Clipboard
Write-Output $msg