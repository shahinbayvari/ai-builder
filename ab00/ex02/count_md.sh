#!/bin/bash
find . -not -path "*/.git/*" -type f -name "*.md" | wc -l
