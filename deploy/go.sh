#!/bin/bash
# رفع الموقع على السيرفر بسطر واحد. شغّله من الماك:
#   bash deploy/go.sh          أول مرة، وأي تحديث بعده
#   bash deploy/go.sh status   حالة الموقع
#   bash deploy/go.sh logs     آخر الأخطاء
#   bash deploy/go.sh off      وقّف هاد الموقع (باقي المواقع ما بتتأثر)
set -euo pipefail
cd "$(dirname "$0")/.."
. deploy/settings
KEY="$HOME/.ssh/darjo_server"
CMD="${1:-deploy}"
say() { printf '\n\033[1;33m● %s\033[0m\n' "$*"; }
die() { printf '\n\033[1;31m✗ %s\033[0m\n' "$*" >&2; exit 1; }
on() { ssh -o StrictHostKeyChecking=accept-new -o ConnectTimeout=15 -o ServerAliveInterval=20 -o ServerAliveCountMax=30 -i "$KEY" -o IdentitiesOnly=yes -o BatchMode=yes "root@$SERVER" "$@"; }

case "$CMD" in deploy|status|logs|off) ;; *) die "ما بعرف الأمر: $CMD" ;; esac
[[ "$NAME" =~ ^[a-z0-9][a-z0-9-]*$ ]] && [ "$NAME" != darjo ] || die "الاسم NAME داخل deploy/settings لازم يكون أحرف إنجليزي صغيرة، وغير darjo"
[ -f "$KEY" ] || die "مفتاح السيرفر مش موجود على هاد الجهاز. لازم تشغّل الأمر من الماك اللي رفعت منه دار جو"
on true || die "ما قدرت أدخل على السيرفر. تأكد من الإنترنت وجرّب مرة ثانية"

BASE="/srv/sites/$NAME"
VARS="NAME=$NAME DOMAIN=$DOMAIN PORT=$PORT INDEX=$INDEX SERVER=$SERVER"
if [ "$CMD" = deploy ]; then
  say "برفع الملفات على السيرفر. ممكن تاخذ كم دقيقة حسب سرعة الإنترنت، فلا تسكّر الشاشة"
  skip=(); for d in $SKIP; do skip+=("--exclude=./$d"); done
  # بدون أسرار ولا ملفات تشغيل محلية
  COPYFILE_DISABLE=1 tar czf - --exclude=node_modules --exclude=.DS_Store --exclude=./.git --exclude='.env*' --exclude=./.next \
    --exclude=./.omc --exclude=./.claude --exclude='./*.zip' --exclude='*.tsbuildinfo' ${skip[@]+"${skip[@]}"} . \
    | on "set -e; umask 022; mkdir -p $BASE; rm -rf $BASE/new; mkdir $BASE/new; tar xzf - --no-same-owner --warning=no-unknown-keyword -C $BASE/new; test -f $BASE/new/deploy/server.sh; rm -rf $BASE/app; mv $BASE/new $BASE/app"
fi
on "$VARS bash $BASE/app/deploy/server.sh $CMD"
