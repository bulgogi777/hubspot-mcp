# Use a Node.js LTS Alpine image for a small footprint
FROM node:lts-alpine

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json (if exists) to leverage Docker cache
# A wildcard is used to ensure both package.json and package-lock.json are copied
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy the rest of the application code
COPY . .

# Expose the port the app runs on
EXPOSE 8080

# Define the command to run the application using npx
# The PRIVATE_APP_ACCESS_TOKEN is crucial for the server to function.
# You will need to pass this as an environment variable when running the container.
CMD ["npm", "start"]
