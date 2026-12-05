#!/bin/bash
if [ -z "$AB_NAME" ]; then
    echo "error: AB_NAME is not set" >&2
    exit 1
else
    echo "Hello, $AB_NAME!"
fi
