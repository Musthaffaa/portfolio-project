DevOps Portfolio Deployment & Monitoring Project

Project Overview

An end-to-end DevOps project demonstrating the deployment, containerization and monitoring of a personal portfolio website using AWS and open-source DevOps tools.

Technologies Used

* Cloud: AWS EC2
* Operating System: Ubuntu Server 24.04 LTS
* Version Control: Git & GitHub
* Web Server: Nginx
* Containerization: Docker
* Container Registry: Docker Hub
* Monitoring: Prometheus
* Visualization: Grafana
* Metrics Collection: Node Exporter

Project Architecture

1. Portfolio website hosted on AWS EC2 using Nginx.
2. Source code maintained in GitHub.
3. Website containerized using Docker.
4. Docker image published to Docker Hub.
5. Prometheus installed on a separate monitoring EC2 instance.
6. Node Exporter installed on the portfolio server.
7. Prometheus collects system metrics from Node Exporter.
8. Grafana uses Prometheus as its data source for monitoring visualization.

Project Implementation

Phase 1: AWS EC2 & Nginx Deployment

* Launched an Ubuntu EC2 instance.
* Installed Git and Nginx.
* Cloned the GitHub repository.
* Deployed the portfolio website.
* Verified website accessibility.

Phase 2: Docker Containerization

* Installed Docker Engine.
* Created a Dockerfile.
* Built a Docker image.
* Ran the website inside a Docker container.
* Published the image to Docker Hub.

Phase 3: Prometheus & Grafana

* Created a dedicated monitoring EC2 instance.
* Installed and configured Prometheus.
* Installed Grafana.
* Added Prometheus as a Grafana data source.

Phase 4: Node Exporter

* Installed Node Exporter on the portfolio server.
* Configured Node Exporter as a systemd service.
* Configured AWS security group access.
* Added the portfolio server as a Prometheus scrape target.
* Verified target availability.

Phase 5: Monitoring Verification

* Imported the Node Exporter Full dashboard (ID: 1860).
* Verified Prometheus target status.
* Queried system memory metrics.
* Confirmed successful metric collection.

Monitoring Metrics

* CPU utilization
* Memory usage
* Disk utilization
* Network traffic
* System uptime

Verification

Prometheus query:

up

Expected result for a healthy target:

1

Memory metrics query:

node_memory_MemTotal_bytes

Repository Structure

portfolio-project/
├── index.html
├── style.css
├── script.js
├── Dockerfile
└── README.md

Learning Outcomes

* AWS EC2 provisioning and administration.
* Linux server management.
* Git and GitHub workflows.
* Nginx web server configuration.
* Docker image creation and deployment.
* Prometheus monitoring and configuration.
* Grafana dashboard integration.
* Linux systemd service management.
* Cloud security group configuration.

Project Evidence & Screenshots

The following screenshots demonstrate the successful deployment, containerization, and monitoring of the portfolio application.

1. AWS Infrastructure

2. Portfolio Website

3. Nginx Web Server

4. Docker Container

5. Docker Hub Image

6. Prometheus Targets

7. Node Exporter Metrics

8. Grafana Monitoring Dashboard


Author

Mohammed Musthaffa KM

GitHub: Musthaffaa

Interested in DevOps and Cloud Engineering.
