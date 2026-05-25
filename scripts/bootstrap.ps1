Write-Output "Bootstrapping Google Review AI monorepo..."

if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) {
  Write-Error "pnpm is required. Install it first."
  exit 1
}

if (-not (Test-Path ".env")) {
  Copy-Item ".env.example" ".env"
}

if (-not (Test-Path "backend\.env")) {
  Copy-Item "backend\.env.example" "backend\.env"
}

if (-not (Test-Path "frontend\.env.local")) {
  Copy-Item "frontend\.env.local.example" "frontend\.env.local"
}

docker compose up -d postgres redis
pnpm install
pnpm --filter @google-review-ai/backend prisma:generate

Write-Output "Bootstrap complete. Run 'pnpm dev'."

