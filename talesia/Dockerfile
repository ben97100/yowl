FROM node:20

WORKDIR /app/frontend

COPY package*.json ./
COPY . .
RUN npm install


EXPOSE 3000

CMD ["npm","run","dev"]