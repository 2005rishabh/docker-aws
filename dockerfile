# Use the official Node.js runtime as a parent image
FROM node:20-alpine

# Copy the Backend folder to the root directory
COPY ./Backend . 

# Install dependencies
RUN npm install

# Run the server
CMD ["node", "server.js"]
