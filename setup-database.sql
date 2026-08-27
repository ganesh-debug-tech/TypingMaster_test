-- Run this script to set up the database
-- mysql -u root -p < setup-database.sql

CREATE DATABASE IF NOT EXISTS typing_test_db;
USE typing_test_db;

-- Tables will be auto-created by Hibernate on first run
-- This script just ensures the database exists

SELECT 'Database typing_test_db created successfully!' AS status;
