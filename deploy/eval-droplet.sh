#!/usr/bin/env bash
#
# EvaluationService Droplet bootstrap.
# Run as root on a fresh Ubuntu 22.04 DigitalOcean Droplet:
#   bash setup-droplet.sh
#
# Requires: UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN,
#           PROBLEM_SERVICE, SUBMISSION_SERVICE (or edit the .env below).
set -euo pipefail

REPO="https://github.com/Kolash2003/lc-code-evaluation-service"
APP_DIR="/opt/lc-code-evaluation-service"

echo "==> Installing Docker"
apt-get update
apt-get install -y ca-certificates curl
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
chmod a+r /etc/apt/keyrings/docker.asc
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] \
  https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
  > /etc/apt/sources.list.d/docker.list
apt-get update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

echo "==> Cloning evaluation service"
git clone "$REPO" "$APP_DIR"

echo "==> Writing .env (edit these values!)"
cat > "$APP_DIR/.env" <<'EOF'
PORT=4004
UPSTASH_REDIS_REST_URL=https://<name>.upstash.io
UPSTASH_REDIS_REST_TOKEN=<token>
PROBLEM_SERVICE=http://localhost:4002/api/v1
SUBMISSION_SERVICE=http://localhost:4003/api/v1
EOF

echo "==> Building image"
docker build -t lc-code-evaluation-service "$APP_DIR"

echo "==> Starting container"
docker run -d --name lc-code-evaluation-service \
  --restart unless-stopped \
  -p 4004:4004 \
  -v /var/run/docker.sock:/var/run/docker.sock \
  --env-file "$APP_DIR/.env" \
  lc-code-evaluation-service

echo "==> Done. Check logs with: docker logs -f lc-code-evaluation-service"
echo "    IMPORTANT: edit $APP_DIR/.env with real URLs, then: docker restart lc-code-evaluation-service"
