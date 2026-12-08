#!/bin/bash

VERSION=$(node -p "require('./package.json').version")

docker build --platform linux/amd64 --pull --rm -f 'Dockerfile' -t "lucent-codeworks/lucent:${VERSION}" .

docker tag "lucent-codeworks/lucent:${VERSION}" "lucent-codeworks/lucent:latest"