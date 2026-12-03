#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")"

config="_config.yml"
if [[ -f _config.local.yml ]]; then
  config+=",_config.local.yml"
fi

exec bundle exec jekyll serve \
  --config "$config" \
  --destination .local-site \
  --host 127.0.0.1 \
  --port 4000 \
  --livereload \
  "$@"
