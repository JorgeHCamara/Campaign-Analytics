#!/bin/sh
# ==========================================
# Backend Entrypoint Script
# ==========================================
# This script ensures the database is ready before
# starting the NestJS application.
# ==========================================

set -e

echo "🚀 Starting Ads Analytics Backend..."

# Function to wait for PostgreSQL
wait_for_postgres() {
  echo "⏳ Waiting for PostgreSQL to be ready..."
  
  until nc -z -v -w30 $DB_HOST $DB_PORT 2>/dev/null
  do
    echo "💤 PostgreSQL is unavailable - sleeping"
    sleep 2
  done
  
  echo "✅ PostgreSQL is up and running!"
}

# Wait for database
wait_for_postgres

# Run migrations if needed (uncomment when you have migrations)
# echo "🔄 Running database migrations..."
# npm run migration:run

echo "🎯 Starting NestJS application..."

# Execute the main command
exec "$@"
