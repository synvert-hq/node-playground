#!/bin/sh
set -eu

cd "$(dirname "$0")/.."

./node_modules/.bin/tsc --noEmit

REACT_APP_RUBY_BASE_URL="${REACT_APP_RUBY_BASE_URL:-https://api-ruby.synvert.net}" \
REACT_APP_JAVASCRIPT_BASE_URL="${REACT_APP_JAVASCRIPT_BASE_URL:-https://api-javascript.synvert.net}" \
REACT_APP_RUBY_POC_URL="${REACT_APP_RUBY_POC_URL:-https://api-ruby.synvert.net/poc/}" \
CLOUDFLARE_BUILD=1 GENERATE_SOURCEMAP=false npm run build
