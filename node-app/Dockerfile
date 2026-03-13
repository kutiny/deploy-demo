ARG REGISTRY=docker.io
FROM ${REGISTRY}/node:24-alpine3.23
WORKDIR /app
COPY package.json ./
RUN npm install --ignore-scripts
COPY . .

ENTRYPOINT ["node", "index.js"]
