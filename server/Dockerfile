# server/Dockerfile
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the backend code
COPY . .

# Expose the port your API runs on
EXPOSE 5000

# Start the server using nodemon for hot-reloading
CMD ["npm", "run", "dev"]