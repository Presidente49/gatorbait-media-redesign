#!/bin/bash
# Fills the local cache for files the sealed run asked for. Public asset hosts only, never gatorbaitmedia.com. Usage: fill.sh missing.tsv
sort -u -t$'\t' -k1,1 "$1" | grep -E $'\thttps://(cdn|fastly)\.jsdelivr\.net/|\thttps://static\.wixstatic\.com/|\thttps://fonts\.g|\thttps://(static|siteassets)\.parastorage\.com/' | xargs -P 6 -d '\n' -I{} bash -c 'IFS=$'"'\t'"' read -r k u a ua <<< "$1"; t=$(curl -sfL -m 20 -A "$ua" -H "Accept: $a" -w "%{content_type}" -o "$k.p" "$u") && printf %s "$t" > "$k.t" && mv "$k.p" "$k" || rm -f "$k.p"' _ {}
