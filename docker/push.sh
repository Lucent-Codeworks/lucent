#!/bin/bash

VERSION=$(node -p "require('./package.json').version")

docker push "lucent-codeworks/lucent:${VERSION}"
docker push "lucent-codeworks/lucent:latest"