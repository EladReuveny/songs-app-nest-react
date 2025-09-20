ARG NODE_VERSION=22.17.1

FROM node:${NODE_VERSION}-alpine

ENV NODE_ENV production


WORKDIR /usr/src/app

RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=package-lock.json,target=package-lock.json \
    --mount=type=cache,target=/root/.npm \
    npm ci --omit=dev

COPY package*.json .

RUN npm install

RUN npm install -g @nestjs/cli

COPY . .

EXPOSE 3000

CMD npm run start:dev
