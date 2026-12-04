#!/bin/bash
grep --ignore-case "bezichtiging" "$1" | LC_ALL=C sort -u
