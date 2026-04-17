# KPI/Counter Management System

This repository contains the backend and frontend components for the KPIs/Counter Management System, designed to centralize the creation, management, reporting, and visualization of key performance indicators (KPIs) and analytical counters.

## Overview

The **Counters / KPI System** is a core analytics component of the *OrangeSphere* ecosystem.  
It is designed to allow administrators and partners to manage, track, and analyze performance data through a centralized counters management engine.

This system provides a structured way to create, manage, and visualize counters (KPIs) related to platform activity, partner performance, and user interactions. It exposes web services for data processing and reporting, while offering dedicated user interfaces for administrators and partners.

This system is designed as a standalone platform, so it can not only be used in OrangeSphere but also in other projects.

The main objectives of the Counters / KPI System are:

- Manage performance counters in a dynamic and scalable way
- Generate real-time and historical dashboards
- Enable data-driven decision making for administrators and partners
- Provide monthly and on-demand performance reports

## Global Architecture
![alt text](image.png)
**(1)**
The primary actor for counter management is the administrator, who will have the rights to use all functionalities related to counter management, such as:

- Defining or deleting new counters
- Generating dashboards for one or multiple counters
- Exporting data to create reports

For now, only an administrator role is planned. In the future, other roles may be added, such as an observer, who would only have the rights necessary to generate dashboards.

## Tech Stack
- **React.js**: A popular JavaScript library for building interactive user interfaces.
- **React-Admin**: Provides pre-built components and tools to quickly create powerful admin dashboards for metrics visualization.
- **Node.js**: JavaScript runtime for building fast and scalable server-side applications.
- **Express.js**: Minimal and flexible Node.js web framework for building APIs.
- **MongoDB**: Stores raw events and aggregated KPIs.

## Getting Started

Follow these steps to set up and run the KPI/Counter Management System locally.
### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm**

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/kpi-counter-system.git
cd kpi-counter-system
```

2. **Install dependencies**
```bash
npm install
```