#!/bin/bash
# Runs a command with no route to the internet at all (its own empty network, loopback only). Named hosts resolve to loopback; anything else fails.
# This is a hard seal: the first draft relied on browser flags, they were ignored, and the live page was loaded twice.
H=$(mktemp); node -e 'import(process.cwd()+"/tools/magazine-speed/server.mjs").then(m=>console.log("127.0.0.1 localhost\n"+m.HOSTS.map((h,i)=>`127.0.0.${i+2} ${h}`).join("\n")))' > "$H"
exec env -u HTTPS_PROXY -u HTTP_PROXY -u https_proxy -u http_proxy -u ALL_PROXY -u all_proxy SEALED=1 unshare -n -m bash -c '
mount --bind "$0" /etc/hosts
python3 -I -c "import socket,fcntl,struct;s=socket.socket();r=struct.pack(\"16sh14x\",b\"lo\",0x49);fcntl.ioctl(s,0x8914,r)"
if timeout 4 bash -c "exec 3<>/dev/tcp/1.1.1.1/443" 2>/dev/null; then echo "NOT SEALED, stopping"; exit 9; fi
exec "$@"' "$H" "$@"
