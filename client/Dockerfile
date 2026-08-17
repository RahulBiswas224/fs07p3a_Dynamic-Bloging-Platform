# client/Dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

# Expose Vite to the Docker network using the host flag
CMD ["npm", "run", "dev", "--", "--host"]