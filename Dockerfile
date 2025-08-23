# Simple Nginx container to serve the static site
# Includes correct MIME type for .mjs files
FROM nginx:alpine

# Copy our nginx server configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the project files into the default web root
# This includes index.html, .mjs modules, and the local Python package folder
COPY . /usr/share/nginx/html

EXPOSE 80

# Use default nginx entrypoint/cmd

