#!/usr/bin/env bash
# Assemble the published site into _site/. Used by both the CI checks and
# the deploy job, so what is checked is exactly what is deployed.
set -euo pipefail

cd "$(dirname "$0")/.."
rm -rf _site
mkdir -p _site
cp -r css js images tools .well-known _site/
cp ./*.html robots.txt security_policy.md LICENSE _site/
echo "Built _site/"
