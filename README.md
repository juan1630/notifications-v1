# Notifications backend project

### Badges
[![CircleCI](https://dl.circleci.com/status-badge/img/circleci/4ZAAnWbGcUdU9VpQQvYcLD/FEdgPCFQHzdzU3SH2Nzygf/tree/main.svg?style=svg)](https://dl.circleci.com/status-badge/redirect/circleci/4ZAAnWbGcUdU9VpQQvYcLD/FEdgPCFQHzdzU3SH2Nzygf/tree/main) 

[![Coverage Status](https://coveralls.io/repos/github/juan1630/notifications-v1/badge.svg?branch=main)](https://coveralls.io/github/juan1630/notifications-v1?branch=main)

## Features

### Notifications feaetures
- Create a notification 
- Read all notifications from a single user
- Update notification by ID
- Delete notificaion by ID
- read a single notification

### Users feaetures
- Create a user from register endpoint

### Login features
- auth user from login using token

## Pre- requisities
- Docker installed without SUDO Permissions
- Docker compose 
- PORTS FREE: 3000 and 5432

## how to run the APP
```
  chmod 711 ./
  ./up_dev.sh

  ```


## How to run test
```
  chmod 711 ./
  ./up_test.sh
  ```

## Areas to improve
- A seed migration would be a useful
- The ORM is being used Synchronize instead of migrations
- May the token is not clear to obtain or could be a bad pratice
- there are some test failing becasuse arenot in set up correctly
- should set expiration time in my token


## Techs
- Nestjs
- TypeORM
- POSTGRES
- Nodejs

## Desicions made
- Clean architecture to be handle futher changes
- TypeORM is already integrated in nestjs framework and is the most popular ORM
- Use adapter pattern to change deopencies esaly in this case for jwt and bcrypt
- Strategy pattern becasuse is easier to add new channels
- Factory pattern because you can implment diferents types of notifications channles without making a difficult login in the servicves
- Dokcer to make portable my app
- vitest is the most popular framework and is integrated in the framework
- For get all notifications in getting the ID from the jwt that way i not need the user send me the id


## Route
- API Swagger: http://localhost:3000/api


To rebuild the project use: 
docker compose up --build --force-recreate -d