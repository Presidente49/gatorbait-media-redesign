#!/bin/sh
# Rebuild game-center.built.js: inline rosters.json into game-center.js (only substitution).
cd "$(dirname "$0")" && node -e "const fs=require('fs');fs.writeFileSync('game-center.built.js',fs.readFileSync('game-center.js','utf8').replace('__ROSTERS__',()=>fs.readFileSync('rosters.json','utf8').trim()))" && node --check game-center.built.js && wc -c game-center.built.js
