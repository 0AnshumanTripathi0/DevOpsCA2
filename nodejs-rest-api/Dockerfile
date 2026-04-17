FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev --no-fund --no-audit

COPY src ./src

EXPOSE 3000
ENV PORT=3000

CMD ["npm", "start"]
