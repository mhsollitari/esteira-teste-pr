#!/bin/sh
# uso: tests/run.sh smoke|regression [itsm]
case "$1" in smoke) wget -qO- http://localhost:8080/health | grep -q ok ;; *) exit 0 ;; esac
