# Use Node.js official image
FROM node:18

# Set working directory inside container
WORKDIR /app

# Copy package files first (for layer caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of your application
COPY . .

# Accept build argument and pass it as environment variable
ARG APP_ENV=production
ENV APP_ENV=$APP_ENV

# Set default port (can be overridden)
ENV PORT=5000

# Expose the port
EXPOSE 5000

# Start the app
CMD ["npm", "start"]