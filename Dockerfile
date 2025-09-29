# Use the official Node.js image from Docker Hub
FROM node

# Set working directory inside the container
WORKDIR /app

ENV MONGO_INITDB_ROOT_USERNAME=admin
ENV MONGO_INITDB_ROOT_PASSWORD=admin

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of your app's code
COPY . . 

# Expose the port your app runs on
EXPOSE 3000

# Start the app
CMD ["node", "index.js"]
