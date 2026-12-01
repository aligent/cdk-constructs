FROM node:24-alpine

ENV CHROME_BIN=/usr/bin/chromium-browser
ENV CHROME_PATH=/usr/lib/chromium/
ENV MEMORY_CACHE=0
# Chromium binds its remote-debugging port to 127.0.0.1 only. When the container
# has IPv6 (e.g. local Docker/Podman bridge networks, dual-stack VPCs) musl resolves
# "localhost" to ::1 first and prerender can't connect to Chrome. Prefer IPv4.
ENV NODE_OPTIONS=--dns-result-order=ipv4first

RUN apk add --no-cache chromium tini

USER node
WORKDIR "/home/node"

COPY ./package.json .

RUN npm install --no-package-lock

COPY ./utils ./utils
COPY ./server.js .

EXPOSE 3000

HEALTHCHECK CMD netstat -ltn | grep -c 3000 

ENTRYPOINT ["tini", "--"]
CMD ["node", "server.js"]
