#!/bin/bash

pnpm install

pnpm run build

pm2 restart concurso-chamex
