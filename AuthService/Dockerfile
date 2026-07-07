FROM node:18-alpine

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Install ts-node and typescript globally to execute scripts
RUN npm install -g ts-node typescript

# Copy source code
COPY . .

EXPOSE 4001

CMD ["npm", "start"]
