#!/usr/bin/env bash

#
# Cleanup
#
rm -Rf node_modules
rm -Rf .vercel
rm -Rf .next
rm -f package-lock.json

#
# NPM
#
docker compose run --rm web npm update

#
# Git
#
git add package-lock.json
