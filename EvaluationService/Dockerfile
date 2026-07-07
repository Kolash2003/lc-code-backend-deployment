FROM node:18-alpine

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Install ts-node and typescript globally to execute scripts
RUN npm install -g ts-node typescript

# Install docker CLI (Alpine) so the worker can query Docker if needed
RUN apk add --no-cache docker-cli || apk add --no-cache docker

# Copy source code
COPY . .

EXPOSE 4004

CMD ["npm", "start"]
