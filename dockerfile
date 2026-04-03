#creating fronted builder first
FROM node:20-alpine as frontend-builder

COPY ./Frontend /app

WORKDIR /app

RUN npm install

RUN npm run build

#creating backend builder first
FROM node:20-alpine

COPY ./Backend /app

WORKDIR /app

# Install dependencies
RUN npm install

COPY --from=frontend-builder /app/dist /app/dist

CMD ["node", "server.js"]   