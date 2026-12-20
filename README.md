# React Dashboard UI - Practice Project

> Practice / academic learning project. Built to learn React components and dashboard layout; not production software.

## Problem
Practising how dashboards present KPIs, tables and charts clearly.

## Features
- Sidebar and top-bar layout
- KPI stat cards (users, revenue, orders, alerts)
- Recent activity table
- Reusable Card and StatCard components

## Tech stack
React, JavaScript, CSS (Vite setup recommended)

## Architecture
App.jsx composes Sidebar + Dashboard; Dashboard renders StatCard components from a data array, so real API data can replace the sample data.

## Starter code
See Dashboard.jsx for the component starter.

## Future scope
- Charts library, dark/light toggle
- Fetch data from a FastAPI backend
- Routing and authentication pages
