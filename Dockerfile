FROM node:16.14.2-alpine3.14 as builder

WORKDIR /app

ENV PATH="./node_modules/.bin:$PATH"

COPY package.json ./

COPY package-lock.json ./

RUN npm install

COPY . ./

RUN npm run build

# EXPOSE 3000 We don't need to expose it !

# CMD ["npm", "start"] It was needed before



# ------------------------------------------------------------------

# Stage 2 Build with the nginx server using the previous build

# ------------------------------------------------------------------

FROM nginx:1.21.6-alpine

WORKDIR /usr/share/nginx/html

RUN rm -rf ./*

COPY --from=builder /app/build .

COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf

ENTRYPOINT ["nginx","-g","daemon off;"]


