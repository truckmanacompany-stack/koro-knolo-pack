#!/usr/bin/env bash
# One-line verification of this pack (requires npx + Node 20+):
#   ./verify.sh
# Re-downloads nothing; runs knolo verify + research verify against the committed bytes.
set -e
KN=$(npx -y @knolo/cli@6.2.11)
$KN research verify pack/koro.knolo --json
$KN verify pack/koro.knolo
$KN receipt verify receipt/bundle.json --pack receipt/pack.knolo
echo 'all three checks ok'
