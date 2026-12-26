#!/bin/bash
# بيشتغل على السيرفر. go.sh بيناديه، ما في داعي تشغّله بإيدك. آمن تعيده أكثر من مرة
# كل موقع إله صندوق لحاله، وملف لحاله داخل /srv/proxy/sites. ما بيلمس ملفات دار جو
set -euo pipefail
: "${NAME:?}" "${DOMAIN:?}" "${PORT:?}" "${INDEX:=no}" "${SERVER:?}"
BASE=/srv/sites/$NAME; APP=$BASE/app; PROXY=/srv/proxy; CONF=$PROXY/sites/$NAME.caddy; IMG=site-$NAME
say() { printf '\n\033[1;33m● %s\033[0m\n' "$*"; }
die() { printf '\n\033[1;31m✗ %s\033[0m\n' "$*" >&2; exit 1; }
dc() { NAME=$NAME PORT=$PORT docker compose --project-directory "$BASE" -p "site-$NAME" -f "$APP/deploy/compose.yml" "$@"; }
px() { docker compose --project-directory "$PROXY" -p proxy -f "$PROXY/compose.yml" "$@"; }
reload() { px exec -T caddy caddy validate --config /etc/caddy/Caddyfile >/dev/null 2>&1 && px exec -T caddy caddy reload --config /etc/caddy/Caddyfile >/dev/null 2>&1; }
opens() { curl -fsS -o /dev/null --max-time 10 --resolve "$1:443:127.0.0.1" "https://$1$2" 2>/dev/null; }
opens_soon() { local i; for i in $(seq 1 "$3"); do opens "$1" "$2" && return 0; sleep 3; done; return 1; }
undo_conf() { if [ -f "$BASE/caddy.old" ]; then cp "$BASE/caddy.old" "$CONF"; else rm -f "$CONF"; fi; reload || true; }

# نفس قفل دار جو: تحديثين ما بيتخبطوا ببعض
exec 9>/var/lock/darjo.lock
case "${1:-}" in deploy|off) flock -w 900 9 || die "في عملية ثانية شغالة على السيرفر. استنى شوي وجرّب" ;; esac

case "${1:-}" in
  deploy)
    [ -f "$PROXY/compose.yml" ] && [ -d "$PROXY/sites" ] && docker network inspect web >/dev/null 2>&1 || die "بوابة السيرفر مش موجودة. لازم دار جو يكون مرفوع أول"
    if grep -lF "$DOMAIN {" "$PROXY"/sites/*.caddy 2>/dev/null | grep -vxF "$CONF" | grep -q .; then die "العنوان $DOMAIN مستعمل لموقع ثاني"; fi
    getent ahostsv4 "$DOMAIN" | awk '{print $1}' | grep -qxF "$SERVER" || die "العنوان $DOMAIN لسا مش واصل لهاد السيرفر. ابعثلي هالرسالة"
    main=$(sed -n 's/^DOMAIN=//p' /srv/darjo/.env 2>/dev/null | tail -1); main_ok=no
    [ -z "$main" ] || ! opens "$main" /robots.txt || main_ok=yes

    chmod -R u=rwX,go=rX "$APP"
    say "ببني الموقع (أول مرة 3 إلى 10 دقايق). المواقع الثانية بتضل شغالة"
    docker build --pull -t "$IMG:new" --build-arg "DOMAIN=$DOMAIN" -f "$APP/deploy/Dockerfile" "$APP" || die "البناء وقف، وما تغيّر إشي على السيرفر. انسخلي آخر 30 سطر"

    say "بشغّل"
    had=no; if docker image inspect "$IMG:live" >/dev/null 2>&1; then had=yes; docker tag "$IMG:live" "$IMG:old"; fi
    docker tag "$IMG:new" "$IMG:live"; docker rmi "$IMG:new" >/dev/null
    if ! dc up -d --wait --wait-timeout 120; then
      dc logs --tail 40 || true
      if [ "$had" = yes ]; then docker tag "$IMG:old" "$IMG:live"; dc up -d --wait || true; die "النسخة الجديدة ما اشتغلت، فرجّعت القديمة. انسخلي اللي فوق"; fi
      dc down || true; docker rmi "$IMG:live" >/dev/null 2>&1 || true
      die "الموقع ما اشتغل. دار جو ما تأثر. انسخلي اللي فوق"
    fi

    # ملف البوابة: بينفحص قبل ما يتفعّل، وإذا فيه خطأ بيرجع اللي قبله
    rm -f "$BASE/caddy.old"; [ ! -f "$CONF" ] || cp "$CONF" "$BASE/caddy.old"
    robots=""; [ "$INDEX" = yes ] || robots='header X-Robots-Tag "noindex, nofollow"'
    sed -e "s|__DOMAIN__|$DOMAIN|g" -e "s|__NAME__|$NAME|g" -e "s|__PORT__|$PORT|g" -e "s|__ROBOTS__|$robots|" "$APP/deploy/site.caddy" > "$BASE/caddy.new"
    cp "$BASE/caddy.new" "$CONF"
    reload || { undo_conf; die "إعداد العنوان فيه خطأ، فرجّعت القديم. دار جو ما تأثر. ابعثلي هالرسالة"; }

    say "بتأكد إنه كل إشي شغال (شهادة الأمان أول مرة ممكن تاخذ دقيقة)"
    if [ "$main_ok" = yes ] && ! opens_soon "$main" /robots.txt 10; then undo_conf; die "دار جو ما رد بعد الإضافة، فرجّعت إعداد البوابة مثل ما كان. ابعثلي هالرسالة"; fi
    opens_soon "$DOMAIN" / 50 || { dc ps; dc logs --tail 20; px logs --tail 25 caddy; die "الموقع مبني بس الرابط لسا ما فتح. انسخلي اللي فوق"; }
    docker image prune -f >/dev/null
    [ "$main_ok" != yes ] || echo "دار جو شغال متل ما هو: https://$main"
    say "الموقع شغال: https://$DOMAIN" ;;
  off)
    rm -f "$CONF"; reload || die "ما قدرت أحدّث البوابة. ابعثلي هالرسالة"
    dc down; say "وقف الموقع $DOMAIN. باقي المواقع شغالة" ;;
  status) dc ps; if opens "$DOMAIN" /; then echo "الرابط بيفتح: https://$DOMAIN"; else echo "الرابط ما بيفتح: https://$DOMAIN"; fi ;;
  logs) dc logs --tail 80; px logs --tail 200 caddy | grep -F "$DOMAIN" | tail -20 || true ;;
  *) die "أمر غير معروف" ;;
esac
